# EMOCloud - Emotional Intelligence System

## Overview

**EMOCloud** is a comprehensive, AI-powered emotional intelligence system integrated into your ShadowLock dashboard. It combines mood detection, voice-to-text journaling, music recommendations, motivational content, and encrypted diary storage to create a holistic emotional wellness experience.

---

## Features

### 1. **Mood Detection** 🎥
- Camera-based emotion detection using webcam
- Supported emotions: Happy, Sad, Angry, Confident, Emotional, Neutral
- Real-time emotion analysis
- Instant theme/wallpaper switching based on detected mood

### 2. **Voice-to-Journal** 🎤
- Convert voice input to text using Web Speech API
- Automatic diary entry creation
- Encrypted storage of personal thoughts
- Emotion tagging for each entry

### 3. **Music Suggestions** 🎵
- Personalized music recommendations based on mood
- Integration-ready for Spotify, Apple Music, YouTube Music
- Curated playlists for each emotion
- One-click song suggestions

### 4. **Motivational Content** 💫
- Emotion-specific motivational messages
- Humor and memes tailored to your mood
- Uplifting quotes and affirmations
- Daily inspiration generator

### 5. **Theme Wallpaper** 🎨
- Dynamic theme switching based on emotion
- Beautiful gradient backgrounds
- Color palette extraction
- Tailwind CSS integration

### 6. **Emotion Vault** 🔐
- Encrypted diary entries storage
- Local browser storage (localStorage/IndexedDB)
- View, hide, and delete entries
- Privacy-first design

---

## File Structure

```
src/
├── components/
│   └── EMOCloud/
│       ├── MoodDetector.tsx         # Webcam emotion detection
│       ├── VoiceToJournal.tsx       # Voice input & journaling
│       ├── SongSuggestion.tsx       # Music recommendations
│       ├── MotivationalContent.tsx  # Messages & humor
│       ├── MoodWallpaper.tsx        # Theme configuration
│       └── EmotionVault.tsx         # Encrypted storage
├── contexts/
│   └── EMOCloudContext.tsx          # Global emotion state
├── pages/
│   └── EMOCloudDashboard.tsx        # Main dashboard page
├── utils/
│   └── emocloud.ts                  # Core utility functions
└── App.tsx                          # (Updated with EMOCloud route)
```

---

## Core Components

### **EMOCloudProvider**
Global context provider for emotion state management.

```tsx
import { EMOCloudProvider } from "@/contexts/EMOCloudContext";

<EMOCloudProvider>
  <YourApp />
</EMOCloudProvider>
```

### **useEMOCloud Hook**
Access emotion state and functions anywhere in your app.

```tsx
const { currentEmotion, currentAction, setEmotion, detectEmotion } = useEMOCloud();
```

### **MoodDetector**
Camera-based emotion detection component.

```tsx
<MoodDetector />
// Provides:
// - Real-time camera preview
// - Emotion detection button
// - Current emotion display
```

### **VoiceToJournal**
Voice-to-text diary component with encryption.

```tsx
<VoiceToJournal />
// Provides:
// - Microphone recording
// - Text editing
// - Encrypted storage
// - Mood tagging
```

### **SongSuggestion**
Music recommendation component.

```tsx
<SongSuggestion />
// Provides:
// - Mood-based music suggestions
// - Refresh functionality
// - Integration hooks for music platforms
```

### **MotivationalContent**
Motivational messages and humor component.

```tsx
<MotivationalContent />
// Provides:
// - Emotion-specific quotes
// - Funny jokes & memes
// - Daily inspiration
```

### **MoodWallpaper**
Theme preview and color palette component.

```tsx
<MoodWallpaper />
// Provides:
// - Live theme preview
// - Color palette display
// - Tailwind CSS classes
// - Color copying feature
```

### **EmotionVault**
Encrypted diary management component.

```tsx
<EmotionVault />
// Provides:
// - Entry list display
// - Encryption/decryption
// - Delete functionality
// - Mood filtering
```

---

## Utility Functions

