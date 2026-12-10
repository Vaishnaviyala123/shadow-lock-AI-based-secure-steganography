import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Lock, Eye, Shield, Zap } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)] animate-pulse-slow" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-8 mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center animate-pulse-slow shadow-lg shadow-primary/50">
              <Lock className="w-12 h-12 text-background" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold gradient-text animate-fade-in">
            ShadowLock
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Hide secret messages and voice recordings invisibly inside any image.
            <br />
            <span className="text-primary">Complete privacy. Perfect security.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button onClick={() => navigate("/dashboard")} size="lg" className="hover-glow text-lg px-8">
              <Lock className="w-5 h-5 mr-2" />
              Get Started
            </Button>
            <Button onClick={() => navigate("/dashboard")} variant="outline" size="lg" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="glass-card p-6 space-y-4 border-primary/20 hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Invisible Encryption</h3>
            <p className="text-muted-foreground">
              Your secrets are encrypted and hidden using advanced steganography. The image looks completely normal.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4 border-accent/20 hover:border-accent/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold">Voice Messages</h3>
            <p className="text-muted-foreground">
              Record voice messages and hide them in images. Your voice stays completely hidden until decoded.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4 border-secondary/20 hover:border-secondary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold">Share Anywhere</h3>
            <p className="text-muted-foreground">
              Share encoded images on social media, messaging apps, or email. Nobody knows there's a secret inside.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
