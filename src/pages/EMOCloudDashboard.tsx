/**
 * EMOCloud Dashboard Page
 * Main interface for all EMOCloud features
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Sparkles, Camera, Mic, Music, Heart, Lock } from "lucide-react";
import { useEMOCloud } from "@/contexts/EMOCloudContext";

import { MoodDetector } from "@/components/EMOCloud/MoodDetector";
import { VoiceToJournal } from "@/components/EMOCloud/VoiceToJournal";
import { SongSuggestion } from "@/components/EMOCloud/SongSuggestion";
import { MotivationalContent } from "@/components/EMOCloud/MotivationalContent";
import { EmotionVault } from "@/components/EMOCloud/EmotionVault";
import { MoodWallpaper } from "@/components/EMOCloud/MoodWallpaper";

export default function EMOCloudDashboard() {
  const navigate = useNavigate();
  const { currentEmotion, currentAction, reset } = useEMOCloud();
  const [activeTab, setActiveTab] = useState("detect");

  const emotionEmojis: Record<string, string> = {
    happy: "😊",
    sad: "😢",
    angry: "😠",
    confident: "💪",
    emotional: "💔",
    neutral: "😐",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            EMOCloud
          </h1>
          <p className="text-muted-foreground mt-2">
            Your AI-powered emotional intelligence companion
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="hover:bg-destructive/10"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      {/* Current Emotion Display */}
      {currentEmotion && currentAction && (
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-5xl">
                  {emotionEmojis[currentEmotion]}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Your Current Mood</p>
                  <h2 className="text-2xl font-bold capitalize text-primary">
                    {currentEmotion}
                  </h2>
                  <p className="text-sm text-foreground mt-2">{currentAction.message}</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={reset}
                className="hover:border-primary/50"
              >
                Reset Mood
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabbed Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="detect" className="flex items-center gap-2">
            <Camera className="w-4 h-4" />
            <span className="hidden sm:inline">Detect</span>
          </TabsTrigger>
          <TabsTrigger value="journal" className="flex items-center gap-2">
            <Mic className="w-4 h-4" />
            <span className="hidden sm:inline">Journal</span>
          </TabsTrigger>
          <TabsTrigger value="music" className="flex items-center gap-2">
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">Music</span>
          </TabsTrigger>
          <TabsTrigger value="inspire" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">Inspire</span>
          </TabsTrigger>
          <TabsTrigger value="theme" className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Theme</span>
          </TabsTrigger>
          <TabsTrigger value="vault" className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span className="hidden sm:inline">Vault</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab Contents */}
        <div className="space-y-6">
          <TabsContent value="detect" className="space-y-4">
            <MoodDetector />
          </TabsContent>

          <TabsContent value="journal" className="space-y-4">
            <VoiceToJournal />
          </TabsContent>

          <TabsContent value="music" className="space-y-4">
            <SongSuggestion />
          </TabsContent>

          <TabsContent value="inspire" className="space-y-4">
            <MotivationalContent />
          </TabsContent>

          <TabsContent value="theme" className="space-y-4">
            <MoodWallpaper />
          </TabsContent>

          <TabsContent value="vault" className="space-y-4">
            <EmotionVault />
          </TabsContent>
        </div>
      </Tabs>

      {/* Footer Info */}
      <Card className="mt-8 bg-muted/50">
        <CardContent className="pt-6">
          <p className="text-xs text-muted-foreground text-center">
            💡 <strong>EMOCloud</strong> is your personal AI-powered emotional companion. All data is
            encrypted and stored locally on your device. Your privacy is our priority.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
