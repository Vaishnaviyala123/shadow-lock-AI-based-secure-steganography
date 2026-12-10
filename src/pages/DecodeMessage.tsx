import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Unlock, Upload, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { decodeMessageFromImage } from "@/utils/steganography";
import { incrementDemoDecodedCount } from "@/utils/messageStats";

const DecodeMessage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [decodedMessage, setDecodedMessage] = useState<string>("");
  const [isVoice, setIsVoice] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");

  useEffect(() => {
    if (!audioUrl) return;
    return () => URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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

    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      // Decode message from image
      const message = await decodeMessageFromImage(imageFile, password);

      // Check if it's a voice message
      if (message.startsWith("VOICE:")) {
        const voiceData = message.substring(6);
        const response = await fetch(voiceData);
        if (!response.ok) {
          throw new Error("Unable to load the decoded voice message");
        }
        const audioBlob = await response.blob();
        if (!audioBlob.type.startsWith("audio/") || audioBlob.size === 0) {
          throw new Error("The decoded voice message is empty or invalid");
        }

        setIsVoice(true);
        setAudioUrl(URL.createObjectURL(audioBlob));
        setDecodedMessage("Voice message decoded successfully!");
      } else {
        setIsVoice(false);
        setDecodedMessage(message);
      }

      // Log decode attempt
      if (user) {
        await supabase.from("decode_attempts").insert({
          user_id: user.id,
          image_url: imagePreview,
          was_successful: true,
        });
      } else {
        incrementDemoDecodedCount();
      }

      toast.success("Message decoded successfully!");
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Failed to decode - check password");
      console.error(error);
      
      // Log failed attempt
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("decode_attempts").insert({
          user_id: user.id,
          image_url: imagePreview,
          was_successful: false,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  if (decodedMessage) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Card className="glass-card neon-border max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center animate-pulse-slow">
                <Unlock className="w-10 h-10 text-background" />
              </div>
            </div>
            <CardTitle className="text-3xl gradient-text">Secret Revealed!</CardTitle>
            <CardDescription className="text-lg">
              The hidden message has been decoded
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <img
                src={imagePreview}
                alt="Decoded"
                className="w-full rounded-lg border-2 border-accent/50 shadow-lg"
              />
            </div>

            {isVoice ? (
              <div className="p-6 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/30 space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <Volume2 className="w-5 h-5" />
                  <span className="font-semibold">Voice Message</span>
                </div>
                <audio
                  src={audioUrl}
                  controls
                  preload="metadata"
                  className="w-full"
                  onError={(event) => {
                    const mediaError = event.currentTarget.error;
                    console.error("Voice playback failed", {
                      code: mediaError?.code,
                      message: mediaError?.message,
                    });
                    toast.error(mediaError?.message || "This browser could not play the voice message");
                  }}
                />
              </div>
            ) : (
              <div className="p-6 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/30">
                <p className="text-lg leading-relaxed">{decodedMessage}</p>
              </div>
            )}

            <div className="space-y-3">
              <Button onClick={() => {
                setDecodedMessage("");
                setImageFile(null);
                setImagePreview("");
                setPassword("");
                setAudioUrl("");
                setIsVoice(false);
              }} className="w-full hover-glow">
                Decode Another Message
              </Button>
              <Button onClick={() => navigate("/dashboard")} variant="outline" className="w-full">
                Go to Dashboard
              </Button>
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
              <Unlock className="w-6 h-6" />
              Decode Secret Message
            </CardTitle>
            <CardDescription>
              Upload an encoded image and enter the password to reveal the hidden message
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label>Encoded Image</Label>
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
                  <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-accent transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-12 h-12 mb-3 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        Click to upload encoded image
                      </p>
                      <p className="text-xs text-muted-foreground">Any image format</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageSelect}
                    />
                  </label>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter the password"
                  required
                  minLength={6}
                />
                <p className="text-xs text-muted-foreground">
                  Enter the password used to encode this message
                </p>
              </div>

              <Button type="submit" className="w-full hover-glow" disabled={loading} size="lg">
                <Unlock className="w-5 h-5 mr-2" />
                {loading ? "Decoding..." : "Decode Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DecodeMessage;
