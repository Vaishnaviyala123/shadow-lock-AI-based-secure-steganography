import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Square, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob, duration: number) => void;
  onClear: () => void;
}

const WAV_SAMPLE_RATE = 16000;

const encodeWav = (chunks: Float32Array[], sourceSampleRate: number): Blob => {
  const sourceSampleCount = chunks.reduce((total, chunk) => total + chunk.length, 0);
  if (sourceSampleCount === 0) {
    return new Blob([], { type: "audio/wav" });
  }

  const sourceSamples = new Float32Array(sourceSampleCount);
  let sourceOffset = 0;
  for (const chunk of chunks) {
    sourceSamples.set(chunk, sourceOffset);
    sourceOffset += chunk.length;
  }

  const outputSampleCount = Math.floor(sourceSampleCount * WAV_SAMPLE_RATE / sourceSampleRate);
  const dataSize = outputSampleCount * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeText = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeText(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeText(8, "WAVE");
  writeText(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, WAV_SAMPLE_RATE, true);
  view.setUint32(28, WAV_SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeText(36, "data");
  view.setUint32(40, dataSize, true);

  const sampleRateRatio = sourceSampleRate / WAV_SAMPLE_RATE;
  for (let i = 0; i < outputSampleCount; i++) {
    const sourceIndex = i * sampleRateRatio;
    const lowerIndex = Math.floor(sourceIndex);
    const upperIndex = Math.min(lowerIndex + 1, sourceSampleCount - 1);
    const fraction = sourceIndex - lowerIndex;
    const sample = sourceSamples[lowerIndex] * (1 - fraction) + sourceSamples[upperIndex] * fraction;
    const clampedSample = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + i * 2, clampedSample < 0 ? clampedSample * 0x8000 : clampedSample * 0x7fff, true);
  }

  return new Blob([buffer], { type: "audio/wav" });
};

const VoiceRecorder = ({ onRecordingComplete, onClear }: VoiceRecorderProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string>("");
  const [duration, setDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const pcmChunksRef = useRef<Float32Array[]>([]);
  const sampleRateRef = useRef(0);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingStartedAtRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!audioURL) return;
    return () => URL.revokeObjectURL(audioURL);
  }, [audioURL]);

  const finishRecording = (blob: Blob) => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;

    if (blob.size === 0) {
      toast.error("No audio was recorded. Check your microphone and try again.");
      return;
    }

    const recordingDuration = Math.floor((Date.now() - recordingStartedAtRef.current) / 1000);
    setDuration(recordingDuration);
    setAudioURL(URL.createObjectURL(blob));
    onRecordingComplete(blob, recordingDuration);
  };

  const startTimer = () => {
    recordingStartedAtRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setDuration(Math.floor((Date.now() - recordingStartedAtRef.current) / 1000));
    }, 1000);
  };

  const startRecording = async () => {
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      pcmChunksRef.current = [];

      const supportedMimeTypes = [
        "audio/webm;codecs=opus",
        "audio/ogg;codecs=opus",
        "audio/mp4;codecs=mp4a.40.2",
      ];

      const audioElement = document.createElement("audio");
      const mimeType = typeof MediaRecorder !== "undefined"
        ? supportedMimeTypes.find(type =>
          MediaRecorder.isTypeSupported(type) && audioElement.canPlayType(type) !== ""
        )
        : undefined;
      const mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : null;

      if (mediaRecorder && audioElement.canPlayType(mediaRecorder.mimeType) !== "") {
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const type = mediaRecorder.mimeType || chunksRef.current.find(chunk => chunk.type)?.type || mimeType;
          finishRecording(new Blob(chunksRef.current, { type }));
        };
        mediaRecorder.start();
      } else {
        const audioContext = new AudioContext();
        audioContextRef.current = audioContext;
        await audioContext.resume();
        const source = audioContext.createMediaStreamSource(stream);
        const processor = audioContext.createScriptProcessor(4096, 1, 1);
        audioSourceRef.current = source;
        audioProcessorRef.current = processor;
        sampleRateRef.current = audioContext.sampleRate;
        processor.onaudioprocess = (event) => {
          pcmChunksRef.current.push(new Float32Array(event.inputBuffer.getChannelData(0)));
        };
        source.connect(processor);
        processor.connect(audioContext.destination);
      }

      setIsRecording(true);
      setDuration(0);
      startTimer();
      toast.success("Recording started");
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      void audioContextRef.current?.close();
      audioContextRef.current = null;
      toast.error(error instanceof Error ? error.message : "Failed to access microphone");
      console.error(error);
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;

    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    } else if (audioProcessorRef.current && audioSourceRef.current && audioContextRef.current) {
      audioProcessorRef.current.onaudioprocess = null;
      audioProcessorRef.current.disconnect();
      audioSourceRef.current.disconnect();
      const audioBlob = encodeWav(pcmChunksRef.current, sampleRateRef.current);
      pcmChunksRef.current = [];
      void audioContextRef.current.close();
      audioContextRef.current = null;
      audioProcessorRef.current = null;
      audioSourceRef.current = null;
      finishRecording(audioBlob);
    }

    toast.success("Recording stopped");
  };

  const handleClear = () => {
    setDuration(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setAudioURL("");
    onClear();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        {!isRecording && !audioURL && (
          <Button
            type="button"
            onClick={startRecording}
            className="hover-glow"
          >
            <Mic className="w-4 h-4 mr-2" />
            Start Recording
          </Button>
        )}

        {isRecording && (
          <div className="flex items-center gap-4">
            <Button
              type="button"
              onClick={stopRecording}
              variant="destructive"
              className="animate-pulse"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop Recording
            </Button>
            <span className="text-lg font-mono text-primary">
              {formatTime(duration)}
            </span>
          </div>
        )}

        {audioURL && (
          <div className="flex items-center gap-4 w-full">
            <audio src={audioURL} controls className="flex-1" />
            <span className="text-sm text-muted-foreground">
              {formatTime(duration)}
            </span>
            <Button
              type="button"
              onClick={handleClear}
              variant="ghost"
              size="icon"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceRecorder;
