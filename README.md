# MHSdulcet Blog

基于 Chirpy 7.6.0 的中文个人博客，包含沉浸式首页、足迹地图、独立 Spring 风格、文章搜索、分类、标签、归档、深色模式和 PWA。

## 本地运行

```powershell
cd "D:\11\文档\ChatGPT\blog"
$env:Path = "D:\Ruby34-x64\bin;$env:Path"
bundle.bat exec jekyll serve --host 127.0.0.1 --port 4000
```

浏览器打开 `http://127.0.0.1:4000`。

## 修改内容

- `_config.yml`：站点名称、作者、GitHub、语言和分页。
- `_data/lumen.yml`：首页姓名、介绍、足迹和关于信息。
- `_layouts/home.html`：首页结构与文章列表。
- `_posts/`：文章正文，文件名格式为 `YYYY-MM-DD-slug.md`。
- `_tabs/`：分类、标签、归档和关于页。
- `_data/footprint.yml`：足迹地点、日期、坐标和地点文字。
- `_layouts/footprint.html`：可缩放的世界足迹地图。
- `spring/index.html`：独立的 `/spring/` 春季版首页。
- `spring/posts/`：春季版文章入口。
- `assets/css/lumen.css`：首页与导航视觉样式。
- `assets/img/ocean-dusk.jpg`：首屏照片。

## 新增或编辑文章

1. 在 `_posts/` 新建 Markdown 文件，文件名使用 `YYYY-MM-DD-slug.md`。
2. 文件开头必须保留两行 `---` 包围的 front matter：

```yaml
---
title: "文章标题"
date: 2026-12-09 18:30:00 +0800
categories: [随笔]
tags: [生活, 回忆]
description: "显示在首页和搜索结果中的摘要。"
---
```

3. 在第二个 `---` 下方直接写 Markdown 正文。
4. 如果想在 Spring 版中阅读，在 `spring/posts/` 增加同名入口：

```yaml
---
layout: spring/post
permalink: /spring/posts/your-slug/
spring_post: /posts/your-slug/
spring_scene: meadow
sitemap: false
---
```

5. 本地预览使用 `bundle.bat exec jekyll serve`。发布前重新构建：

```powershell
$env:JEKYLL_ENV = "production"
bundle.bat exec jekyll build
```

## 前端资源

主题 JavaScript 已生成在 `assets/js/dist`，Bootstrap 精简样式已生成在 `_sass/vendors`。普通文章更新不需要重新运行 npm 构建。
