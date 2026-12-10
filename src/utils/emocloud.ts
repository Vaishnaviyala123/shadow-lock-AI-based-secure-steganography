/**
 * EMOCloud Utility Functions
 * Handles emotion detection, music suggestions, memes, and encryption
 */

export type Emotion = "happy" | "sad" | "angry" | "confident" | "emotional" | "neutral";

export interface EmotionAction {
  theme: string;
  themeConfig: ThemeConfig;
  songSuggestion: string;
  message: string;
  memeUrl?: string;
  color: string;
}

export interface ThemeConfig {
  background: string;
  primary: string;
  secondary: string;
  text: string;
  accent: string;
  gradientFrom: string;
  gradientTo: string;
}

// ============================================
// THEME CONFIGURATIONS
// ============================================

export const themeConfigs: Record<Emotion, ThemeConfig> = {
  happy: {
    background: "from-yellow-100 to-orange-100",
    primary: "rgb(255, 193, 7)",
    secondary: "rgb(255, 152, 0)",
    text: "text-gray-900",
    accent: "rgb(255, 87, 34)",
    gradientFrom: "from-yellow-400",
    gradientTo: "to-orange-400",
  },
  sad: {
    background: "from-slate-400 to-blue-300",
    primary: "rgb(59, 130, 246)",
    secondary: "rgb(148, 163, 184)",
    text: "text-slate-800",
    accent: "rgb(30, 144, 255)",
    gradientFrom: "from-blue-400",
    gradientTo: "to-slate-300",
  },
  angry: {
    background: "from-red-600 to-orange-600",
    primary: "rgb(220, 38, 38)",
    secondary: "rgb(245, 127, 23)",
    text: "text-red-50",
    accent: "rgb(239, 68, 68)",
    gradientFrom: "from-red-600",
    gradientTo: "to-orange-500",
  },
  confident: {
    background: "from-purple-900 via-purple-700 to-black",
    primary: "rgb(168, 85, 247)",
    secondary: "rgb(236, 72, 153)",
    text: "text-purple-50",
    accent: "rgb(139, 92, 246)",
    gradientFrom: "from-purple-500",
    gradientTo: "to-pink-500",
  },
  emotional: {
    background: "from-pink-200 via-purple-200 to-indigo-200",
    primary: "rgb(236, 72, 153)",
    secondary: "rgb(168, 85, 247)",
    text: "text-purple-900",
    accent: "rgb(139, 92, 246)",
    gradientFrom: "from-pink-300",
    gradientTo: "to-purple-300",
  },
  neutral: {
    background: "from-slate-200 to-slate-300",
    primary: "rgb(100, 116, 139)",
    secondary: "rgb(148, 163, 184)",
    text: "text-slate-900",
    accent: "rgb(71, 85, 105)",
    gradientFrom: "from-slate-400",
    gradientTo: "to-slate-500",
  },
};

// ============================================
// MUSIC SUGGESTIONS
// ============================================

const musicSuggestions: Record<Emotion, string[]> = {
  happy: [
    "🎵 Walking on Sunshine - Katrina & The Waves",
    "🎵 Good as Hell - Lizzo",
    "🎵 Don't Stop Me Now - Queen",
    "🎵 Shut Up and Dance - Walk the Moon",
    "🎵 Levitating - Dua Lipa",
  ],
  sad: [
    "🎵 Mad World - Gary Jules",
    "🎵 Hurt - Johnny Cash",
    "🎵 Someone Like You - Adele",
    "🎵 The Night We Met - Lord Huron",
    "🎵 Breathe Me - Sia",
  ],
  angry: [
    "🎵 Break Stuff - Limp Bizkit",
    "🎵 Killing in the Name - Rage Against the Machine",
    "🎵 Smells Like Teen Spirit - Nirvana",
    "🎵 Dani California - Red Hot Chili Peppers",
    "🎵 Sabotage - Beastie Boys",
  ],
  confident: [
    "🎵 Eye of the Tiger - Survivor",
    "🎵 Lose Yourself - Eminem",
    "🎵 We Will Rock You - Queen",
    "🎵 Another One Bites the Dust - Queen",
    "🎵 Started from the Bottom - Drake",
  ],
  emotional: [
    "🎵 Someone Like You - Adele",
    "🎵 Skinny Love - Bon Iver",
    "🎵 Iris - Goo Goo Dolls",
    "🎵 At Last - Etta James",
    "🎵 I Will Always Love You - Whitney Houston",
  ],
  neutral: [
    "🎵 Clair de Lune - Claude Debussy",
    "🎵 Weightless - Marconi Union",
    "🎵 Ambient 1: Music for Airports - Brian Eno",
    "🎵 Nuvole Bianche - Ludovico Einaudi",
    "🎵 Aqueous Transmission - Incubus",
  ],
};

