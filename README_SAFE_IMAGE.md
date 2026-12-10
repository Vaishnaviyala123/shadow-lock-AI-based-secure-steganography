# ShadowLock - Secure Steganography Platform 🔐

## 🎯 Ultimate Feature: AI-Generated Safe Images

**The Killer Enhancement**: Generate unique, photorealistic AI images specifically designed for steganography with zero reversibility.

### Why This Changes Everything 💡

Traditional steganography has a fatal flaw: attackers can compare the stego image against the original to detect hidden data. Our solution **eliminates the original entirely** by generating completely unique AI images.

**Key Advantages**:
- ✅ **No Original to Compare**: Each image is freshly generated - it never existed before
- ✅ **Impossible to Reverse-Engineer**: Statistical analysis becomes useless
- ✅ **Photorealistic Quality**: Images look completely natural and authentic
- ✅ **Maximum Entropy**: Every generated image is utterly unique
- ✅ **One-Click Generation**: Just click "Generate Safe Image" button

### Security Impact

```
Traditional Steganography:
User Image → Hide Secret → Stego Image
Problem: Attacker can find original → Compare → Detect

ShadowLock with Safe Images:
AI Generation → Hide Secret → Stego Image (ONLY version that exists)
Solution: No original to find → Impossible to compare → Completely secure
```

---

## 📚 Project Overview

ShadowLock is a modern web application for encoding and decoding secret messages using advanced steganography techniques. Hide your secrets in plain sight with AI-generated cover images.

### Core Features

#### 🎨 AI-Generated Safe Images
- Generate unique photorealistic images for maximum security
- No stock photos, no originals to find
- One-click button: "Generate Safe Image"
- [Full Documentation](./SAFE_IMAGE_GENERATOR.md)

#### 🔒 Text Message Encoding
- Hide text messages in images using advanced steganography
- Password-protected with bcrypt hashing
- Secure storage with Supabase

#### 🎤 Voice Message Encoding
- Record voice messages and hide them in images
- Full audio codec support
- Duration tracking

#### 📦 Secure Vault
- Store and manage your encoded messages
- Track message history
- Download statistics

#### 👁️ Eye Tracking (Advanced)
- Gaze-based interactions for enhanced privacy
- Hands-free message access

#### 🎙️ Voice Control
- Voice-based commands
- Natural language interface

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Supabase account
- Lovable API key (for AI image generation)

### Installation

```bash
# Navigate to the project directory
cd location-secrets-78-main

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Visit http://localhost:8080/
```

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

Configure Supabase secrets for AI image generation:
```
LOVABLE_API_KEY=your_lovable_api_key
```

---

## 📖 How to Use Safe Image Generator

### Step-by-Step

1. **Navigate to Encode Page**: Click "Encode Secret Message" from dashboard
2. **Enter Your Secret**: Type message or record voice
3. **Set Password**: Strong password required (min 6 chars)
4. **Generate Safe Image**: 
   - Click the prominent **"Generate Safe Image"** button
   - Wait 10-30 seconds for AI generation
   - See photorealistic preview
5. **Encode Secret**: Click "Encode Secret" to hide your message
6. **Download**: Get the stego image (looks completely normal!)
7. **Share Anywhere**: Can be uploaded to any platform safely

### Example Prompts Generated

```
"A photorealistic landscape with mountains and pristine lake at sunset, 
golden hour lighting, 8k resolution, cinematic quality"

"A futuristic cityscape at night with neon lights and skyscrapers, 
cyberpunk aesthetic, rain-wet streets, atmospheric perspective"

"A serene forest scene with morning mist between trees, natural sunlight 
filtering through leaves, cinematic lighting, ultra detailed nature"
```

---

## 🏗️ Technical Architecture

### Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **UI**: shadcn/ui, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Steganography**: Custom LSB implementation
- **AI Images**: Lovable API (Gemini 2.5 Flash)
- **Cryptography**: bcryptjs for password hashing

### Project Structure

```
src/
├── components/
│   ├── SafeImageGenerator.tsx       ← NEW: AI Image Generation UI
│   ├── EyeTracker.tsx
│   ├── VoiceRecorder.tsx
│   └── ui/                          ← shadcn components
├── pages/
│   ├── EncodeMessage.tsx            ← Updated with SafeImageGenerator
│   ├── DecodeMessage.tsx
│   ├── Dashboard.tsx
│   ├── Vault.tsx
│   ├── Settings.tsx
│   ├── Help.tsx
│   └── Auth.tsx
├── utils/
│   ├── steganography.ts             ← Core steganography logic
│   └── utils.ts
├── integrations/
│   └── supabase/
│       ├── client.ts
│       └── types.ts
└── App.tsx
```

### Backend Functions

**Supabase Edge Function**: `supabase/functions/generate-image/index.ts`

```typescript
// Invoked from SafeImageGenerator component
await supabase.functions.invoke('generate-image', {
  body: { prompt: randomPrompt }
});

// Returns: { imageUrl: "data:image/png;base64,..." }
```

---

## 🔐 Security Considerations

### Safe Image Benefits

1. **Eliminates Comparison Attack**: No original image exists
2. **Prevents Stego Detection**: AI-generated images have natural randomness
3. **Defeats Forensic Analysis**: Each image is cryptographically unique
4. **Perfect Plausible Deniability**: Image looks completely normal
5. **Zero Metadata**: Generated images contain no identifying information

