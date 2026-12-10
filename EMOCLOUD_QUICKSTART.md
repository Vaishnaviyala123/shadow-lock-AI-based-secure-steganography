# EMOCloud Quick Start Guide

## 🚀 Getting Started with EMOCloud

EMOCloud is your emotional intelligence companion built into ShadowLock. Track your mood, write mood-prompted journal entries, and get personalized experiences based on your emotional state.

---

## 📱 First Time Setup

### Step 1: Access EMOCloud
1. Log in to ShadowLock
2. Navigate to **Dashboard** → **Mood Dashboard** (or go to `/mood-dashboard`)
3. You'll see your current mood (defaults to HAPPY if first time)

### Step 2: Set Your Current Mood
1. Click the **"Change Mood"** button on the Mood Dashboard
2. Select one of 5 moods:
   - 😊 **HAPPY** - Feeling joyful and upbeat
   - 😢 **SAD** - Feeling down or melancholic
   - 💪 **CONFIDENT** - Feeling strong and assured
   - 💭 **EMOTIONAL** - Feeling expressive and creative
   - 😠 **ANGRY** - Feeling frustrated or tense

3. Optionally add a **note** about what triggered this mood
4. Click **Set Mood**

### Step 3: Customize Your Preferences
1. Go to **Settings** (planned for Phase 2)
2. Toggle **Auto-Detect** if you want automatic emotion detection
3. Toggle **Music** to enable/disable mood-based music

---

## 📊 Understanding Your Mood Dashboard

### Current Mood Card
- Shows your current mood with emoji and name
- Displays how long you've been in this mood
- Quick access to change your mood

### Statistics Cards
| Card | Shows |
|------|-------|
| **Total Entries** | How many mood entries this week |
| **Most Common** | Your most frequent mood |
| **Music** | Whether music feature is enabled |
| **Auto-Detect** | Whether auto-detection is active |

### Mood Charts
- **Bar Chart**: How often each mood appears (7-day view)
- **Pie Chart**: Proportion of each mood (visual representation)

### Quick Actions
- 📝 **Write Journal** - Start a new journal entry
- 🎵 **Mood Music** - Play music for your mood (coming soon)
- ⚙️ **Settings** - Customize your EMOCloud experience

### Recent Mood History
- See your last 5 mood entries
- Timestamps show when you recorded each mood
- Notes appear as badges if added

---

## 📝 Journaling Guide

### Accessing Your Journal
1. From Mood Dashboard, click **"Write Journal"** OR
2. Navigate directly to `/mood-journal`

### Creating a New Entry

#### Step 1: Click "New Entry"
- You'll see a prompt tailored to your current mood

#### Step 2: Give Your Entry a Title
- Make it meaningful but brief
- Examples:
  - "Today's Happy Moments"
  - "Processing My Feelings"
  - "Confidence Boost"

#### Step 3: Write Your Content
- The textarea shows a mood-specific prompt
- Write freely - there's no length limit
- Express yourself authentically

#### Step 4: Save
- Click **Save Entry**
- Your entry is saved with your mood, title, and content
- Automatically linked to the mood you were in

### Managing Your Entries

#### Viewing an Entry
1. Click **View** on any entry card
2. See the full content and mood association
3. Check the creation date/time

#### Editing an Entry
1. Click **View** to open the entry
2. Click **Edit Entry**
3. Make changes to title or content
4. Click **Save Entry**

#### Deleting an Entry
1. From the journal list, click the **trash icon**
2. Entry is immediately deleted
3. This action cannot be undone

#### Searching Entries
1. Use the **search box** at the top
2. Search by:
   - Entry title
   - Content/text
   - Mood-related words
3. Results update in real-time

---

## 💡 Mood-Specific Features

### HAPPY Mood
**Prompts:**
- "What made you smile today?"
- "Share your joy and what sparked it."
- "How did this happiness come into your life?"
- "Who shared this moment with you?"

**Best For:**
- Celebrating wins
- Sharing positive experiences
- Recording happy memories

### SAD Mood
**Prompts:**
- "What's weighing on your heart?"
- "It's okay to feel this way. What do you need?"
- "What would help you feel better right now?"
- "Who can you reach out to?"

**Best For:**
- Processing difficult emotions
- Finding support
- Self-reflection and healing

### CONFIDENT Mood
**Prompts:**
- "What's your next big goal?"
- "How can you leverage this confidence?"
- "What achievement are you proud of today?"
- "What challenge will you tackle next?"

