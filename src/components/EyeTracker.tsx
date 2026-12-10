import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface EyeTrackerProps {
  onEngagement?: (engaged: boolean) => void;
}

const EyeTracker = ({ onEngagement }: EyeTrackerProps) => {
  const [isLooking, setIsLooking] = useState(false);
  const [gazePoint, setGazePoint] = useState({ x: 50, y: 50 });
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Simulate eye tracking with mouse movement
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setGazePoint({ x, y });
      
      setIsLooking(true);
      onEngagement?.(true);

      // Reset after 3 seconds of no movement
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        setIsLooking(false);
        onEngagement?.(false);
      }, 3000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [onEngagement]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="glass-card p-3 rounded-full hover-glow">
        <div className="flex items-center gap-2">
          {isLooking ? (
            <Eye className="w-5 h-5 text-primary animate-pulse" />
          ) : (
            <EyeOff className="w-5 h-5 text-muted-foreground" />
          )}
          <div className="text-xs text-muted-foreground">
            {isLooking ? "Engaged" : "Idle"}
          </div>
        </div>
        
        {/* Visual feedback dot */}
        <div 
          className="absolute w-2 h-2 bg-primary rounded-full transition-all duration-100 pointer-events-none"
          style={{
            left: `${gazePoint.x}%`,
            top: `${gazePoint.y}%`,
            opacity: isLooking ? 0.6 : 0,
          }}
        />
      </div>
    </div>
  );
};

export default EyeTracker;
