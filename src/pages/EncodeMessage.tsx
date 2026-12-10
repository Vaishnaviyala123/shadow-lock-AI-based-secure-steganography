import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Lock, Upload, Download, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VoiceRecorder from "@/components/VoiceRecorder";
import SafeImageGenerator from "@/components/SafeImageGenerator";
import { encodeMessageInImage } from "@/utils/steganography";
import bcrypt from "bcryptjs";
import { incrementDemoEncodedCount } from "@/utils/messageStats";

const EncodeMessage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [voiceBlob, setVoiceBlob] = useState<Blob | null>(null);
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [messageType, setMessageType] = useState<"text" | "voice">("text");
  const [encodedImageUrl, setEncodedImageUrl] = useState<string>("");
  const [generatingImage, setGeneratingImage] = useState(false);
  const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL &&
    import.meta.env.VITE_SUPABASE_URL !== 'https://your-project-id.supabase.co' &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY !== 'your-anon-key'
  );

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image must be less than 10MB");
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imageFile) {
      toast.error("Please select an image");
      return;
    }

    if (messageType === "text" && !message) {
      toast.error("Please enter a message");
      return;
    }

    if (messageType === "voice" && !voiceBlob) {
      toast.error("Please record a voice message");
      return;
    }

    setLoading(true);

    try {
      let userId = "guest-user";
      let originalUrl = "";
      let encodedUrl = "";

      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        userId = user.id;
      }

      // Prepare message to encode
      let messageToEncode = message;
      if (messageType === "voice" && voiceBlob) {
        const voiceBase64 = await blobToBase64(voiceBlob);
        messageToEncode = `VOICE:${voiceBase64}`;
      }

      const encodedBlob = await encodeMessageInImage(imageFile, messageToEncode, password);

      if (isSupabaseConfigured && user) {
        const originalExt = imageFile.name.split(".").pop();
        const originalFileName = `${user.id}/${Date.now()}_original.${originalExt}`;
        
        const { error: originalUploadError } = await supabase.storage
          .from("encoded-images")
          .upload(originalFileName, imageFile);

        if (originalUploadError) throw originalUploadError;

        const { data: { publicUrl: publicUrl } } = supabase.storage
          .from("encoded-images")
          .getPublicUrl(originalFileName);
        originalUrl = publicUrl;

        const encodedFileName = `${user.id}/${Date.now()}_encoded.png`;
        const { error: encodedUploadError } = await supabase.storage
          .from("encoded-images")
          .upload(encodedFileName, encodedBlob);

        if (encodedUploadError) throw encodedUploadError;

        const { data: { publicUrl: publicEncodedUrl } } = supabase.storage
          .from("encoded-images")
          .getPublicUrl(encodedFileName);
        encodedUrl = publicEncodedUrl;

        const passwordHash = await bcrypt.hash(password, 10);
        const { error } = await supabase.from("encoded_messages").insert({
          user_id: user.id,
          title,
          message_type: messageType,
          password_hash: passwordHash,
          original_image_url: originalUrl,
          encoded_image_url: encodedUrl,
          has_voice: messageType === "voice",
          voice_duration: messageType === "voice" ? voiceDuration : null,
        });

        if (error) throw error;
      } else {
        encodedUrl = URL.createObjectURL(encodedBlob);
        originalUrl = URL.createObjectURL(imageFile);
        incrementDemoEncodedCount();
      }

      setEncodedImageUrl(encodedUrl || URL.createObjectURL(encodedBlob));
      toast.success(isSupabaseConfigured && user ? "Message encoded successfully!" : "Message encoded successfully in demo mode!");
    } catch (error: any) {
      toast.error(error.message || "Error encoding message");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadEncodedImage = () => {
    if (encodedImageUrl) {
      const link = document.createElement('a');
      link.href = encodedImageUrl;
      link.download = `shadowlock_${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Image downloaded!");

      if (isSupabaseConfigured) {
        supabase.from("encoded_messages")
          .update({ downloaded_at: new Date().toISOString() })
          .eq("encoded_image_url", encodedImageUrl)
          .then(() => navigate("/dashboard"));
        return;
      }

      navigate("/dashboard");
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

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

  const generateAIImage = async () => {
    try {
      setGeneratingImage(true);
      
      const prompts = [
        "A photorealistic landscape with mountains and lake at sunset, high quality, 8k resolution",
        "A modern abstract geometric pattern with vibrant colors, professional photography",
        "A serene forest scene with morning mist, cinematic lighting, ultra detailed",
        "A futuristic cityscape at night with neon lights, cyberpunk aesthetic",
        "A peaceful beach scene with crystal clear water and palm trees, tropical paradise"
      ];
      
      const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
      
      const { data, error } = await supabase.functions.invoke('generate-image', {
        body: { prompt: randomPrompt }
      });

      if (error) throw error;
      
      if (!data.imageUrl) {
        throw new Error('No image URL in response');
      }

      const file = await fetchGeneratedImageAsFile(data.imageUrl, `ai-generated-${Date.now()}.png`);
      
      setImageFile(file);
      setImagePreview(data.imageUrl);
      toast.success("AI image generated successfully!");
    } catch (error: any) {
      console.error('Error generating image:', error);
      if (error.message?.includes('Rate limit')) {
        toast.error("Rate limit exceeded. Please try again later.");
      } else if (error.message?.includes('Payment required')) {
        toast.error("Please add credits to continue using AI features.");
      } else {
        toast.error("Failed to generate image. Please try again.");
      }
    } finally {
      setGeneratingImage(false);
    }
  };

  if (encodedImageUrl) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Card className="glass-card neon-border max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse-slow">
                <Sparkles className="w-10 h-10 text-background" />
              </div>
            </div>
            <CardTitle className="text-3xl gradient-text">Message Encoded!</CardTitle>
            <CardDescription className="text-lg">
              Your secret is now hidden inside this image
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative group">
              <img
                src={encodedImageUrl}
                alt="Encoded"
                className="w-full rounded-lg border-2 border-primary/50 shadow-lg hover:shadow-primary/50 transition-all"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-end justify-center p-4">
                <p className="text-sm text-primary font-medium">Contains hidden secret 🔐</p>
              </div>
            </div>

            <div className="space-y-4">
              <Button onClick={downloadEncodedImage} className="w-full hover-glow" size="lg">
                <Download className="w-5 h-5 mr-2" />
                Download Encoded Image
              </Button>
              <Button onClick={() => navigate("/dashboard")} variant="outline" className="w-full">
                Go to Dashboard
              </Button>
            </div>

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
              <p className="text-sm text-muted-foreground text-center">
                ✨ Share this image anywhere - it looks normal but contains your secret!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <Button variant="ghost" onClick={() => navigate("/dashboard")}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="max-w-4xl mx-auto">

        <Card className="glass-card neon-border">
          <CardHeader>
            <CardTitle className="text-2xl gradient-text flex items-center gap-2">
              <Lock className="w-6 h-6" />
              Encode Secret Message
            </CardTitle>
            <CardDescription>
              Hide your secret message or voice inside any image
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="My Secret"
                  required
                />
              </div>

              <Tabs value={messageType} onValueChange={(v) => setMessageType(v as "text" | "voice")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="text">Text Message</TabsTrigger>
                  <TabsTrigger value="voice">Voice Message</TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="message">Secret Message</Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your secret message here..."
                      rows={4}
                      required={messageType === "text"}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="voice" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Record Voice Message</Label>
                    <VoiceRecorder
                      onRecordingComplete={(blob, duration) => {
                        setVoiceBlob(blob);
                        setVoiceDuration(duration);
                      }}
                      onClear={() => {
                        setVoiceBlob(null);
                        setVoiceDuration(0);
                      }}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a strong password"
                  required
                  minLength={6}
                />
                <p className="text-xs text-muted-foreground">
                  This password will be needed to decode the message
                </p>
              </div>

              <div className="space-y-2">
                <Label>Cover Image</Label>
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-lg border border-border"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview("");
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <SafeImageGenerator 
                      onImageGenerated={(file, preview) => {
                        setImageFile(file);
                        setImagePreview(preview);
                      }}
                      isGenerating={generatingImage}
                    />
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">Or</span>
                      </div>
                    </div>

                    <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-12 h-12 mb-3 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                          Click to upload your own image
                        </p>
                        <p className="text-xs text-muted-foreground">Max 10MB</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageSelect}
                      />
                    </label>
                  </div>
                )}
              </div>

              <Button type="submit" className="w-full hover-glow" disabled={loading} size="lg">
                <Lock className="w-5 h-5 mr-2" />
                {loading ? "Encoding..." : "Encode Secret"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EncodeMessage;