### **handleEmotionAction(emotion)**
Core function that processes emotion and returns actions.

```tsx
const action = handleEmotionAction("happy");
// Returns:
// {
//   theme: "happy",
//   themeConfig: { background, primary, secondary, ... },
//   songSuggestion: "🎵 Walking on Sunshine - Katrina & The Waves",
//   message: "🌟 Your energy is contagious! Keep spreading that joy!",
//   memeUrl: "😄 Why did the coffee file a police report?...",
//   color: "rgb(255, 193, 7)"
// }
```

### **detectEmotionFromCamera()**
Detects emotion from webcam (placeholder - needs AI integration).

```tsx
const emotion = await detectEmotionFromCamera();
// Returns: "happy" | "sad" | "angry" | "confident" | "emotional" | "neutral"
```

### **convertVoiceToText()**
Converts microphone input to text using Web Speech API.

```tsx
const text = await convertVoiceToText();
// Returns: "Hello, I'm feeling great today!"
```

### **encryptDiary(text)** / **decryptDiary(encrypted)**
Simple encryption/decryption (replace with real encryption library).

```tsx
const encrypted = encryptDiary("My secret thoughts");
const decrypted = decryptDiary(encrypted);
```

### **saveEmotionalEntry(entry)**
Saves encrypted entry to localStorage.

```tsx
saveEmotionalEntry({
  emotion: "happy",
  text: "Had an amazing day today!",
  timestamp: new Date()
});
```

### **getEmotionalEntries()**
Retrieves all stored entries.

```tsx
const entries = getEmotionalEntries();
```

---

## Theme Configuration

Each emotion has a dedicated theme configuration:

```tsx
interface ThemeConfig {
  background: string;      // Tailwind gradient
  primary: string;         // RGB color
  secondary: string;       // RGB color
  text: string;           // Text color class
  accent: string;         // RGB color
  gradientFrom: string;   // Tailwind class
  gradientTo: string;     // Tailwind class
}
```

### Emotion Themes:
- **Happy**: Bright yellows and oranges
- **Sad**: Cool blues and slates
- **Angry**: Deep reds and oranges
- **Confident**: Neon purples and pinks
- **Emotional**: Soft pinks and purples
- **Neutral**: Calm grays and slates

---

## Music Suggestions

Pre-configured playlists for each emotion (ready for Spotify/Apple Music integration):

```tsx
{
  happy: ["Walking on Sunshine", "Good as Hell", "Don't Stop Me Now", ...],
  sad: ["Mad World", "Hurt", "Someone Like You", ...],
  angry: ["Break Stuff", "Killing in the Name", "Smells Like Teen Spirit", ...],
  confident: ["Eye of the Tiger", "Lose Yourself", "We Will Rock You", ...],
  emotional: ["Someone Like You", "Skinny Love", "Iris", ...],
  neutral: ["Clair de Lune", "Weightless", "Ambient 1: Music for Airports", ...]
}
```

---

## Motivational Messages

50+ pre-written messages tailored to each emotion:

```tsx
{
  happy: [
    "🌟 Your energy is contagious! Keep spreading that joy!",
    "😊 You're absolutely crushing it today!",
    "✨ Keep that smile going - you've got this!",
    ...
  ],
  sad: [
    "🤍 It's okay to feel down. You're stronger than you know.",
    "💙 This too shall pass. You've overcome before, you'll do it again.",
    ...
  ],
  ...
}
```

---

## Meme/Humor Content

Tech-themed jokes and humor for light moments:

```tsx
[
  "😄 Why did the coffee file a police report? It got mugged!",
  "🤣 I told my computer I needed a break...",
  "😆 Why do programmers prefer dark mode?...",
  ...
]
```

---

## Integration Points

### Replace Placeholder AI Functions:

#### 1. **Emotion Detection** (Use TensorFlow.js or Azure Face API)
```tsx
// In emocloud.ts, replace:
export async function detectEmotionFromCamera(): Promise<Emotion> {
  // Integrate with TensorFlow.js Face API
  // or Azure Cognitive Services Face API
  // or your own ML model
}
```

