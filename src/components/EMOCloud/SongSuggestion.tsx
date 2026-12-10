/**
 * SongSuggestion Component
 * Recommends songs based on detected emotion
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music, RefreshCw, Volume2 } from "lucide-react";
import { useEMOCloud } from "@/contexts/EMOCloudContext";
import { getMusicPreviewUrl, getMusicSuggestion } from "@/utils/emocloud";
import { toast } from "sonner";

export function SongSuggestion() {
  const { currentEmotion } = useEMOCloud();
  const [currentSong, setCurrentSong] = useState<string>("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState<number>(0.6);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentEmotion) {
      const song = getMusicSuggestion(currentEmotion);
      setCurrentSong(song);

      const preview = getMusicPreviewUrl(currentEmotion);
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = "auto";
        audioRef.current.onended = () => setIsPlaying(false);
      }

      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = preview;
      audioRef.current.volume = volume;
      audioRef.current.load();

      if (autoPlay) {
        void audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentEmotion]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const handleRefresh = () => {
    if (!currentEmotion) return;
    const song = getMusicSuggestion(currentEmotion);
    setCurrentSong(song);
    toast.success("New song suggestion loaded!");
  };

  const handlePlay = () => {
    if (!audioRef.current && currentEmotion) {
      audioRef.current = new Audio(getMusicPreviewUrl(currentEmotion));
      audioRef.current.preload = "auto";
      audioRef.current.volume = volume;
      audioRef.current.onended = () => setIsPlaying(false);
    }

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
      } else {
        void audioRef.current.play().then(() => setIsPlaying(true)).catch((err) => {
          console.warn("Playback blocked or failed:", err);
          toast.error("Playback blocked by browser. Please interact with the page and try again.");
        });
      }
    }
  };

  const handleVolume = (v: number) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const handleAutoPlayToggle = () => {
    setAutoPlay((prev) => !prev);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music className="w-5 h-5" />
          Music Suggestion
        </CardTitle>
        <CardDescription>
          {currentEmotion
            ? `Perfect tracks for your ${currentEmotion} mood`
            : "Detect your mood to get personalized music suggestions"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentEmotion && currentSong ? (
          <>
            {/* Song Display */}
            <div className="p-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border-2 border-primary/30">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Now Suggesting</p>
                  <p className="font-semibold text-lg text-foreground">{currentSong}</p>
                </div>
                <div className="text-3xl">🎧</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 items-center">
              <Button
                onClick={handlePlay}
                className={`flex-1 ${
                  isPlaying
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-gradient-to-r from-primary to-accent"
                }`}
              >
                <Volume2 className="w-4 h-4 mr-2" />
                {isPlaying ? "Stop" : "Play Preview"}
              </Button>
              <Button onClick={handleRefresh} variant="outline" className="flex-1">
                <RefreshCw className="w-4 h-4 mr-2" />
                Get Another
              </Button>
            </div>

            {/* Volume + Autoplay */}
            <div className="flex items-center gap-3 mt-2">
              <label className="text-sm text-muted-foreground">Volume</label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => handleVolume(Number(e.target.value))}
                className="w-40"
              />
              <label className="ml-4 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={autoPlay} onChange={handleAutoPlayToggle} />
                <span className="text-xs text-muted-foreground">Auto-play on mood detect</span>
              </label>
            </div>

            {/* Info */}
            <div className="p-3 bg-muted rounded-lg text-xs text-muted-foreground">
              <p className="flex items-start gap-2">
                <span>🎶</span>
                <span>
                  This is a suggestion feature. Connect to Spotify, YouTube Music, or Apple Music
                  for actual playback.
                </span>
              </p>
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <Music className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
            <p className="text-muted-foreground">
              Detect your mood to get music suggestions
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
