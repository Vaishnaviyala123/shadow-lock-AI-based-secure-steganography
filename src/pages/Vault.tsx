import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Archive, Lock, Mic, FileText } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface VaultMessage {
  id: string;
  title: string;
  message_type: string;
  encoded_image_url: string;
  has_voice: boolean;
  voice_duration?: number;
  created_at: string;
  times_decoded: number;
}

const Vault = () => {
  const [messages, setMessages] = useState<VaultMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVaultMessages();
  }, []);

  const fetchVaultMessages = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("encoded_messages")
        .select("id, title, message_type, encoded_image_url, has_voice, voice_duration, created_at, times_decoded")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMessages(data || []);
    } catch (error: any) {
      toast.error("Error loading vault");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Vault</h1>
        <p className="text-muted-foreground">Your encrypted message archive</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : messages.length === 0 ? (
          <Card className="col-span-full glass-card">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Archive className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Your vault is empty</p>
            </CardContent>
          </Card>
        ) : (
          messages.map((msg) => (
            <Card key={msg.id} className="glass-card border-primary/20 hover:border-primary/50 transition-all group">
              <CardHeader className="space-y-1">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{msg.title}</CardTitle>
                  {msg.has_voice ? (
                    <Mic className="w-5 h-5 text-accent" />
                  ) : (
                    <FileText className="w-5 h-5 text-primary" />
                  )}
                </div>
                <CardDescription className="text-xs">
                  Created {formatDistanceToNow(new Date(msg.created_at), { addSuffix: true })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <img
                  src={msg.encoded_image_url}
                  alt={msg.title}
                  className="w-full h-32 object-cover rounded-lg group-hover:scale-105 transition-transform"
                />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Decoded {msg.times_decoded}x
                  </span>
                  {msg.has_voice && (
                    <span>{msg.voice_duration}s</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Vault;
