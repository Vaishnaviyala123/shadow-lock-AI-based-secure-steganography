/**
 * EmotionVault Component
 * Displays encrypted emotional diary entries
 */

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Trash2, Eye, EyeOff } from "lucide-react";
import { getEmotionalEntries, deleteEmotionalEntry, decryptDiary, Emotion } from "@/utils/emocloud";
import { toast } from "sonner";

interface VaultEntry {
  emotion: Emotion;
  encrypted: string;
  timestamp: string;
}

export function EmotionVault() {
  const [entries, setEntries] = useState<VaultEntry[]>([]);
  const [decryptedEntries, setDecryptedEntries] = useState<Record<string, any>>({});
  const [visibleEntries, setVisibleEntries] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    const allEntries = getEmotionalEntries();
    setEntries(allEntries);
  };

  const handleDelete = (timestamp: string) => {
    if (confirm("Are you sure you want to delete this entry?")) {
      deleteEmotionalEntry(timestamp);
      setEntries(entries.filter((e) => e.timestamp !== timestamp));
      setDecryptedEntries((prev) => {
        const newDecrypted = { ...prev };
        delete newDecrypted[timestamp];
        return newDecrypted;
      });
      toast.success("Entry deleted");
    }
  };

  const toggleVisibility = (timestamp: string) => {
    if (visibleEntries.has(timestamp)) {
      setVisibleEntries((prev) => {
        const newSet = new Set(prev);
        newSet.delete(timestamp);
        return newSet;
      });
    } else {
      // Decrypt on view
      const entry = entries.find((e) => e.timestamp === timestamp);
      if (entry && !decryptedEntries[timestamp]) {
        const decrypted = decryptDiary(entry.encrypted);
        // Try to parse structured payload (text, image, voice). If parsing fails,
        // keep the raw string.
        let parsed: any = null;
        try {
          parsed = JSON.parse(decrypted);
        } catch {
          parsed = decrypted;
        }

        setDecryptedEntries((prev) => ({
          ...prev,
          [timestamp]: parsed,
        }));
      }

      setVisibleEntries((prev) => new Set(prev).add(timestamp));
    }
  };

  const emotionEmojis: Record<Emotion, string> = {
    happy: "😊",
    sad: "😢",
    angry: "😠",
    confident: "💪",
    emotional: "💔",
    neutral: "😐",
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Encrypted Emotion Vault
        </CardTitle>
        <CardDescription>
          {entries.length} encrypted {entries.length === 1 ? "entry" : "entries"} stored safely
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {entries.length === 0 ? (
          <div className="p-8 text-center">
            <Lock className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
            <p className="text-muted-foreground">No entries yet. Start recording your thoughts!</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {entries.map((entry) => (
              <div
                key={entry.timestamp}
                className="p-4 border border-primary/20 rounded-lg hover:border-primary/40 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{emotionEmojis[entry.emotion]}</span>
                      <span className="text-xs font-semibold px-2 py-1 bg-primary/10 rounded capitalize">
                        {entry.emotion}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatDate(entry.timestamp)}</span>
                    </div>

                    {visibleEntries.has(entry.timestamp) ? (
                      // Render structured decrypted payload
                      (() => {
                        const payload = decryptedEntries[entry.timestamp];
                        if (!payload) return <p className="text-sm text-foreground">Failed to decrypt</p>;

                        // If payload is a plain string
                        if (typeof payload === "string") {
                          return <p className="text-sm text-foreground break-words">{payload}</p>;
                        }

                        // If payload is an object with text/image/voice
                        return (
                          <div className="space-y-3">
                            {payload.text ? (
                              <p className="text-sm text-foreground break-words">{payload.text}</p>
                            ) : null}

                            {payload.image ? (
                              <div>
                                <img
                                  src={payload.image}
                                  alt="Attached"
                                  className="max-w-xs w-full h-auto object-contain rounded-lg border border-border cursor-pointer"
                                  onClick={() => window.open(payload.image, "_blank")}
                                />
                                <p className="text-xs text-muted-foreground mt-1">Click image to open full size</p>
                              </div>
                            ) : null}

                            {payload.voice ? (
                              <div>
                                <audio controls src={payload.voice} className="w-full" />
                                <p className="text-xs text-muted-foreground mt-1">Audio attached</p>
                              </div>
                            ) : null}
                          </div>
                        );
                      })()
                    ) : (
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground italic">Encrypted entry</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleVisibility(entry.timestamp)}
                      title={visibleEntries.has(entry.timestamp) ? "Hide" : "Show"}
                    >
                      {visibleEntries.has(entry.timestamp) ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(entry.timestamp)}
                      className="text-destructive hover:text-destructive/80"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
