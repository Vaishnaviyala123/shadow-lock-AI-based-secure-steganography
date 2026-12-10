import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Lock, Shield, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface SafeImageGeneratorProps {
  onImageGenerated: (file: File, preview: string) => void;
  isGenerating?: boolean;
}

const createLocalLandscape = async (): Promise<{ file: File; preview: string }> => {
  const width = 1600;
  const height = 1200;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not create a canvas for the local image.");
  }

  const palettes = [
    { skyTop: "#142b4a", skyBottom: "#f49b72", far: "#536985", mid: "#354e6e", near: "#20374c", water: "#28556a" },
    { skyTop: "#386c83", skyBottom: "#f4c27a", far: "#697d76", mid: "#4b665e", near: "#2e4a43", water: "#39727a" },
    { skyTop: "#302d58", skyBottom: "#df8a79", far: "#77708b", mid: "#554d70", near: "#383953", water: "#4c5278" },
    { skyTop: "#20465b", skyBottom: "#f1b878", far: "#789078", mid: "#526c61", near: "#344c49", water: "#3d7470" },
  ];
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  const random = (min: number, max: number) => min + Math.random() * (max - min);

  const sky = context.createLinearGradient(0, 0, 0, height * 0.7);
  sky.addColorStop(0, palette.skyTop);
  sky.addColorStop(1, palette.skyBottom);
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const sunX = random(width * 0.35, width * 0.75);
  const sunY = random(height * 0.2, height * 0.42);
  const sunRadius = random(55, 95);
  const glow = context.createRadialGradient(sunX, sunY, 8, sunX, sunY, sunRadius * 2.5);
  glow.addColorStop(0, "rgba(255, 232, 184, 0.9)");
  glow.addColorStop(1, "rgba(255, 232, 184, 0)");
  context.fillStyle = glow;
  context.fillRect(sunX - sunRadius * 2.5, sunY - sunRadius * 2.5, sunRadius * 5, sunRadius * 5);
  context.fillStyle = "#ffe6b4";
  context.beginPath();
  context.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
  context.fill();

  const horizon = height * 0.64;
  const drawMountainRange = (baseline: number, variation: number, color: string) => {
    context.beginPath();
    context.moveTo(0, height);
    context.lineTo(0, baseline);
    for (let x = 0; x <= width; x += 100) {
      context.lineTo(x, baseline + random(-variation, variation));
    }
    context.lineTo(width, height);
    context.closePath();
    context.fillStyle = color;
    context.fill();
  };

  drawMountainRange(horizon - 180, 160, palette.far);
  drawMountainRange(horizon - 70, 120, palette.mid);
  drawMountainRange(horizon + 20, 85, palette.near);

  const water = context.createLinearGradient(0, horizon, 0, height);
  water.addColorStop(0, palette.water);
  water.addColorStop(1, "#142d46");
  context.fillStyle = water;
  context.fillRect(0, horizon, width, height - horizon);

  for (let i = 0; i < 180; i++) {
    const y = random(horizon + 15, height - 20);
    const lineWidth = random(20, width * 0.3);
    const x = random(0, width - lineWidth);
    context.fillStyle = `rgba(255, 220, 174, ${random(0.04, 0.2)})`;
    context.fillRect(x, y, lineWidth, random(1, 4));
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("Could not create the local landscape image."));
    }, "image/png");
  });

  return {
    file: new File([blob], `local-safe-image-${Date.now()}.png`, { type: "image/png" }),
    preview: canvas.toDataURL("image/png"),
  };
};

