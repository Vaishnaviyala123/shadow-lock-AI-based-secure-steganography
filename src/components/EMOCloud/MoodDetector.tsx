/**
 * MoodDetector Component
 * Camera-based emotion detection using webcam
 */

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Loader2, X } from "lucide-react";
import { useEMOCloud } from "@/contexts/EMOCloudContext";
import { Emotion } from "@/utils/emocloud";

export function MoodDetector() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { isDetecting, detectEmotion, currentEmotion } = useEMOCloud();

  useEffect(() => {
    if (!isCameraActive) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Camera access denied:", error);
        setIsCameraActive(false);
      }
    };

    startCamera();

    return () => {
      const tracks = (videoRef.current?.srcObject as MediaStream)?.getTracks();
      tracks?.forEach((track) => track.stop());
    };
  }, [isCameraActive]);

  const handleDetect = async () => {
    setIsLoading(true);
    await detectEmotion();
    setIsLoading(false);
  };

  const toggleCamera = () => {
    if (isCameraActive) {
      const tracks = (videoRef.current?.srcObject as MediaStream)?.getTracks();
      tracks?.forEach((track) => track.stop());
    }
    setIsCameraActive(!isCameraActive);
  };

  const emotionEmojis: Record<Emotion, string> = {
    happy: "😊",
    sad: "😢",
    angry: "😠",
    confident: "💪",
    emotional: "💔",
    neutral: "😐",
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Camera Mood Detection
        </CardTitle>
        <CardDescription>
          Click "Start Camera" and then "Detect Emotion" to analyze your mood
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Camera Preview */}
        {isCameraActive ? (
          <div className="relative rounded-lg overflow-hidden bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full aspect-video object-cover"
            />
            <button
              onClick={toggleCamera}
              className="absolute top-2 right-2 p-2 bg-red-600 rounded-full hover:bg-red-700 transition"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="w-full aspect-video rounded-lg bg-muted flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Camera not active</p>
            </div>
          </div>
        )}

        {/* Detected Emotion Display */}
        {currentEmotion && (
          <div className="p-4 bg-primary/10 rounded-lg text-center">
            <div className="text-4xl mb-2">{emotionEmojis[currentEmotion]}</div>
            <p className="font-semibold capitalize text-primary">{currentEmotion}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant={isCameraActive ? "destructive" : "default"}
            onClick={toggleCamera}
            className="flex-1"
          >
            {isCameraActive ? "Stop Camera" : "Start Camera"}
          </Button>
          <Button
            onClick={handleDetect}
            disabled={!isCameraActive || isDetecting || isLoading}
            className="flex-1"
          >
            {isDetecting || isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Detecting...
              </>
            ) : (
              "Detect Emotion"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
