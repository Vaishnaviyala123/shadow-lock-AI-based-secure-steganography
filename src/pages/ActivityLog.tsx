import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, CheckCircle, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface ActivityItem {
  id: string;
  was_successful: boolean;
  attempted_at: string;
  image_url: string;
}

const ActivityLog = () => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL &&
    import.meta.env.VITE_SUPABASE_URL !== 'https://your-project-id.supabase.co' &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY &&
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY !== 'your-anon-key'
  );

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      if (!isSupabaseConfigured) {
        setActivities([
          {
            id: 'demo-success-1',
            was_successful: true,
            attempted_at: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
            image_url: 'demo://encrypted-sample-1.png',
          },
          {
            id: 'demo-fail-1',
            was_successful: false,
            attempted_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            image_url: 'demo://failed-decoding-2.png',
          },
        ]);
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setActivities([]);
        return;
      }

      const { data, error } = await supabase
        .from("decode_attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("attempted_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      setActivities(data || []);
    } catch (error: any) {
      toast.error("Error loading activity");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Activity Log</h1>
        <p className="text-muted-foreground">Recent decode attempts and actions</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>All decode attempts are logged here</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : activities.length === 0 ? (
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No activity yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all"
                >
                  {activity.was_successful ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      {activity.was_successful ? "Successful decode" : "Failed decode attempt"}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {activity.image_url}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(new Date(activity.attempted_at), { addSuffix: true })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityLog;