// ============================================
// MOTIVATIONAL MESSAGES
// ============================================

const motivationalMessages: Record<Emotion, string[]> = {
  happy: [
    "🌟 Your energy is contagious! Keep spreading that joy!",
    "😊 You're absolutely crushing it today!",
    "✨ Keep that smile going - you've got this!",
    "🎉 You're a ray of sunshine in someone's day!",
    "💪 Nothing can stop you when you're in this zone!",
  ],
  sad: [
    "🤍 It's okay to feel down. You're stronger than you know.",
    "💙 This too shall pass. You've overcome before, you'll do it again.",
    "🌙 Rest, reflect, and remember: you are worthy.",
    "☔ Every storm passes. Better days are coming.",
    "🌱 Growth happens in the dark. You're becoming something beautiful.",
  ],
  angry: [
    "🔥 That fire in you? Channel it into something amazing.",
    "💢 Your passion is your power. Direct it wisely.",
    "⚡ Take a deep breath. You're stronger than your anger.",
    "🎯 Use this energy to make real change.",
    "🛡️ Protect your peace, not your pride.",
  ],
  confident: [
    "👑 You were born to shine. Believe it.",
    "🚀 The world is waiting for your brilliance.",
    "🌟 You're not just surviving, you're thriving.",
    "💎 Diamond energy - rare, valuable, unbreakable.",
    "🎪 Own every room you walk into.",
  ],
  emotional: [
    "❤️ Your sensitivity is your superpower.",
    "🎨 Feel everything deeply - that's what makes you special.",
    "💝 Emotions are wisdom. Trust them.",
    "🌸 Your tender heart is beautiful.",
    "🦋 You're in a cocoon moment. Transformation incoming.",
  ],
  neutral: [
    "🧘 Balance is beautiful. You're exactly where you need to be.",
    "⚖️ Peace isn't boring, it's powerful.",
    "🌊 Go with the flow. You've got this.",
    "🎯 Steady wins the race. Keep going.",
    "✨ Sometimes calm is the best storm.",
  ],
};

// ============================================
// MEME / FUNNY CONTENT
// ============================================

const memesAndContent: string[] = [
  "😄 Why did the coffee file a police report? It got mugged!",
  "🤣 I told my computer I needed a break and now it won't stop sending me Kit-Kat ads.",
  "😆 Why do programmers prefer dark mode? Because light attracts bugs!",
  "🎭 What's the object-oriented way to become wealthy? Inheritance!",
  "😂 Why did the programmer go broke? Because he used up all his cache!",
  "🤓 How many programmers does it take to change a light bulb? None, that's a hardware problem!",
  "😜 Why do Java developers wear glasses? Because they don't C#!",
  "🎪 I would tell you a UDP joke, but you might not get it.",
];

// ============================================
// CORE EMOTION ACTION HANDLER
// ============================================

export function handleEmotionAction(emotion: Emotion): EmotionAction {
  const themeConfig = themeConfigs[emotion];
  const songs = musicSuggestions[emotion];
  const messages = motivationalMessages[emotion];
  const memes = memesAndContent;

  const randomSong = songs[Math.floor(Math.random() * songs.length)];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  const randomMeme = memes[Math.floor(Math.random() * memes.length)];

  return {
    theme: emotion,
    themeConfig,
    songSuggestion: randomSong,
    message: randomMessage,
    memeUrl: randomMeme,
    color: themeConfig.primary,
  };
}

// ============================================
// PLACEHOLDER AI FUNCTIONS (Replace with real AI later)
// ============================================

