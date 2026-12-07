export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 1146; // 38.2s

export const COLORS = {
  woodDark: '#261408',
  woodMid: '#4c2c13',
  woodLight: '#734520',
  paperCream: '#f2ead8',
  paperWarm: '#e6dbc2',
  paperShadow: '#cbbca0',
  boxFront: '#b7a994',
  boxTop: '#d1c4af',
  boxSide: '#837562',
  navyBook: '#173654',
  navyDark: '#0f253b',
  goldFoil: '#e3b85b',
  inkDark: '#221c16',
  redStamp: '#c9342b',
  green: '#2f8049',
  yellow: '#d99e26',
  orange: '#d94d2b',
  blue: '#2962ad',
  purple: '#7d3480',
};

export interface ConstraintItem {
  id: string;
  label: string;
  color: string;
  icon: 'globe' | 'hourglass' | 'calendar' | 'brush' | 'music';
}

export const CONSTRAINTS: ConstraintItem[] = [
  { id: 'world', label: '世界观·故事', color: COLORS.green, icon: 'globe' },
  { id: 'time', label: '时间跨度', color: COLORS.yellow, icon: 'hourglass' },
  { id: 'era', label: '时代背景', color: COLORS.orange, icon: 'calendar' },
  { id: 'style', label: '画面风格', color: COLORS.blue, icon: 'brush' },
  { id: 'rhythm', label: '节奏·声音', color: COLORS.purple, icon: 'music' },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 0, end: 90, text: '我通常不会给Omni模型直接写提示词' },
  { start: 112, end: 174, text: '而是反复和 Gemini 对话' },
  { start: 175, end: 262, text: '产生一套视频生成提示词' },
  { start: 265, end: 332, text: '例如我会从不同的角度进行约束' },
  { start: 335, end: 414, text: '例如世界观和故事背景层面' },
  { start: 415, end: 478, text: '这条片子的时间跨度' },
  { start: 480, end: 564, text: '每个镜头都有哪些特殊的时代背景' },
  { start: 565, end: 614, text: '不同的镜头分别应用' },
  { start: 615, end: 664, text: '什么样的画面风格' },
  { start: 665, end: 714, text: '同时剪辑节奏和声音' },
  { start: 715, end: 774, text: '设计也会一同定义' },
  { start: 775, end: 834, text: '跨模态的约束往往能让AI' },
  { start: 835, end: 914, text: '产出不同于平均水平的内容' },
  { start: 915, end: 988, text: '在内容不再稀缺的今天' },
  { start: 990, end: 1064, text: '足够多的约束意味着独特性' },
  { start: 1065, end: 1146, text: '也能让一条视频脱颖而出' },
];

export const FONT_SERIF =
  '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif';
export const FONT_HANDWRITING =
  '"Kaiti SC", "STKaiti", "KaiTi", "FangSong", "Noto Serif SC", cursive, serif';
export const FONT_SANS =
  '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';
