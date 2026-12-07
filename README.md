# 立体书：约束越多，作品越能脱颖而出 (Remotion)

使用 [Remotion](https://www.remotion.dev/) 复刻的 3D 纸艺立体书动效视频 —— **《立体书：约束越多，作品越能脱颖而出》**。

- 动效片段页面：https://motionface.cc/?recording=ad1b3f0a-1770-4743-a28f-9a7ad9c378af
- 分辨率与帧率：`1920 × 1080` · `30 fps` · `1146 frames`（`38.2s`）

## 场景结构

1. **单一提示词的局限（0s – 3.7s）**：3D 纸盒 `OMNI AI VIDEO MODEL` 投入「一句话提示词：海边，女孩，电影感」，摇柄旋转后吐出平庸灰白样片并盖上红色 `✕` 拒绝章。
2. **与 Gemini 多轮对话生成提示词手册（3.7s – 8.8s）**：「我」与「✦ Gemini」立牌交替弹出五枚约束气泡，彩色内页扫入书册并合上深蓝烫金封面《视频生成提示词》。
3. **展开立体书与五维约束叠加（8.8s – 25.8s）**：
   - `世界观·故事`：海滨夜空、明月、海岸小屋、海面倒影、旋转灯塔光束与黄雨衣女孩。
   - `时间跨度`：四联手风琴分镜折页（`1925` / `1965` / `1995` / `2035`）。
   - `时代背景`：蒸汽火车、复古火箭、CRT 台式机、未来风力发电机立体立牌。
   - `画面风格`：四联分镜依次填充「剪影」「网点」「像素」「霓虹」视觉风格与顶标。
   - `节奏·声音`：紫色留声机与动态音轨波形、时间轴红色游标及五枚约束红勾确认。
4. **横向对比（25.8s – 30.5s）**：镜头拉远，左侧 `OMNI`（`• 平均水平 •`）与右侧完整立体书之间弹出醒目的红橙色 `≠`。
5. **在同质化浪潮中脱颖而出（30.5s – 38.2s）**：OMNI 盒喷涌出大量平庸样片淹没合上的提示词手册；五枚带红勾的约束标签依次浮现，立体书在卡片海洋中破浪展开。

## 本地运行与渲染

```bash
# 安装依赖
npm install

# 启动 Remotion Studio 实时预览
npm run dev

# 渲染完整 MP4 视频（输出至 out/popup-book.mp4）
npm run render

# 渲染单帧静帧示例
npx remotion still PopupBook out/preview.png --frame=760
```

## 目录说明

- `src/index.ts` / `src/Root.tsx`：Remotion 入口与 `PopupBook` Composition 注册
- `src/constants.ts`：配色、五维约束元数据、字幕时间轴与字体栈
- `src/PopupBookComposition.tsx`：五幕主时间轴与镜头调度
- `src/components/Tabletop.tsx`：暖色木纹桌面、顶光照明与暗角
- `src/components/OmniBox.tsx`：3D OMNI 盒、摇柄与进出卡片动画
- `src/components/DialogueScene.tsx`：对话立牌、气泡、彩页与合书动画
- `src/components/PopupBookStage.tsx`：3D 折页立体书、海滨夜景、四联手风琴分镜与立牌道具
- `src/components/CardFlood.tsx`：同质化灰白卡片爆发散落动画
- `src/components/SubtitleBar.tsx`：手撕纸质感字幕条