#### 2. **Voice-to-Text** (Use actual Speech Recognition API)
```tsx
// Already uses Web Speech API, but can upgrade to:
// - Google Cloud Speech-to-Text
// - Azure Speech Services
// - Whisper API
```

#### 3. **Music Streaming** (Connect to Music APIs)
```tsx
// Add Spotify Web API
// or Apple Music API
// or YouTube Music API
// for actual track playing
```

#### 4. **Real Encryption** (Replace base64)
```tsx
// Use crypto-js library
// or TweetNaCl.js
// or libsodium.js
// for production-grade encryption
```

---

## Usage Example

### Basic Setup

```tsx
import { EMOCloudProvider } from "@/contexts/EMOCloudContext";
import EMOCloudDashboard from "@/pages/EMOCloudDashboard";

function App() {
  return (
    <EMOCloudProvider>
      <EMOCloudDashboard />
    </EMOCloudProvider>
  );
}
```

### Using Individual Components

```tsx
import { MoodDetector } from "@/components/EMOCloud/MoodDetector";
import { VoiceToJournal } from "@/components/EMOCloud/VoiceToJournal";
import { useEMOCloud } from "@/contexts/EMOCloudContext";

function MyPage() {
  const { currentEmotion } = useEMOCloud();

  return (
    <div>
      <MoodDetector />
      {currentEmotion && <VoiceToJournal />}
    </div>
  );
}
```

### Custom Emotion Handling

```tsx
import { useEMOCloud } from "@/contexts/EMOCloudContext";

function CustomComponent() {
  const { currentEmotion, currentAction, setEmotion } = useEMOCloud();

  return (
    <div>
      <button onClick={() => setEmotion("happy")}>
        Set to Happy
      </button>
      {currentAction && (
        <div>
          <p>{currentAction.message}</p>
          <p>{currentAction.songSuggestion}</p>
        </div>
      )}
    </div>
  );
}
```

---

## Data Storage

### localStorage Schema

```json
{
  "emocloud_entries": [
    {
      "emotion": "happy",
      "encrypted": "SGVsbG8gV29ybGQh",
      "timestamp": "2024-11-28T10:30:00.000Z"
    }
  ]
}
```

---

## Styling

All components use **Tailwind CSS** and **shadcn/ui** components:
- Responsive design (mobile-first)
- Dark mode support
- Gradient animations
- Glass morphism effects
- Smooth transitions

---

## Browser Support

- ✅ Chrome/Edge 88+
- ✅ Firefox 78+
- ✅ Safari 14+
- ⚠️ Mobile browsers (camera/microphone permissions required)

---

## Security & Privacy

- ✅ All data stored locally (no server upload)
- ✅ Entries encrypted before storage
- ✅ No external API calls for personal data
- ✅ User controls when emotion detection runs
- ✅ Full data deletion support

**Note**: Current encryption is base64 (demo only). Use real encryption library for production.

---

## Future Enhancements

- [ ] Integration with real AI emotion detection (TensorFlow.js)
- [ ] Spotify/Apple Music API integration
- [ ] Real AES-256 encryption
- [ ] Multi-device sync (encrypted cloud backup)
- [ ] Emotion trend analysis
- [ ] Daily mood reports
- [ ] Therapy/coach chatbot
- [ ] Social sharing (anonymized)
- [ ] Wearable device integration

---

## Troubleshooting

### Camera not working
- Check browser permissions
- Ensure HTTPS connection
- Test with Chrome first

### Microphone recording fails
- Grant microphone permissions
- Check mic in system settings
- Ensure no other apps using mic

### Entries not saving
- Clear localStorage and retry
- Check browser storage limits
- Verify encryption working

---

## License

Part of ShadowLock project. All rights reserved.

---

## Support

For issues or questions, check:
- EMOCloud components in `/src/components/EMOCloud/`
- EMOCloudContext in `/src/contexts/`
- Utility functions in `/src/utils/emocloud.ts`
