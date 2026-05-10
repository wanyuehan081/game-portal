export const games = [
  {
    id: '2048',
    name: '2048',
    description: '滑动合并数字，挑战高分！简单上手，策略无限。',
    thumbnail: 'https://picsum.photos/seed/2048/400/300',
    difficulty: 'easy',
    category: 'puzzle',
    controls: '使用方向键或滑动来移动方块',
    url: '/games/2048/index.html'
  },
  {
    id: 'flappy-bird',
    name: '飞翔的小鸟',
    description: '穿越管道，保持飞翔！考验反应力的小游戏。',
    thumbnail: 'https://picsum.photos/seed/flappy/400/300',
    difficulty: 'medium',
    category: 'arcade',
    controls: '点击屏幕或按下空格键让小鸟起飞',
    url: '/games/flappy-bird/index.html'
  },
  {
    id: 'snake',
    name: '贪吃蛇',
    description: '吃食物，长身体！别撞到自己或墙壁哦。',
    thumbnail: 'https://picsum.photos/seed/snake/400/300',
    difficulty: 'easy',
    category: 'arcade',
    controls: '使用方向键控制蛇的移动方向',
    url: '/games/snake/index.html'
  },
  {
    id: 'sudoku',
    name: '数独',
    description: '填满 1-9 数字，每行每列都要独特。动动脑筋吧！',
    thumbnail: 'https://picsum.photos/seed/sudoku/400/300',
    difficulty: 'hard',
    category: 'puzzle',
    controls: '点击格子，然后选择数字填入',
    url: '/games/sudoku/index.html'
  },
  {
    id: 'memory',
    name: '记忆翻牌',
    description: '翻开卡牌，找配对！记住牌面，挑战记忆极限。',
    thumbnail: 'https://picsum.photos/seed/memory/400/300',
    difficulty: 'medium',
    category: 'puzzle',
    controls: '点击卡牌翻开，找到相同的配对',
    url: '/games/memory/index.html'
  }
]

export const difficultyLabels = {
  easy: '简单',
  medium: '中等',
  hard: '困难'
}

export const categoryLabels = {
  puzzle: '益智',
  arcade: '街机'
}