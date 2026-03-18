// 炫酷贪吃蛇游戏 - 主逻辑脚本

// 游戏常量
const GRID_SIZE = 20;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const GRID_WIDTH = CANVAS_WIDTH / GRID_SIZE;
const GRID_HEIGHT = CANVAS_HEIGHT / GRID_SIZE;

// 游戏状态
let gameState = {
    snake: [],
    food: { x: 0, y: 0 },
    direction: 'right',
    nextDirection: 'right',
    score: 0,
    highScore: localStorage.getItem('snakeHighScore') || 0,
    level: 1,
    length: 3,
    gameOver: false,
    paused: true,
    gameLoopId: null,
    speed: 10, // 默认速度（值越小越快）
    gamesPlayed: parseInt(localStorage.getItem('snakeGamesPlayed')) || 0,
    totalScore: parseInt(localStorage.getItem('snakeTotalScore')) || 0,
    maxLength: parseInt(localStorage.getItem('snakeMaxLength')) || 3
};

// DOM 元素
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const levelElement = document.getElementById('level');
const lengthElement = document.getElementById('length');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const gameOverlay = document.getElementById('game-overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayText = document.getElementById('overlay-text');
const overlayStartBtn = document.getElementById('overlay-start-btn');
const speedSlider = document.getElementById('speed-slider');
const speedValue = document.getElementById('speed-value');
const gamesPlayedElement = document.getElementById('games-played');
const totalScoreElement = document.getElementById('total-score');
const averageScoreElement = document.getElementById('average-score');
const maxLengthElement = document.getElementById('max-length');
const themeToggle = document.getElementById('theme-toggle');
const soundToggle = document.getElementById('sound-toggle');
const eatSound = document.getElementById('eat-sound');
const gameoverSound = document.getElementById('gameover-sound');
const achievements = document.querySelectorAll('.achievement');

// 初始化游戏
function initGame() {
    // 初始化蛇
    gameState.snake = [
        { x: 5, y: 10 },
        { x: 4, y: 10 },
        { x: 3, y: 10 }
    ];

    // 生成食物
    generateFood();

    // 重置游戏状态
    gameState.direction = 'right';
    gameState.nextDirection = 'right';
    gameState.score = 0;
    gameState.level = 1;
    gameState.length = 3;
    gameState.gameOver = false;
    gameState.paused = true;

    // 更新UI
    updateUI();

    // 显示开始界面
    showOverlay('贪吃蛇游戏', '点击"开始游戏"按钮开始游戏！');
}

// 生成食物
function generateFood() {
    let foodOnSnake;
    let attempts = 0;
    const maxAttempts = 100; // 防止无限循环

    do {
        foodOnSnake = false;
        gameState.food = {
            x: Math.floor(Math.random() * GRID_WIDTH),
            y: Math.floor(Math.random() * GRID_HEIGHT)
        };

        // 检查食物是否在蛇身上
        for (const segment of gameState.snake) {
            if (segment.x === gameState.food.x && segment.y === gameState.food.y) {
                foodOnSnake = true;
                break;
            }
        }

        attempts++;
        if (attempts >= maxAttempts) {
            // 如果尝试次数过多，可能是蛇已经填满大部分区域
            // 在这种情况下，我们尝试找到一个可用的位置
            let found = false;
            for (let y = 0; y < GRID_HEIGHT; y++) {
                for (let x = 0; x < GRID_WIDTH; x++) {
                    let collision = false;
                    for (const segment of gameState.snake) {
                        if (segment.x === x && segment.y === y) {
                            collision = true;
                            break;
                        }
                    }
                    if (!collision) {
                        gameState.food = { x, y };
                        found = true;
                        break;
                    }
                }
                if (found) break;
            }
            // 如果所有位置都被占据，游戏应该结束（蛇已填满整个画布）
            if (!found) {
                gameOver();
                return;
            }
            break;
        }
    } while (foodOnSnake);
}

// 绘制游戏
function drawGame() {
    // 清空画布
    ctx.fillStyle = '#001122';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 绘制网格线
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.1)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= CANVAS_WIDTH; x += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    for (let y = 0; y <= CANVAS_HEIGHT; y += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }

    // 绘制蛇
    gameState.snake.forEach((segment, index) => {
        if (index === 0) {
            // 蛇头
            ctx.fillStyle = '#00ff88';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00ff88';
        } else {
            // 蛇身
            const colorValue = 150 + Math.floor(100 * (index / gameState.snake.length));
            ctx.fillStyle = `rgb(0, ${colorValue}, 100)`;
            ctx.shadowBlur = 5;
            ctx.shadowColor = `rgb(0, ${colorValue}, 100)`;
        }

        ctx.fillRect(
            segment.x * GRID_SIZE + 1,
            segment.y * GRID_SIZE + 1,
            GRID_SIZE - 2,
            GRID_SIZE - 2
        );

        // 圆角效果
        ctx.beginPath();
        ctx.roundRect(
            segment.x * GRID_SIZE + 1,
            segment.y * GRID_SIZE + 1,
            GRID_SIZE - 2,
            GRID_SIZE - 2,
            4
        );
        ctx.fill();
    });

    // 重置阴影
    ctx.shadowBlur = 0;

    // 绘制食物
    ctx.fillStyle = '#ff0088';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff0088';

    ctx.beginPath();
    ctx.arc(
        gameState.food.x * GRID_SIZE + GRID_SIZE / 2,
        gameState.food.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // 食物闪烁效果
    if (Math.floor(Date.now() / 300) % 2 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(
            gameState.food.x * GRID_SIZE + GRID_SIZE / 2 - 3,
            gameState.food.y * GRID_SIZE + GRID_SIZE / 2 - 3,
            3,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    ctx.shadowBlur = 0;
}

// 移动蛇
function moveSnake() {
    // 更新方向
    gameState.direction = gameState.nextDirection;

    // 获取蛇头
    const head = { ...gameState.snake[0] };

    // 根据方向移动蛇头
    switch (gameState.direction) {
        case 'up':
            head.y -= 1;
            break;
        case 'down':
            head.y += 1;
            break;
        case 'left':
            head.x -= 1;
            break;
        case 'right':
            head.x += 1;
            break;
    }

    // 检查墙壁碰撞
    if (
        head.x < 0 ||
        head.x >= GRID_WIDTH ||
        head.y < 0 ||
        head.y >= GRID_HEIGHT
    ) {
        gameOver();
        return;
    }

    // 检查自我碰撞
    for (const segment of gameState.snake) {
        if (segment.x === head.x && segment.y === head.y) {
            gameOver();
            return;
        }
    }

    // 添加新蛇头
    gameState.snake.unshift(head);

    // 检查是否吃到食物
    if (head.x === gameState.food.x && head.y === gameState.food.y) {
        // 播放音效
        if (soundEnabled) {
            eatSound.currentTime = 0;
            eatSound.play().catch(e => console.log("音效播放失败:", e));
        }

        // 增加分数
        gameState.score += 10 * gameState.level;

        // 更新长度
        gameState.length = gameState.snake.length;

        // 检查等级提升
        const newLevel = Math.floor(gameState.score / 100) + 1;
        if (newLevel > gameState.level) {
            gameState.level = newLevel;
            // 等级提升效果
            levelElement.classList.add('pulse');
            setTimeout(() => levelElement.classList.remove('pulse'), 500);
        }

        // 生成新食物
        generateFood();

        // 更新最高分
        if (gameState.score > gameState.highScore) {
            gameState.highScore = gameState.score;
            localStorage.setItem('snakeHighScore', gameState.highScore);
        }

        // 更新最大长度
        if (gameState.length > gameState.maxLength) {
            gameState.maxLength = gameState.length;
            localStorage.setItem('snakeMaxLength', gameState.maxLength);
        }

        // 检查成就
        checkAchievements();
    } else {
        // 如果没有吃到食物，移除蛇尾
        gameState.snake.pop();
    }

    // 更新UI
    updateUI();
}

// 游戏结束
function gameOver() {
    gameState.gameOver = true;
    gameState.paused = true;

    // 播放音效
    if (soundEnabled) {
        gameoverSound.currentTime = 0;
        gameoverSound.play().catch(e => console.log("音效播放失败:", e));
    }

    // 更新游戏统计
    gameState.gamesPlayed++;
    gameState.totalScore += gameState.score;
    localStorage.setItem('snakeGamesPlayed', gameState.gamesPlayed);
    localStorage.setItem('snakeTotalScore', gameState.totalScore);

    // 显示游戏结束界面
    showOverlay('游戏结束!', `得分: ${gameState.score}<br>长度: ${gameState.length}<br>等级: ${gameState.level}`);

    // 更新统计信息
    updateStats();
}

// 更新UI
function updateUI() {
    scoreElement.textContent = gameState.score;
    highScoreElement.textContent = gameState.highScore;
    levelElement.textContent = gameState.level;
    lengthElement.textContent = gameState.length;

    // 更新按钮状态
    if (gameState.paused || gameState.gameOver) {
        startBtn.innerHTML = '<i class="fas fa-play"></i> 开始游戏';
        pauseBtn.disabled = true;
    } else {
        startBtn.innerHTML = '<i class="fas fa-pause"></i> 暂停';
        pauseBtn.disabled = false;
    }
}

// 更新统计信息
function updateStats() {
    gamesPlayedElement.textContent = gameState.gamesPlayed;
    totalScoreElement.textContent = gameState.totalScore;
    maxLengthElement.textContent = gameState.maxLength;

    // 计算平均分
    const averageScore = gameState.gamesPlayed > 0
        ? Math.round(gameState.totalScore / gameState.gamesPlayed)
        : 0;
    averageScoreElement.textContent = averageScore;
}

// 显示/隐藏覆盖层
function showOverlay(title, text) {
    overlayTitle.innerHTML = title;
    overlayText.innerHTML = text;
    gameOverlay.style.display = 'flex';
}

function hideOverlay() {
    gameOverlay.style.display = 'none';
}

// 游戏主循环
function gameLoop() {
    if (!gameState.paused && !gameState.gameOver) {
        moveSnake();
        drawGame();
    }
}

// 开始游戏
function startGame() {
    if (gameState.gameOver) {
        initGame();
    }

    gameState.paused = false;
    gameState.gameOver = false;
    hideOverlay();
    updateUI();

    // 如果游戏循环未运行，则启动
    if (!gameState.gameLoopId) {
        gameState.gameLoopId = setInterval(gameLoop, 1000 / (gameState.speed * 2));
    }
}

// 暂停游戏
function pauseGame() {
    gameState.paused = !gameState.paused;
    updateUI();

    if (gameState.paused) {
        showOverlay('游戏暂停', '点击"开始游戏"按钮继续游戏！');
    } else {
        hideOverlay();
    }
}

// 重置游戏
function resetGame() {
    // 清除游戏循环
    if (gameState.gameLoopId) {
        clearInterval(gameState.gameLoopId);
        gameState.gameLoopId = null;
    }

    initGame();
    drawGame();
}

// 更新游戏速度
function updateSpeed() {
    const speed = parseInt(speedSlider.value);
    gameState.speed = speed;

    // 更新速度显示
    if (speed <= 5) {
        speedValue.textContent = '慢';
    } else if (speed <= 15) {
        speedValue.textContent = '中';
    } else {
        speedValue.textContent = '快';
    }

    // 如果游戏正在运行，更新游戏循环间隔
    if (gameState.gameLoopId) {
        clearInterval(gameState.gameLoopId);
        gameState.gameLoopId = setInterval(gameLoop, 1000 / (gameState.speed * 2));
    }
}

// 检查成就
function checkAchievements() {
    // 首次游戏
    if (gameState.gamesPlayed > 0) {
        unlockAchievement('first-game');
    }

    // 得分100+
    if (gameState.score >= 100) {
        unlockAchievement('score-100');
    }

    // 得分500+
    if (gameState.score >= 500) {
        unlockAchievement('score-500');
    }

    // 长度20+
    if (gameState.length >= 20) {
        unlockAchievement('length-20');
    }
}

// 解锁成就
function unlockAchievement(achievementId) {
    const achievement = document.querySelector(`.achievement[data-id="${achievementId}"]`);
    if (achievement && !achievement.classList.contains('unlocked')) {
        achievement.classList.add('unlocked');
        achievement.classList.add('pulse');

        // 保存到本地存储
        const unlockedAchievements = JSON.parse(localStorage.getItem('snakeAchievements') || '[]');
        if (!unlockedAchievements.includes(achievementId)) {
            unlockedAchievements.push(achievementId);
            localStorage.setItem('snakeAchievements', JSON.stringify(unlockedAchievements));
        }

        // 移除动画类
        setTimeout(() => {
            achievement.classList.remove('pulse');
        }, 1000);
    }
}

// 加载已解锁的成就
function loadAchievements() {
    const unlockedAchievements = JSON.parse(localStorage.getItem('snakeAchievements') || '[]');
    unlockedAchievements.forEach(id => {
        unlockAchievement(id);
    });
}

// 主题切换
let currentTheme = localStorage.getItem('snakeTheme') || 'dark';
function toggleTheme() {
    const root = document.documentElement;
    if (currentTheme === 'dark') {
        root.setAttribute('data-theme', 'light');
        currentTheme = 'light';
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> 切换主题';
    } else {
        root.removeAttribute('data-theme');
        currentTheme = 'dark';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i> 切换主题';
    }
    localStorage.setItem('snakeTheme', currentTheme);
}

// 音效开关
let soundEnabled = localStorage.getItem('snakeSound') !== 'false';
function toggleSound() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        soundToggle.innerHTML = '<i class="fas fa-volume-up"></i> 音效';
    } else {
        soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i> 音效';
    }
    localStorage.setItem('snakeSound', soundEnabled);
}

// 键盘控制
function handleKeyDown(event) {
    switch (event.key) {
        case 'ArrowUp':
            if (gameState.direction !== 'down') gameState.nextDirection = 'up';
            event.preventDefault();
            break;
        case 'ArrowDown':
            if (gameState.direction !== 'up') gameState.nextDirection = 'down';
            event.preventDefault();
            break;
        case 'ArrowLeft':
            if (gameState.direction !== 'right') gameState.nextDirection = 'left';
            event.preventDefault();
            break;
        case 'ArrowRight':
            if (gameState.direction !== 'left') gameState.nextDirection = 'right';
            event.preventDefault();
            break;
        case ' ':
            if (gameState.gameOver) {
                startGame();
            } else {
                pauseGame();
            }
            event.preventDefault();
            break;
        case 'r':
        case 'R':
            resetGame();
            event.preventDefault();
            break;
        case 'Escape':
            if (!gameState.paused && !gameState.gameOver) {
                pauseGame();
            }
            event.preventDefault();
            break;
    }
}

// 事件监听器
function setupEventListeners() {
    // 按钮事件
    startBtn.addEventListener('click', () => {
        if (gameState.gameOver) {
            startGame();
        } else {
            pauseGame();
        }
    });

    pauseBtn.addEventListener('click', pauseGame);
    resetBtn.addEventListener('click', resetGame);
    overlayStartBtn.addEventListener('click', startGame);

    // 速度滑块
    speedSlider.addEventListener('input', updateSpeed);

    // 主题和音效切换
    themeToggle.addEventListener('click', toggleTheme);
    soundToggle.addEventListener('click', toggleSound);

    // 键盘控制
    document.addEventListener('keydown', handleKeyDown);

    // 触摸控制（移动设备）
    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', (event) => {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        event.preventDefault();
    }, { passive: false });

    document.addEventListener('touchend', (event) => {
        if (gameState.paused || gameState.gameOver) return;

        const touchEndX = event.changedTouches[0].clientX;
        const touchEndY = event.changedTouches[0].clientY;

        const dx = touchEndX - touchStartX;
        const dy = touchEndY - touchStartY;

        // 确定滑动方向
        if (Math.abs(dx) > Math.abs(dy)) {
            // 水平滑动
            if (dx > 20 && gameState.direction !== 'left') {
                gameState.nextDirection = 'right';
            } else if (dx < -20 && gameState.direction !== 'right') {
                gameState.nextDirection = 'left';
            }
        } else {
            // 垂直滑动
            if (dy > 20 && gameState.direction !== 'up') {
                gameState.nextDirection = 'down';
            } else if (dy < -20 && gameState.direction !== 'down') {
                gameState.nextDirection = 'up';
            }
        }

        event.preventDefault();
    }, { passive: false });
}

// 初始化
function init() {
    // 设置画布尺寸
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // 设置圆角矩形支持
    if (!ctx.roundRect) {
        ctx.roundRect = function(x, y, width, height, radius) {
            if (width < 2 * radius) radius = width / 2;
            if (height < 2 * radius) radius = height / 2;
            this.beginPath();
            this.moveTo(x + radius, y);
            this.arcTo(x + width, y, x + width, y + height, radius);
            this.arcTo(x + width, y + height, x, y + height, radius);
            this.arcTo(x, y + height, x, y, radius);
            this.arcTo(x, y, x + width, y, radius);
            this.closePath();
            return this;
        };
    }

    // 加载主题
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> 切换主题';
    }

    // 加载音效设置
    if (!soundEnabled) {
        soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i> 音效';
    }

    // 设置事件监听器
    setupEventListeners();

    // 加载成就
    loadAchievements();

    // 初始化游戏
    initGame();
    drawGame();

    // 更新统计信息
    updateStats();

    // 更新速度显示
    updateSpeed();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);