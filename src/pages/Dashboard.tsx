import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Lock, Unlock, Send, Inbox } from "lucide-react";
import { toast } from "sonner";
import EyeTracker from "@/components/EyeTracker";
import { getDemoMessageCounts } from "@/utils/messageStats";

interface EncodedMessage {
  id: string;
  title: string;
  message_type: string;
  original_image_url: string;
  encoded_image_url: string;
  has_voice: boolean;
  voice_duration?: number;
  created_at: string;
  downloaded_at?: string;
  times_decoded: number;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<EncodedMessage[]>([]);
  const [stats, setStats] = useState(() => {
    const demoCounts = getDemoMessageCounts();
    return { total: demoCounts.encoded, decoded: demoCounts.decoded, text: 0, voice: 0 };
  });

  useEffect(() => {
    checkAuth();
    fetchMessages();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setLoading(false);
      return;
    }
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        const demoCounts = getDemoMessageCounts();
        setMessages([]);
        setStats({ total: demoCounts.encoded, decoded: demoCounts.decoded, text: 0, voice: 0 });
        return;
      }

      const [messagesResult, decodedResult] = await Promise.all([
        supabase
          .from("encoded_messages")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("decode_attempts")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id)
          .eq("was_successful", true),
      ]);

      if (messagesResult.error) throw messagesResult.error;
      if (decodedResult.error) throw decodedResult.error;

      const data = messagesResult.data || [];

      setMessages(data);
      
      // Calculate stats
      const textCount = (data || []).filter(m => m.message_type === "text").length;
      const voiceCount = (data || []).filter(m => m.message_type === "voice").length;
      setStats({
        total: data.length,
        decoded: decodedResult.count || 0,
        text: textCount,
        voice: voiceCount,
      });
    } catch (error: any) {
      toast.error("Error fetching messages");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Manage your encrypted messages</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => navigate("/encode")} className="hover-glow">
            <Lock className="w-4 h-4 mr-2" />
            Encode Secret
          </Button>
          <Button onClick={() => navigate("/decode")} variant="secondary">
            <Unlock className="w-4 h-4 mr-2" />
            Decode Message
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <Card className="glass-card border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Encoded</p>
                  <p className="text-3xl font-bold text-primary">{stats.total}</p>
                </div>
                <Lock className="w-10 h-10 text-primary/50" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-green-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Decoded</p>
                  <p className="text-3xl font-bold text-green-500">{stats.decoded}</p>
                </div>
                <Unlock className="w-10 h-10 text-green-500/50" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-accent/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Text Messages</p>
                  <p className="text-3xl font-bold text-accent">{stats.text}</p>
                </div>
                <Send className="w-10 h-10 text-accent/50" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-secondary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Voice Messages</p>
                  <p className="text-3xl font-bold text-secondary">{stats.voice}</p>
                </div>
                <Inbox className="w-10 h-10 text-secondary/50" />
              </div>
            </CardContent>
          </Card>
      </div>

      {/* Messages List */}
      <Card className="glass-card neon-border">
          <CardHeader>
            <CardTitle className="gradient-text">Your Encoded Messages</CardTitle>
            <CardDescription>
              All your secrets safely hidden in images
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <p className="text-muted-foreground">No encoded messages yet</p>
                <Button onClick={() => navigate("/encode")} className="hover-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Secret
                </Button>
              </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {messages.map((msg) => (
                <Card key={msg.id} className="glass-card border-primary/20 hover:border-primary/50 transition-all group">
                  <CardContent className="p-4 space-y-3">
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={msg.encoded_image_url}
                        alt={msg.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                        {msg.message_type === "voice" ? "🎤 Voice" : "📝 Text"}
                      </div>
                      <div className="absolute top-2 left-2 bg-primary/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                        🔐 AES-256
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{msg.title}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        📅 {new Date(msg.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        Decoded {msg.times_decoded}x
                      </span>
                      {msg.downloaded_at && (
                        <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
                          ✓ Downloaded
                        </span>
                      )}
                      {msg.has_voice && msg.voice_duration && (
                        <span className="px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                          ⏱ {msg.voice_duration}s
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => window.open(msg.encoded_image_url, '_blank')}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        View
                      </Button>
                      <Button
                        onClick={() => {
                          navigator.clipboard.writeText(msg.encoded_image_url);
                          toast.success("Link copied!");
                        }}
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                      >
                        ↗ Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Eye Tracker */}
      <EyeTracker onEngagement={(engaged) => console.log("User engaged:", engaged)} />
    </div>
  );
};

export default Dashboard;
