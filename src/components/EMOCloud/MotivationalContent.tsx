/**
 * MotivationalContent Component
 * Shows memes, jokes, and motivational messages based on mood
 */

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw, Heart, Sparkles } from "lucide-react";
import { useEMOCloud } from "@/contexts/EMOCloudContext";
import { getMemeOfTheDay } from "@/utils/emocloud";

export function MotivationalContent() {
  const { currentEmotion, currentAction } = useEMOCloud();
  const [memeContent, setMemeContent] = useState<string>("");

  useEffect(() => {
    if (currentEmotion) {
      const meme = getMemeOfTheDay(currentEmotion);
      setMemeContent(meme);
    }
  }, [currentEmotion]);

  const handleRefresh = () => {
    if (!currentEmotion) return;
    const meme = getMemeOfTheDay(currentEmotion);
    setMemeContent(meme);
  };

  const emotionIcons: Record<string, string> = {
    happy: "🌟",
    sad: "💙",
    angry: "🔥",
    confident: "💪",
    emotional: "❤️",
    neutral: "🧘",
  };

  return (
    <div className="space-y-4">
      {/* Motivational Message Card */}
      {currentAction && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Motivational Message
            </CardTitle>
            <CardDescription>
              {currentEmotion ? `For your ${currentEmotion} mood` : "Detect mood for personalized message"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-gradient-to-r from-purple/10 to-pink-500/10 rounded-lg border-l-4 border-purple-500">
              <div className="flex items-start gap-3">
                <span className="text-2xl">
                  {emotionIcons[currentEmotion || "neutral"]}
                </span>
                <p className="text-sm text-foreground leading-relaxed">
                  {currentAction.message}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Meme / Funny Content Card */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Daily Humor
          </CardTitle>
          <CardDescription>A little laugh goes a long way</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {memeContent ? (
            <>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-foreground font-medium">{memeContent}</p>
              </div>
              <Button onClick={handleRefresh} variant="outline" className="w-full">
                <RefreshCw className="w-4 h-4 mr-2" />
                Get Another Laugh
              </Button>
            </>
          ) : (
            <div className="p-8 text-center">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-muted-foreground">
                Detect your mood to see humor tailored for you
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