**Best For:**
- Goal setting
- Recording achievements
- Planning and motivation

### EMOTIONAL Mood
**Prompts:**
- "What's on your heart right now?"
- "Let your feelings flow onto the page."
- "What does your heart want to express?"
- "What emotions are you processing?"

**Best For:**
- Creative expression
- Deep feelings
- Artistic journaling

### ANGRY Mood
**Prompts:**
- "What's frustrating you?"
- "Take a breath. What's really bothering you?"
- "How can you transform this energy?"
- "What would help you feel better?"

**Best For:**
- Venting frustrations
- Understanding triggers
- Finding constructive solutions

---

## 📈 Tracking Your Mood Over Time

### Weekly Mood Trends
- Dashboard shows bar chart of moods per week
- Identify patterns in your emotional state
- See which moods are most common

### Mood Composition
- Pie chart shows proportion of each mood
- Visual representation helps you understand your emotional balance
- Useful for recognizing mood patterns

### Insights You Can Gain
1. **Peak Mood Times**: When are you happiest?
2. **Mood Triggers**: What causes certain moods?
3. **Mood Duration**: How long does each mood typically last?
4. **Emotional Balance**: Are you in healthy emotional proportion?

---

## 🎨 Theme Customization (Phase 2)

The following features are coming soon:
- [ ] Theme brightness adjustment
- [ ] Animation intensity control
- [ ] Music volume preferences
- [ ] Notification settings
- [ ] Color palette customization

---

## 🔔 Tips & Tricks

### ✨ Best Practices
1. **Record moods regularly** - The more data you have, the better the insights
2. **Add notes to moods** - Context helps you remember what triggered emotions
3. **Write journal entries** - Mood-specific prompts help you process feelings
4. **Review weekly** - Reflect on your mood patterns

### 🎯 Using EMOCloud with ShadowLock
1. Your mood theme applies to entire app interface
2. Encode/decode messages in your current mood theme
3. Journal entries can include encrypted messages
4. Mood context adds personalization to all features

### 💭 Journaling Tips
- **Be honest** - Your journal is private (stored locally)
- **Write freely** - No judgment, no filters
- **Use regularly** - Daily entries build better patterns
- **Revisit entries** - Old entries show personal growth

---

## 🔒 Privacy & Data

### Your Data is Private
- ✅ All mood data stored locally on your device
- ✅ No data sent to servers (Phase 1)
- ✅ No tracking or analytics
- ✅ Your journal is encrypted in your device

### Clearing Your Data
To reset EMOCloud:
1. Open browser Developer Tools (F12)
2. Go to **Application** → **Local Storage**
3. Find keys:
   - `emocloud_mood`
   - `mood_journal_entries`
4. Delete them
5. Refresh the page

---

## 🆘 Troubleshooting

### Mood Not Saving
**Problem:** You set a mood but it resets
**Solution:** 
1. Clear browser cache
2. Check localStorage is enabled
3. Try a different browser

### Journal Entry Disappeared
**Problem:** An entry you wrote is gone
**Solution:**
1. Search for key words in the search box
2. Check if you're viewing the right mood filter
3. Refresh the page and search again
4. Check localStorage limit (usually 5-10MB per domain)

### Theme Not Changing
**Problem:** Mood changes but theme stays same
**Solution:**
1. Refresh the page
2. Clear browser cache
3. Try a different mood
4. Check browser console for errors

### Can't Access Mood Dashboard
**Problem:** `/mood-dashboard` shows 404
**Solution:**
1. Make sure you're logged in
2. Try `/mood-dashboard` in address bar
3. Restart your browser
4. Check if app is properly deployed

---

## 🚀 What's Next?

### Phase 2 (Planned)
- 😊 Facial emotion recognition
- 🎵 Spotify music integration
- 📱 Mobile app version
- 🔔 Mood notifications

### Phase 3 (Planned)
- 📊 Advanced analytics
- 🤖 AI mood predictions
- 🌍 Community mood trends
- 💬 Share moods securely

---

## 📚 More Information

For detailed information, see:
- **Architecture**: `EMOCLOUD_ARCHITECTURE.md`
- **Implementation**: `EMOCLOUD_IMPLEMENTATION.md`
- **API Reference**: See component files in `src/contexts/` and `src/components/`

---

## 💬 Feedback

**Love EMOCloud?** Help us improve:
1. Try all 5 moods
2. Write journal entries
3. Provide feedback on which features you love
4. Suggest improvements for Phase 2

---

**Start Your Emotional Journey Today** 🌟
