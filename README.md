# 纸影怪盗团 · 3D 立体书

用 Three.js 做的一本可以翻的立体书，七章分别是《女神异闻录5》里的一座殿堂。整站走红黑白剪贴配色，斜切涂鸦式界面，视图固定 25° 斜切角。

**在线体验**：https://wuliaoqyy.github.io/paper-island/ — 也可以直接带章节 hash 直达，如 `#velvet`、`#casino`。

![天鹅绒房间](preview/01-velvet.jpg)

## 预览

| 虚荣古城 | 愤怒金字塔 | 嫉妒赌场 |
| --- | --- | --- |
| ![虚荣古城](preview/02-castle.jpg) | ![愤怒金字塔](preview/04-pyramid.jpg) | ![嫉妒赌场](preview/06-casino.jpg) |

其余预览图都在 `preview/`：`01-velvet.jpg` ~ `07-ship.jpg` 七章 + `08-mobile.jpg` 手机竖屏。

## 七章

| 章节 | 英文标题 | 机关 | 直达 |
| --- | --- | --- | --- |
| 天鹅绒房间 | THE VELVET ROOM | 点铁门，门扇外弹露出人格面具的翅膀 | `#velvet` |
| 虚荣古城 | CASTLE OF LUST | 点王冠，王冠坠落，城门冲出纸片士兵 | `#castle` |
| 虚荣美术馆 | MUSEUM OF VANITY | 点画框，画作翻转露出金冠，马头雕像转头 | `#museum` |
| 愤怒金字塔 | PYRAMID OF WRATH | 点塔顶，塔顶抬起露出蓝色核心 | `#pyramid` |
| 暴食宇宙基地 | SPACE STATION OF GLUTTONY | 点火箭，点火升空，行星加速 | `#space` |
| 嫉妒赌场 | CASINO OF ENVY | 拉老虎机，滚轮停在 777，筹码塔崩塌 | `#casino` |
| 傲慢客轮 | CRUISE SHIP OF PRIDE | 点船头狮头，船身倾斜，旗帜升起，闪电 | `#ship` |

## 怎么跑

需要 Node 20 以上。

```bash
npm install
npm run dev      # 默认 http://localhost:5173
npm run build    # 产出 dist/
```

推 `main` 后 GitHub Actions 自动执行 `npm install → npm run build → 部署 GitHub Pages`（见 `.github/workflows/deploy.yml`）。

## 操作

- 拖拽书页翻页，也可以用 ← → 方向键。
- 点击场景里的机关会触发动画，并有一声底鼓加吉他扫弦的音效。
- 顶部四个开关：复位视角、关/开声音、减少动效、殿堂地图。

## 代码结构

- `index.html`：界面与样式，全部写在这一份文件里。
- `src/main.js`：场景、相机、书本几何、翻页卷曲、输入、状态与音效。
- `src/diorama.js`：七座殿堂的低多边形搭建、纸偶角色、机关动画。
- `src/textures.js`：用 Canvas 画的书页版面与纸偶贴图。
- `public/favicon.svg`：站点图标（红底纸面具）。
- `preview/`：七章 + 手机端预览截图。

## 技术要点

- 书本是两块平面加一层纸页网格，翻页时按进度做「绕书脊刚性旋转 + 圆弧卷曲」的混合变形。
- 所有材质都是低多边形折纸质感，颜色限定在红 `#D40000`、黑、白，少量金属金点缀。
- 音效用 WebAudio 现场合成，没有外部音频文件。
- 打开「减少动效」后翻页改成 0.24 秒淡入淡出，并跳过卷曲计算。

## 许可

代码采用 [MIT](LICENSE)。「女神异闻录 5」相关角色与设定版权归 ATLUS / SEGA，本项目为非商业同人练习，不包含任何游戏原始素材——所有图像与音频均由代码在浏览器中即时生成。
