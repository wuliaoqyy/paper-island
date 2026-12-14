import { defineConfig } from "vite";

// 本地开发用根路径，部署到 GitHub Pages 时自动带仓库名前缀
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/paper-island/" : "/",
});