const SafeImageGenerator = ({ onImageGenerated, isGenerating: externalIsGenerating }: SafeImageGeneratorProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGeneratedTime, setLastGeneratedTime] = useState<number | null>(null);
  const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL &&
    import.meta.env.VITE_SUPABASE_URL !== "https://your-project-id.supabase.co" &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY !== "your-anon-key"
  );

  const fetchGeneratedImageAsFile = async (imageUrl: string, fileName: string) => {
    if (!imageUrl || typeof imageUrl !== 'string') {
      throw new Error('The generated image URL is missing.');
    }

    const normalizedUrl = imageUrl.trim();
    if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://') && !normalizedUrl.startsWith('data:') && !normalizedUrl.startsWith('blob:')) {
      throw new Error('The generated image URL is invalid.');
    }

    const response = await fetch(normalizedUrl);
    if (!response.ok) {
      throw new Error(`Image fetch failed with status ${response.status}.`);
    }

    const blob = await response.blob();
    if (!blob.type.startsWith('image/')) {
      throw new Error('The generated response was not an image.');
    }

    return new File([blob], fileName, { type: blob.type || 'image/png' });
  };

  const generateSecureImage = async () => {
    try {
      setIsGenerating(true);

      if (isSupabaseConfigured) {
        const prompts = [
          "A photorealistic landscape with mountains and pristine lake at sunset, golden hour lighting, 8k resolution, cinematic quality, no watermarks",
          "A modern abstract geometric pattern with vibrant colors and depth, professional studio photography, artistic composition, unique design",
          "A serene forest scene with morning mist between trees, natural sunlight filtering through leaves, cinematic lighting, ultra detailed nature",
          "A futuristic cityscape at night with neon lights and skyscrapers, cyberpunk aesthetic, rain-wet streets, atmospheric perspective, digital art",
          "A peaceful beach scene with crystal clear turquoise water, white sand, palm trees, tropical paradise, golden sunset, high detail",
          "A detailed macro photography of water droplets on leaves, bokeh background, natural light, artistic composition, extreme detail",
          "An otherworldly alien landscape with unusual rock formations, purple and blue atmospheric lighting, sci-fi environment, photorealistic",
          "A cozy cabin in snow-covered mountains, warm light from windows, winter landscape, peaceful atmosphere, highly detailed architecture",
          "An underwater coral reef ecosystem with colorful fish and marine life, beautiful water lighting, vibrant colors, photorealistic",
          "A sprawling medieval fantasy castle on a hilltop with dramatic clouds, epic landscape, cinematic lighting, detailed architecture"
        ];

        const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

        try {
          const { data, error } = await supabase.functions.invoke('generate-image', {
            body: { prompt: randomPrompt }
          });

          if (error) throw error;
          if (!data.imageUrl) {
            throw new Error('No image URL in response');
          }

          const file = await fetchGeneratedImageAsFile(data.imageUrl, `safe-image-${Date.now()}.png`);
          onImageGenerated(file, data.imageUrl);
          setLastGeneratedTime(Date.now());
          toast.success("AI cover image generated successfully.");
          return;
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.error('AI image generation failed:', error);
          const { file, preview } = await createLocalLandscape();
          onImageGenerated(file, preview);
          setLastGeneratedTime(Date.now());
          toast.warning(`AI generation failed (${errorMessage}). Created a unique landscape locally instead.`);
          return;
        }
      }

      const { file, preview } = await createLocalLandscape();
      onImageGenerated(file, preview);
      setLastGeneratedTime(Date.now());
      toast.warning("AI image service is not configured. Created a unique landscape locally instead.");
    } catch (error) {
      console.error('Error generating safe image:', error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      toast.error(errorMessage || "Failed to generate a safe image.");
    } finally {
      setIsGenerating(false);
    }
  };

  const loading = isGenerating || externalIsGenerating;

  return (
    <div className="space-y-4">
      <Alert className="border-primary/50 bg-primary/10">
        <Shield className="h-4 w-4 text-primary" />
        <AlertDescription className="text-sm">
          <span className="font-semibold text-primary">Unique cover images:</span> Generate an AI image when the service is available, or create a landscape locally without Supabase.
        </AlertDescription>
      </Alert>

      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                Generate Safe Image
              </CardTitle>
              <CardDescription>
                Create a cover image for your secret
              </CardDescription>
            </div>
            <Badge className="bg-gradient-to-r from-primary to-accent text-background">
              AI + Local
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Unique variations</p>
                <p className="text-muted-foreground">Each locally generated landscape uses a different palette and terrain</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Generated on your device</p>
                <p className="text-muted-foreground">The local fallback uses no stock image or external service</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Ready as a cover</p>
                <p className="text-muted-foreground">Use the generated PNG to hide a text or voice message</p>
              </div>
            </div>
          </div>

          <Button
            onClick={generateSecureImage}
            disabled={loading}
            className="w-full hover-glow h-11 text-base"
            size="lg"
          >
            {loading ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Generating Secure Image...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Safe Image
              </>
            )}
          </Button>

          {lastGeneratedTime && (
            <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" />
              Last generated: {new Date(lastGeneratedTime).toLocaleTimeString()}
            </p>
          )}

          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              💡 Tip: Use a larger cover image for longer voice messages
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SafeImageGenerator;