/**
 * Placeholder: Detects emotion from camera/webcam
 * Replace with actual TensorFlow.js or Azure Face API later
 */
export async function detectEmotionFromCamera(): Promise<Emotion> {
  // Simulate emotion detection delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const emotions: Emotion[] = ["happy", "sad", "angry", "confident", "emotional", "neutral"];
  return emotions[Math.floor(Math.random() * emotions.length)];
}

/**
 * Placeholder: Converts voice to text
 * Replace with actual Web Speech API or Whisper API later
 */
export async function convertVoiceToText(): Promise<string> {
  return new Promise((resolve) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      resolve("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      console.log("🎤 Listening...");
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      resolve(transcript);
    };

    recognition.onerror = () => {
      resolve("Sorry, I couldn't understand that. Please try again.");
    };

    recognition.start();
  });
}

/**
 * Placeholder: Gets music suggestion based on emotion
 */
export function getMusicSuggestion(emotion: Emotion): string {
  const songs = musicSuggestions[emotion];
  return songs[Math.floor(Math.random() * songs.length)];
}

/**
 * Returns a demo preview URL for an emotion.
 * These are sample/demo MP3s intended for previewing playback in-app.
 * Replace with real streaming API links (Spotify/YouTube) in production.
 */
export function getMusicPreviewUrl(emotion: Emotion): string {
  switch (emotion) {
    case "sad":
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"; // mellow demo
    case "angry":
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"; // more driving/demo
    case "happy":
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; // upbeat demo
    case "confident":
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3";
    case "emotional":
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3";
    default:
      return "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
  }
}

/**
 * Placeholder: Gets meme/funny content
 */
export function getMemeOfTheDay(emotion: Emotion): string {
  const memes = memesAndContent;
  return memes[Math.floor(Math.random() * memes.length)];
}

// ============================================
// ENCRYPTION / DECRYPTION (Placeholder)
// ============================================

/**
 * Placeholder: Simple encryption (replace with real encryption library like crypto-js)
 */
export function encryptDiary(text: string): string {
  // Simple base64 encoding (NOT SECURE - for demo only)
  // We accept a JSON string here so callers can encrypt objects containing
  // text, image (data URL) and/or voice (data URL). Replace with a
  // real crypto library (AES) for production.
  return btoa(text);
}

/**
 * Placeholder: Simple decryption
 */
export function decryptDiary(encrypted: string): string {
  try {
    return atob(encrypted);
  } catch {
    return "Failed to decrypt";
  }
}

/**
 * Save emotional entry to localStorage
 */
export function saveEmotionalEntry(entry: {
  emotion: Emotion;
  text?: string | null;
  image?: string | null; // data URL or remote URL
  voice?: string | null; // data URL
  timestamp: Date;
}): void {
  try {
    const entries = JSON.parse(localStorage.getItem("emocloud_entries") || "[]");

    // Build a structured payload so images/voice are preserved and encrypted
    const payload = JSON.stringify({
      text: entry.text ?? null,
      image: entry.image ?? null,
      voice: entry.voice ?? null,
    });

    entries.push({
      emotion: entry.emotion,
      encrypted: encryptDiary(payload),
      timestamp: entry.timestamp.toISOString(),
    });

    localStorage.setItem("emocloud_entries", JSON.stringify(entries));
  } catch (error) {
    console.error("Failed to save emotional entry:", error);
  }
}

/**
 * Retrieve emotional entries from localStorage
 */
export function getEmotionalEntries(): Array<{
  emotion: Emotion;
  encrypted: string;
  timestamp: string;
}> {
  try {
    return JSON.parse(localStorage.getItem("emocloud_entries") || "[]");
  } catch {
    return [];
  }
}

/**
 * Delete emotional entry
 */
export function deleteEmotionalEntry(timestamp: string): void {
  try {
    const entries = JSON.parse(localStorage.getItem("emocloud_entries") || "[]");
    const filtered = entries.filter((e: any) => e.timestamp !== timestamp);
    localStorage.setItem("emocloud_entries", JSON.stringify(filtered));
  } catch (error) {
    console.error("Failed to delete entry:", error);
  }
}
