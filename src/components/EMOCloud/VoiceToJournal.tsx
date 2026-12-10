/**
 * VoiceToJournal Component
 * Converts voice input to diary entries and saves them encrypted
 */

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Loader2, Save, Trash2, Lock } from "lucide-react";
import { useEMOCloud } from "@/contexts/EMOCloudContext";
import { convertVoiceToText, saveEmotionalEntry, Emotion } from "@/utils/emocloud";
import { toast } from "sonner";

export function VoiceToJournal() {
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { currentEmotion } = useEMOCloud();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleVoiceInput = async () => {
    if (isListening) return;

    setIsListening(true);
    try {
      const text = await convertVoiceToText();
      setTranscript((prev) => prev + (prev ? " " : "") + text);
      toast.success("Voice recorded successfully!");
    } catch (error) {
      toast.error("Failed to process voice input");
      console.error(error);
    } finally {
      setIsListening(false);
    }
  };

  const handleSaveEntry = async () => {
    if (!transcript.trim()) {
      toast.error("Please add some text to your entry");
      return;
    }

    if (!currentEmotion) {
      toast.error("Please detect your mood first");
      return;
    }

    setIsSaving(true);
    try {
      saveEmotionalEntry({
        emotion: currentEmotion,
        text: transcript,
        timestamp: new Date(),
      });
      setTranscript("");
      toast.success("Entry saved to encrypted vault!");
    } catch (error) {
      toast.error("Failed to save entry");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClear = () => {
    setTranscript("");
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mic className="w-5 h-5" />
          Voice to Journal
        </CardTitle>
        <CardDescription>
          Record your thoughts, convert to text, and save encrypted
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Emotion Display */}
        {currentEmotion && (
          <div className="p-3 bg-accent/10 rounded-lg flex items-center justify-between">
            <span className="text-sm font-medium capitalize">
              Current Mood: <span className="text-accent ml-2">{currentEmotion}</span>
            </span>
          </div>
        )}

        {/* Transcript Text Area */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Your Entry</label>
          <Textarea
            ref={textareaRef}
            placeholder="Your voice will appear here, or type directly..."
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground">
            {transcript.length} characters
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={handleVoiceInput}
            disabled={isListening}
            className="flex-1 min-w-[120px]"
          >
            {isListening ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Listening...
              </>
            ) : (
              <>
                <Mic className="w-4 h-4 mr-2" />
                Record Voice
              </>
            )}
          </Button>

          <Button
            onClick={handleClear}
            variant="outline"
            disabled={!transcript.trim()}
            className="flex-1 min-w-[120px]"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>

          <Button
            onClick={handleSaveEntry}
            disabled={!transcript.trim() || !currentEmotion || isSaving}
            className="flex-1 min-w-[120px] bg-gradient-to-r from-primary to-accent"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Save Encrypted
              </>
            )}
          </Button>
        </div>

        {/* Info Box */}
        <div className="p-3 bg-muted rounded-lg text-xs text-muted-foreground">
          <p className="flex items-start gap-2">
            <span>💡</span>
            <span>Your entries are encrypted and stored locally. No one can access them but you!</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
