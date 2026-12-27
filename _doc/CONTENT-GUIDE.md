# 知秋一葉 · 写博手册

本站基于 Jekyll 4 / Hux Blog 主题，所有内容写在 Markdown 里，推送到 GitHub 后由 Actions 自动构建发布。

## 一、新建一篇文章

在 `_posts/` 下新建文件，命名格式：`YYYY-MM-DD-英文短名.md`，例如 `2026-12-27-winter-notes.md`。

```yaml
---
layout: post
title: "文章标题"
subtitle: "可选的副标题"
date: 2026-12-27 12:00:00
author: "知秋一叶"
header-img: "img/home-bg-sky.jpg"
last_modified_at: 2026-12-28 20:00:00
pinned: false
categories:
  - 学习
tags:
  - 学习
  - 代码
---

正文从这里开始。
```

### front matter 字段说明

| 字段 | 作用 |
| --- | --- |
| `title` / `subtitle` | 标题与副标题，显示在文章头、列表和分享卡片 |
| `date` | 发布时间，决定归档顺序 |
| `last_modified_at` 或 `updated` | 可选；填写后文章与列表会显示「更新于」，并写入 sitemap 的 `lastmod` |
| `author` | 可选；不填则显示站点名「知秋一葉」 |
| `header-img` | 文章头图；同时用作首页默认缩略图和社交分享封面，建议填相对路径如 `img/home-bg-sky.jpg` |
| `thumb-img` | 可选；单独指定首页列表缩略图，覆盖 `header-img`，不影响文章头图与分享封面 |
| `pinned: true` | 首页第一页置顶，带「置顶」徽章 |
| `categories` | 分类数组，用于归档页的分类筛选与文章头部分类入口 |
| `tags` | 标签数组，用于归档筛选、精选标签和相关文章推荐 |
| `mathjax: true` | 开启 LaTeX 公式渲染（行内 `$...$`，块级 `$$...$$`） |
| `no-catalog: true` | 关闭侧栏目录与移动端目录 |
| `lang: en` | 英文文章标记，首页摘要会截取更长 |

> 中文正文建议直接用中文标签（如 `代码`、`学习`、`生活`），与友链表单保持一致。

## 二、图片与代码

- 正文里用 `![图片说明](img/in-post/xxx.png)` 插入图片：自动懒加载，点击可放大查看，未包在链接里的图片都能用灯箱；`alt` 文字会作为放大后的图注。
- 图片建议放在 `img/in-post/` 下，文件名用英文短横线。
- 代码块用三反引号加语言名（如 ```python），自动生成行号与右上角「复制」按钮，复制时会自动去掉行号。

## 三、友链与站点信息

在 `_config.yml` 的 `friends` 下追加：

```yaml
friends:
  - name: 朋友博客名
    link: https://example.com
    avatar: https://example.com/img/avatar.webp
    desc: 一句话介绍
```

`avatar` 与 `desc` 可省略。侧栏的「站点信息」会自动统计文章数、标签数、最近更新与建站天数，无需手动维护。

## 四、评论、主题与搜索

- 评论使用 Giscus（基于 GitHub Discussions），配置在 `_config.yml` 的 `giscus_*` 字段；右上角按钮可切换日间/夜间模式，评论区配色会同步跟随。
- 若电脑端评论加载不出来，评论区会提示网络受限并提供「重新加载」按钮；这通常是到 `github.com` / `giscus.app` 的网络问题，换网络即可。
- 搜索支持正文摘要，按 `/` 快速打开，`Esc` 关闭搜索或图片灯箱。
- SEO：`sitemap.xml`、`robots.txt`、JSON-LD 与分享卡片会根据文章自动更新。

## 五、发布

```bash
git add -A
git commit -m "post: 文章标题"
git push
```

推送后等待 GitHub Actions 构建完成即可。若本地无 Ruby/Jekyll，可只做静态检查：YAML 缩进、Liquid 标签配对、`_includes/` 引用是否存在。
