# 🐍 Snake Game

![Snake Game Demo](demo.gif)

A classic Snake game built with **HTML5 Canvas**, **vanilla JavaScript**, and **responsive CSS**. Perfect for browser play with smooth 60fps gameplay, score tracking, and mobile-friendly controls.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Play%20Now-brightgreen)](https://chit-17.github.io/Snake-gamethe/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## ✨ Features

- **Classic Snake Mechanics**: Arrow keys (or WASD) control snake movement
- **Score System**: Real-time scoring with high score persistence (localStorage)
- **Collision Detection**: Wall collision, self-collision, food collection
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animation**: 60fps game loop with requestAnimationFrame
- **Game Over Screen**: Final score display with restart option
- **Progressive Difficulty**: Snake speed increases every 5 points

## 🎮 How to Play

1. **Use Arrow Keys** (↑↓←→) or **WASD** to control the snake
2. **Eat red food** to grow and increase score
3. **Avoid walls** and **your own tail**
4. **Beat your high score**!

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Chit-17/Snake-gamethe.git
cd Snake-gamethe

# Open in browser (no build required!)
# VS Code: Right-click index.html → "Open with Live Server"
# Or drag index.html to any browser

📁 Project Structure
text
Snake-gamethe/
├── index.html          # Main game file
├── style.css           # Responsive styling
├── game.js             # Core game logic
├── demo.gif            # Demo animation (optional)
└── README.md           # You're reading it!
🎯 Game Controls
Action	Desktop	Mobile
Move Up	↑ Arrow / W	Swipe Up
Move Down	↓ Arrow / S	Swipe Down
Move Left	← Arrow / A	Swipe Left
Move Right	→ Arrow / D	Swipe Right
Restart	R key / Refresh	Refresh page
🔧 Customization Options
Easily modify these constants in game.js:

javascript
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const SNAKE_SPEED = 150; // milliseconds per move
const GRID_SIZE = 20;
📊 Performance
60fps smooth gameplay using requestAnimationFrame

< 1MB total size (lightning fast loading)

Mobile optimized touch controls ready

No external dependencies - pure vanilla JS

🏆 High Score System
Persistent storage via localStorage

Cross-session tracking - your best score stays forever

Visual feedback with score overlay

📱 Mobile Support
✅ Touch-friendly swipe controls
✅ Responsive canvas scales to screen size
✅ Viewport meta tag for proper scaling
✅ CSS media queries for all devices

🚀 Deployment
GitHub Pages (Recommended):

bash
git add .
git commit -m "Add Snake Game"
git push origin main
Enable Pages in Settings → Pages → Deploy from main branch

Netlify/Vercel: Drag & drop index.html

Any static host - no server needed!

🤝 Contributing
Fork the repository

Create feature branch (git checkout -b feature/amazing-new-feature)

Commit changes (git commit -m 'Add amazing new feature')

Push to branch (git push origin feature/amazing-new-feature)

Open Pull Request

Feature Ideas:

 Power-ups (speed boost, shrink)

 Multiple levels

 Sound effects

 Themes (night mode, rainbow)

 Leaderboard (Firebase)

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Built for MCA Portfolio showcasing web development skills

Inspired by classic Nokia Snake gameplay

Uses modern HTML5 Canvas API for buttery smooth performance

⭐ Star this repo if you found it helpful!
🐍 Made with ❤️ for game development enthusiasts

text

## Quick Setup Steps

1. **Create `README.md`** in your repo root
2. **Copy-paste** the complete markdown above
3. **Add demo GIF** (record gameplay → save as `demo.gif`)
4. **Deploy to GitHub Pages** for live demo link
5. **Update shields** with your actual live URL

This README showcases your **full-stack skills**, **game dev passion**, and **attention to detail** - perfect for MCA interviews and portfolio![1][2]
