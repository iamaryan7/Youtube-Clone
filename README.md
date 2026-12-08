<h1 align="center">▶️ YouTube Clone</h1>

<p align="center">
  A responsive YouTube-inspired video browsing demo built using HTML, CSS and Vanilla JavaScript.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" />
</p>

---

## 🚀 About The Project

YouTube Clone is a front-end-only web application inspired by the YouTube interface. Videos are played through YouTube's official embedded player, while everything else (likes, saved videos, history, subscriptions, sign-in) is stored locally in your browser.

No backend, Firebase, database or YouTube Data API key is required.

**GitHub Repository:** https://github.com/iamaryan7/Youtube-Clone

---

## ✨ Features

### 🏠 Browsing
- YouTube-inspired home page with a responsive layout
- Collapsible sidebar with Home, Shorts, Subscriptions, Library, History and Liked videos
- Video cards with thumbnails, duration, channel name and views
- Category chips: All, Music, Technology, Gaming, Education, News, Movies
- Live search by title, channel or category
- Shorts section

### ▶️ Video Player
- Click any video to watch it in a pop-up player (YouTube embedded player)
- Video description and channel details
- **Like**, **Subscribe** and **Save** buttons
- Close with the ✕ button, by clicking outside, or with `Esc`

### ➕ Add Your Own Videos
- Paste a YouTube video or Shorts URL
- Supports `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`, `/embed/` and `/live/` links
- Optional custom title and channel name
- Duplicate videos are not added twice

### 👤 Sign In (Demo)
- Continue as a **Guest** (local demo)
- Optional **Google sign-in** integration point (requires your own OAuth Client ID)
- Sign out

### 💾 Local Data Persistence
- Added videos, liked videos, saved videos, watch history (last 30), subscriptions and user profile are saved using `localStorage`
- Data is restored after a browser refresh

---

## 🛠️ Tech Stack

| Technology            | Purpose                                  |
|-----------------------|------------------------------------------|
| HTML5                 | Page structure                           |
| CSS3                  | Responsive styling                       |
| JavaScript            | App logic and interactions               |
| LocalStorage          | Browser-based data storage               |
| YouTube Embed Player  | Video playback                           |
| Google Identity (GSI) | Optional Google sign-in button           |

---

## 📂 Project Structure

```text
Youtube-Clone/
│
├── youtube_clone_simple/
│   └── youtube_clone/
│       ├── index.html     # Page structure
│       ├── style.css      # Responsive styling
│       ├── app.js         # Demo data and interactions
│       └── README.md
│
└── README.md
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/iamaryan7/Youtube-Clone.git
   ```
2. **Open the project folder**
   ```bash
   cd Youtube-Clone/youtube_clone_simple/youtube_clone
   ```
3. **Open in VS Code**
   ```bash
   code .
   ```
4. **Run the application**

   Right-click `index.html` → **Open with Live Server** (recommended), or open `index.html` directly in a modern browser.

> An internet connection is needed for thumbnails and video playback.

---

## 🔑 Optional: Enable Google Sign-In

Real Google sign-in needs a Google OAuth **Web Client ID** (this is not a Gemini API key):

1. Create or select a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Configure the OAuth consent screen.
3. Create an OAuth Client ID of type **Web application**.
4. Add your local origin (for example `http://localhost:5500`) to **Authorized JavaScript origins**.
5. Copy the Client ID.
6. In `app.js`, replace `YOUR_GOOGLE_OAUTH_CLIENT_ID` with your Client ID.
7. Serve the folder from the authorized origin (Live Server) and reload.

> **Note:** This front-end demo only reads the Google ID token to show the profile. It does not verify the token on a server, so do not use it as production authentication.

---

## ⚠️ Limitations

- This is an independent UI demo, not the real YouTube service.
- Some videos may not play if the owner disabled embedding, or because of age, region or account restrictions.
- Like, Subscribe, Save, Library and History are local features stored only in your browser; they do not affect your real YouTube account.
- Adding a URL does not fetch the official title or channel — you can enter them yourself.
- The included sample video IDs are demo examples and their availability may change.

---

## 🔮 Future Improvements

- YouTube Data API integration for real search and metadata
- Comments section
- Playlists
- Dark / light theme toggle
- Video recommendations
- Backend with real user accounts

---

## ⚠️ Important Disclaimer

This project is created for educational and learning purposes. It is an independent YouTube-inspired frontend project and is not affiliated with or endorsed by YouTube or Google.

---

## 👨‍💻 Developer

**Aryan Kale**

- GitHub: https://github.com/iamaryan7
- Portfolio: https://aryan-portfolio-green.vercel.app/
- Instagram: https://www.instagram.com/official_aryan_45k/

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

<p align="center">Made with ❤️ by Aryan Kale</p>
