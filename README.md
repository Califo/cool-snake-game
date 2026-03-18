# 🐍 Cool Snake Game

A modern, cool web-based Snake game with neon UI effects, achievements system, and responsive design.

![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)
![GitHub last commit](https://img.shields.io/github/last-commit/Califo/cool-snake-game)
![GitHub stars](https://img.shields.io/github/stars/Califo/cool-snake-game?style=social)

## ✨ Features

### 🎮 Core Gameplay
- **Classic Snake mechanics** with smooth controls
- **Food collection** to grow the snake and increase score
- **Collision detection** with walls and self
- **Score system** (10 points × current level per food)
- **Level system** (level up every 100 points)

### 🎨 Visual Effects
- **Neon light UI** with glowing elements
- **Snake gradient colors** (head to tail gradient)
- **Pulsing and shaking animations**
- **Food blinking effect**
- **Dark/Light theme toggle**
- **Responsive design** for mobile and desktop

### 📊 Game Features
- **Real-time stats display** (score, high score, level, length)
- **Game statistics** (games played, total score, average score, max length)
- **Achievements system** with 4 unlockable achievements
- **Speed control slider** (1-20 levels)
- **Sound effects** toggle

### 🎛️ Controls
- **Keyboard**: Arrow keys or WASD for movement
- **Touch**: Swipe gestures on mobile devices
- **Shortcuts**:
  - Space: Start/Pause
  - R: Restart game
  - ESC: Return to menu

## 🚀 Quick Start

### Option 1: Play Online
[Play on GitHub Pages](#) *(coming soon)*

### Option 2: Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/Califo/cool-snake-game.git
   cd cool-snake-game
   ```

2. Open `index.html` in your browser:
   - Double-click the file
   - Or use a local server:
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`

## 🎮 How to Play

1. **Start the game**: Click "开始游戏" (Start Game) or press Space
2. **Control the snake**: Use arrow keys or WASD
3. **Eat food**: Collect the pink glowing food to grow and score points
4. **Avoid collisions**: Don't hit walls or your own tail
5. **Level up**: Every 100 points increases your level and speed
6. **Unlock achievements**: Reach specific milestones to unlock achievements

## 📱 Mobile Support

The game is fully responsive and includes touch controls:
- **Swipe** in any direction to control the snake
- **Touch buttons** for game controls
- **Adaptive layout** for different screen sizes

## 🔧 Technical Details

### Built With
- **HTML5 Canvas** for game rendering
- **Pure JavaScript** for game logic
- **CSS3** animations and gradients
- **Local Storage API** for data persistence
- **Font Awesome** icons
- **NES.css** for retro-style UI components

### Project Structure
```
cool-snake-game/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Game logic and controls
├── README.md           # This file
└── .gitignore          # Git ignore configuration
```

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Mobile Safari/Chrome

## 🏆 Achievements

Unlock these achievements by playing:
1. **首次游戏** (First Game) - Play your first game
2. **得分100+** (Score 100+) - Reach 100 points
3. **得分500+** (Score 500+) - Reach 500 points
4. **长度20+** (Length 20+) - Grow snake to 20 segments

## 🎨 Customization

### Themes
Toggle between **dark mode** (default) and **light mode** using the theme switch in the footer.

### Speed Control
Adjust game speed from 1 (slow) to 20 (fast) using the speed slider.

### Sound Effects
Enable/disable sound effects using the sound toggle.

## 🔍 Code Highlights

### Key Features Implemented
- **Game loop** with requestAnimationFrame for smooth animation
- **Collision detection** algorithms
- **Local storage** for saving high scores and achievements
- **Touch gesture recognition** for mobile controls
- **Responsive canvas rendering**
- **Polyfill** for `ctx.roundRect` compatibility

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Ideas for Improvement
- Add more achievements
- Implement special food types
- Add particle effects
- Create leaderboard system
- Add more sound effects
- Implement power-ups

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Font Awesome** for icons
- **Google Fonts** for Orbitron and Press Start 2P fonts
- **NES.css** for CSS framework
- **Mixkit** for sound effects
- All contributors and testers

## 📧 Contact

Project Link: [https://github.com/Califo/cool-snake-game](https://github.com/Califo/cool-snake-game)

---

⭐ **If you like this project, please give it a star on GitHub!** ⭐