/**
 * MoodWallpaper Component
 * Displays the current theme/wallpaper based on mood
 */

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEMOCloud } from "@/contexts/EMOCloudContext";
import { Palette, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function MoodWallpaper() {
  const { currentEmotion, currentAction } = useEMOCloud();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Color copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  if (!currentEmotion || !currentAction) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Theme Preview
          </CardTitle>
          <CardDescription>Detect your mood to see the theme</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-8 text-center">
            <Palette className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
            <p className="text-muted-foreground">Your mood theme will appear here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const theme = currentAction.themeConfig;

  const colorPairs = [
    { label: "Primary", value: theme.primary },
    { label: "Secondary", value: theme.secondary },
    { label: "Accent", value: theme.accent },
  ];

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Theme Wallpaper
        </CardTitle>
        <CardDescription>
          Your {currentEmotion} mood theme configuration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Live Preview */}
        <div
          className={`h-48 rounded-lg bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} p-6 flex flex-col items-center justify-center text-center shadow-lg`}
        >
          <div className={`text-6xl mb-4`}>
            {currentEmotion === "happy" && "😊"}
            {currentEmotion === "sad" && "😢"}
            {currentEmotion === "angry" && "😠"}
            {currentEmotion === "confident" && "💪"}
            {currentEmotion === "emotional" && "💔"}
            {currentEmotion === "neutral" && "😐"}
          </div>
          <h3 className={`text-2xl font-bold capitalize mb-2 ${theme.text}`}>
            {currentEmotion}
          </h3>
          <p className={`text-sm opacity-80 ${theme.text}`}>
            Your personalized mood theme
          </p>
        </div>

        {/* Color Palette */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Color Palette</p>
          <div className="grid grid-cols-3 gap-3">
            {colorPairs.map((color) => (
              <div
                key={color.label}
                className="space-y-2"
              >
                <div
                  className="h-24 rounded-lg border-2 border-border shadow-md cursor-pointer hover:shadow-lg transition"
                  style={{ backgroundColor: color.value }}
                  onClick={() => copyToClipboard(color.value)}
                  title="Click to copy"
                />
                <div className="text-xs text-center">
                  <p className="font-medium">{color.label}</p>
                  <p className="text-muted-foreground truncate text-xs">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CSS Classes */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Tailwind Classes</p>
          <div className="p-3 bg-muted rounded-lg space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Background Gradient</p>
                <code className="text-xs font-mono text-foreground">
                  bg-gradient-to-br {theme.gradientFrom} {theme.gradientTo}
                </code>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  copyToClipboard(
                    `bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo}`
                  )
                }
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Badge Collection */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Theme Badges</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="default" className="capitalize">
              {currentEmotion}
            </Badge>
            <Badge variant="outline">Dynamic</Badge>
            <Badge variant="secondary">Live</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