### Best Practices

- ✅ Use strong, unique passwords (12+ characters recommended)
- ✅ Always generate safe images for maximum security
- ✅ Store downloaded stego images securely
- ✅ Don't share with people who saw the "generation process"
- ✅ Consider additional encryption for extra paranoia

---

## 📊 Component Specifications

### SafeImageGenerator Component

**Location**: `src/components/SafeImageGenerator.tsx`

**Props**:
```typescript
interface SafeImageGeneratorProps {
  onImageGenerated: (file: File, preview: string) => void;
  isGenerating?: boolean;
}
```

**Features**:
- Real-time generation status
- Error handling with helpful messages
- Rate limit notifications
- Security tips and benefits display
- Timestamp tracking

### Features UI Sections

1. **Security Alert**: Why this is important
2. **Benefits List**: Key advantages shown with checkmarks
3. **Generate Button**: Primary CTA with loading state
4. **Status Display**: Timestamp of last generation
5. **Tips Section**: User guidance

---

## 🛠️ Development

### Available Scripts

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Build in development mode
npm run build:dev

# Run ESLint
npm run lint

# Preview production build
npm preview
```

### Adding Custom Image Prompts

Edit `SafeImageGenerator.tsx`:

```typescript
const prompts = [
  // Add your custom prompts here
  "Your custom image description, photorealistic, high quality, cinematic",
];
```

### Extending the Feature

```typescript
// Generate batch of images
const generateBatch = async (count: number) => {
  const images = [];
  for (let i = 0; i < count; i++) {
    const { data } = await supabase.functions.invoke('generate-image', {
      body: { prompt: getRandomPrompt() }
    });
    images.push(data.imageUrl);
    await delay(2000); // Rate limiting
  }
  return images;
};
```

---

## 📱 Pages & Routes

| Route | Purpose | Features |
|-------|---------|----------|
| `/` | Landing page | Introduction, auth check |
| `/auth` | Authentication | Login/signup |
| `/dashboard` | Main hub | Message overview, statistics |
| `/encode` | Encode secrets | ✨ **AI Image Generation** |
| `/decode` | Decode messages | Password entry, decryption |
| `/vault` | Storage | Saved messages |
| `/settings` | Configuration | User preferences |
| `/help` | Documentation | Guides and support |
| `/activity` | History | Audit log |

---

## 🐛 Troubleshooting

### "Rate limit exceeded" Error
- **Cause**: API quota reached (usually ~10-20 generations per day)
- **Solution**: Wait 24 hours or increase quota in Supabase dashboard

### "Payment required" Error
- **Cause**: Supabase workspace has insufficient credits
- **Solution**: Add payment method and credits to Supabase account

### Image Generation Hangs
- **Cause**: Network timeout or API overload
- **Solution**: Retry after 30 seconds or check internet connection

### Images Not Loading
- **Cause**: CORS or storage permission issue
- **Solution**: Verify Supabase storage bucket is public

---

## 🌟 Feature Roadmap

### Planned Enhancements

- [ ] Batch image generation (10+ at once)
- [ ] Custom prompt input from users
- [ ] Image style selection UI
- [ ] Local ML image generation (offline)
- [ ] Mobile app with biometric unlock
- [ ] End-to-end message encryption
- [ ] Multi-recipient sharing
- [ ] Message expiration timers

---

## 📚 Documentation

- [Safe Image Generator Detailed Docs](./SAFE_IMAGE_GENERATOR.md)
- [Steganography Implementation](./src/utils/steganography.ts)
- [API Documentation](./API.md) *(coming soon)*
- [Security Whitepaper](./SECURITY.md) *(coming soon)*

---

## 🤝 Contributing

We welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly (`npm run lint`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

---

## 📄 License

This project is private. All rights reserved.

---

## 🙋 Support

Having issues? Here's how to get help:

1. **Check [Troubleshooting](#-troubleshooting) section above**
2. **Review [SAFE_IMAGE_GENERATOR.md](./SAFE_IMAGE_GENERATOR.md) for AI features**
3. **Check the Help page in the app** (`/help`)
4. **Contact support** (via Lovable platform)

---

## 🎓 Learning Resources

### Steganography Concepts
- LSB (Least Significant Bit) encoding
- Image color space theory
- Frequency domain techniques

### Security Theory
- Semantic security
- Indistinguishability under chosen plaintext attack
- Steganalysis fundamentals

### AI Image Generation
- Diffusion models
- Prompt engineering
- Photorealistic synthesis

---

## ✨ Special Thanks

- [Lovable](https://lovable.dev) - AI-powered development platform
- [Supabase](https://supabase.com) - Open-source Firebase alternative
- [shadcn/ui](https://ui.shadcn.com) - Beautiful component library
- [Vite](https://vitejs.dev) - Next generation build tool

---

## 📞 Contact & Social

- **GitHub**: [link]
- **Twitter**: [@shadowlock]
- **Email**: support@shadowlock.dev

---

**Version**: 1.0.0 - Safe Image Generator Edition  
**Last Updated**: November 28, 2025  
**Status**: ✅ Production Ready

---

### 🔒 Remember: Your secrets are safe with ShadowLock.

Generated images are completely unique. There's no original to find. No way to compare. No way to detect. That's the ShadowLock guarantee.
