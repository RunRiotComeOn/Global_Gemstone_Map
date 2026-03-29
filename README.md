<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Global Gemstone Map

这是一个基于 Vite + React 的静态前端项目，可以本地运行，也可以用 GitHub Actions 自动部署到 GitHub Pages。

## 本地运行

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## GitHub Actions 自动部署

仓库已经包含 GitHub Actions 工作流文件：
`/.github/workflows/deploy.yml`

它会在以下情况自动执行：

1. 代码推送到 `main` 分支
2. 你在 GitHub Actions 页面手动点击运行

### 首次启用方法

1. 把项目推送到 GitHub 仓库
2. 打开 GitHub 仓库页面
3. 进入 `Settings` -> `Pages`
4. 在 `Build and deployment` 里把 `Source` 设为 `GitHub Actions`
5. 再次 push 一次到 `main`，或者去 `Actions` 页面手动运行 `Deploy to GitHub Pages`

### 部署完成后

GitHub 会给你一个 Pages 地址，通常是：

`https://你的用户名.github.io/你的仓库名/`
