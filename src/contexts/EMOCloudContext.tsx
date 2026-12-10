/**
 * EMOCloud Context Provider
 * Manages emotion state and theme across the application
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import {
  Emotion,
  EmotionAction,
  handleEmotionAction,
  detectEmotionFromCamera,
} from "@/utils/emocloud";

interface EMOCloudContextType {
  currentEmotion: Emotion | null;
  currentAction: EmotionAction | null;
  isDetecting: boolean;
  setEmotion: (emotion: Emotion) => void;
  detectEmotion: () => Promise<void>;
  reset: () => void;
}

const EMOCloudContext = createContext<EMOCloudContextType | undefined>(undefined);

export function EMOCloudProvider({ children }: { children: ReactNode }) {
  const [currentEmotion, setCurrentEmotion] = useState<Emotion | null>(null);
  const [currentAction, setCurrentAction] = useState<EmotionAction | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  const setEmotion = useCallback((emotion: Emotion) => {
    setCurrentEmotion(emotion);
    const action = handleEmotionAction(emotion);
    setCurrentAction(action);
  }, []);

  const detectEmotion = useCallback(async () => {
    setIsDetecting(true);
    try {
      const detected = await detectEmotionFromCamera();
      setEmotion(detected);
    } finally {
      setIsDetecting(false);
    }
  }, [setEmotion]);

  const reset = useCallback(() => {
    setCurrentEmotion(null);
    setCurrentAction(null);
  }, []);

  return (
    <EMOCloudContext.Provider
      value={{
        currentEmotion,
        currentAction,
        isDetecting,
        setEmotion,
        detectEmotion,
        reset,
      }}
    >
      {children}
    </EMOCloudContext.Provider>
  );
}

export function useEMOCloud() {
  const context = useContext(EMOCloudContext);
  if (!context) {
    throw new Error("useEMOCloud must be used within EMOCloudProvider");
  }
  return context;
}
