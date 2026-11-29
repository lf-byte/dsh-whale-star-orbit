<div align="center">

# 🐋✨ 鲸海星轨 · DeepSeek Harness 主题皮肤

**DeepSeek Whale Girl Star-Orbit Theme**

为 **DeepSeek Harness (DSH)** 桌面端打造的深空星轨玻璃态主题插件，将静谧深海、星盘月相与鲸鱼娘双视觉融入日常对话工作流。

![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Theme%20Plugin-3b6cff?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-7b8cff?style=flat-square)
![Toggle](https://img.shields.io/badge/Titlebar-One--Click%20Switch-d8be85?style=flat-square)

</div>

---

## 📸 实机效果预览

> 以下均为客户端实机运行截图（已对侧边栏会话列表、工作区路径与账号昵称做脱敏处理）。

![鲸海星轨主界面实测](docs/preview-main.png)

| 四象限星轨舞台特写 | 深空玻璃态菜单适配 |
| :---: | :---: |
| ![四象限舞台与人物双视觉](docs/preview-stage.png) | ![深空玻璃态弹窗菜单](docs/preview-menu.png) |

---

## ✨ 核心设计亮点

- **1:1 容器比例自适应舞台**
  基于容器单位（`cqw` / `cqh`）按窗口比例精准排布四象限星轨装饰，缩放窗口或收起侧边栏时依旧保持均衡构图：
  - **右上角**：三层精细蝴蝶结吊坠与菱形星辉垂链
  - **左上角**：蓝金渐变星轨飘带与鲸座星图连线
  - **左中侧**：星轨沙漏与虚线运行环
  - **左下角**：星夜小黑猫与暖金微光提灯
  - **底部中央**：双环天文星盘、七相月相刻度与环状行星背景
  - **右下角**：鲸鱼娘主视觉、双层星盘光环与休眠小鲸鱼吉祥物

- **24 FPS 离屏缓存动态星海**
  使用离屏 Canvas 缓存配合轻量帧率调度，渲染深空星粒闪烁与柔和散景光斑，在保持视觉通透感的同时兼顾低 CPU / GPU 占用。

- **全局暗色星轨玻璃态统一**
  - **侧边栏与徽章**：统一 `HARNESS`、`预览版`、`新会话` 按钮配色，修复侧边栏收起后的展开按钮交互与视觉状态。
  - **弹窗与提示条**：全面覆写暗色菜单 Token，使 `更多` 弹出菜单、模式预设下拉框及 Radix Tooltip 提示气泡融入深空玻璃态，告别突兀白底。
  - **输入区与滚动条**：定制输入区聚焦光晕与低存在感星轨滚动条，长时间对话更耐看。

- **顶部标题栏一键开关**
  窗口右上角内置 **`✦ 鲸海星轨`** 快捷按钮，支持随时在主题皮肤与默认界面间无缝切换，无需重启客户端。

---

## 📦 安装与热重载

1. 将本仓库放入 DeepSeek Harness 的本地插件 / 主题目录（例如 `<DSH_THEMES_DIR>/dsh-whale-star-orbit`）。
2. 通过 `cordis.patch.yml` 挂载包 `@local/dsh-client-ui-skin-whale-orbit`（入口为 `lib/index.js`，客户端脚本为 `lib/client.js`）。
3. 启动 DeepSeek Harness 即可自动加载；若客户端已处于打开状态，聚焦窗口后按下 `Ctrl + R` 即可热重载。

---

## 📁 目录结构

```text
dsh-whale-star-orbit/
├── assets/
│   └── runtime/
│       ├── hero.webp          # 右下角鲸鱼娘主视觉资源
│       └── sleep_whale.webp   # 休眠小鲸鱼吉祥物资源
├── docs/
│   ├── preview-main.png       # 客户端主界面实测图（已脱敏）
│   ├── preview-stage.png      # 四象限星轨舞台特写（已脱敏）
│   └── preview-menu.png       # 深空玻璃态菜单实测图（已脱敏）
├── lib/
│   ├── client.js              # 客户端 CSS Token、SVG 装饰、星空画布与一键开关
│   └── index.js               # DSH 插件入口
├── cordis.patch.yml           # Cordis 插件补丁声明
├── package.json               # 包清单（@local/dsh-client-ui-skin-whale-orbit）
└── README.md
```

---

## 📄 开源协议

本项目基于 [MIT License](https://opensource.org/licenses/MIT) 开源。
