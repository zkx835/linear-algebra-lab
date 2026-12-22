# Linear Algebra Lab · 线代实验室

**[▶ 进入线代实验室 · Open lab ↗](https://zkx835.github.io/linear-algebra-lab/)**

从课程目录开始，或直接进入[自由实验室](https://zkx835.github.io/linear-algebra-lab/#/sandbox)改变矩阵。学习记录保存在当前浏览器。

Explore the Chinese lessons or head to the interactive sandbox. Progress stays in this browser.

Explore matrix transformations and check equivalent answers with exact rational arithmetic.

两个形式不同的答案，什么时候都算对？课程把行变换、几何图像和练习放在一起。学生能在自由实验室修改矩阵，再逐步检查计算过程。

![Linear Algebra Lab · 线代实验室 · local preview](docs/preview.png)

## 本地运行 / Run locally

Node.js 22.12+ · npm · Vite · React · KaTeX · Three.js

```sh
npm ci
npm test
npm run build
npm run dev
```

打开终端显示的本地地址，进入「自由实验室」，改变矩阵元素，再把两列调成线性相关。

Open the printed URL and select 自由实验室 or append `#/sandbox`. Change an entry, then make the two columns dependent.

## How it works

React renders five chapters and interactive labs. The math modules track row operations with fraction.js and compare subspaces for non-unique answers. The store persists progress and mistakes in IndexedDB through Dexie.

## 验证范围 / Verification

生产构建成功，5 个测试文件共 56 项通过，已打开实验室。

The production build and all 56 tests passed. The sandbox was opened in Chrome.

## 已知限制与下一步 / Limits and next steps

课程为中文，清除站点数据会影响记录。部分资源包超过 500 kB，下一步拆分重型可视化并补低性能设备测试。

Lessons are in Chinese and progress is local. Some chunks exceed 500 kB. Next, split larger visualizations and test slower devices.

## 开发与来源 / Development and credits

本项目采用 AI 辅助开发。截图或视频帧来自本地运行，展示数据仅用于演示。

AI coding tools assisted development. The preview comes from a local run with demo content.

Existing [MIT license](LICENSE). Dependency notices are listed in [DEPENDENCIES.md](DEPENDENCIES.md). 教学资料原件未包含在内。 Original teaching files are excluded.
