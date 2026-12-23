# 个人博客配置指南

本仓库已基于 Hux Blog 模板做了一次「个人化清理」，把原作者的账号、统计、广告等硬编码移除，改为配置驱动。以下是启动和定制步骤。

## 1. 本地运行

需要 Ruby + Bundler + Jekyll 4：

```sh
bundle install
bundle exec jekyll serve   # 访问 http://localhost:4000
```

若改了 `less/` 或 `js/hux-blog.js`，另开终端运行 `npx grunt`（需先 `npm install`），把 LESS/JS 编译到 `css/` 和 `js/` 的 `.min` 文件。

## 2. 必改配置（_config.yml）

- `title` / `SEOTitle` / `description` / `keyword`：站点名称与 SEO 文本
- `url`：你的站点地址，GitHub Pages 用户名为 `https://<用户名>.github.io`
- `baseurl`：若部署在子路径（如 `https://<用户名>.github.io/blog`）填 `/blog`，根路径留空
- `sidebar-avatar`：换成你自己的头像路径或图片 URL

## 3. 按需开启的功能（默认关闭，取消注释即可）

- 社交账号：`weibo_username`、`github_username`、`twitter_username` 等
- 评论：`disqus_username`（填 Disqus shortname）
- 统计：`ga4_measurement_id`（Google Analytics 4 衡量 ID）
- 广告：`adsense_client` + `adsense_slot`
- 友情链接：`friends` 列表
- RSS：`RSS: true`

## 4. 页面内容

- 「关于」页：`_includes/about/zh.md` 与 `en.md`
- 首页简介：`index.html` 顶部的 `description`
- 示例文章：`_posts/` 下为原作者文章，请删除后写自己的（可用 `bundle exec rake post title="标题"` 生成骨架）

## 5. 图片

头图放在 `img/` 下，文章 front matter 用 `header-img: img/xxx.jpg` 引用。可复用现有图片，也可替换。PWA 图标在 `pwa/icons/`。

## 6. 部署到 GitHub Pages

1. 把仓库改名为 `<你的用户名>.github.io`
2. 确认 `_config.yml` 的 `url` 与仓库地址一致
3. `git add -A && git commit -m "init" && git push`
4. 在仓库 Settings → Pages 选择 main/master 分支，等待构建完成

## 7. 已做的清理（供参考）

- 移除原作者 Google 站点验证、旧版 UA 统计、AdSense 硬编码账号、网易云跟帖、GitHub star 按钮、hux.pro 跳转链接
- 新增 `_includes/disqus.html` 与 `_includes/async.html`，消除评论代码与 async 函数的三处重复
- GA 改为 GA4 配置驱动；广告改为配置驱动
- `sw.js` 缓存白名单与预缓存清单改为本站优先，移除原作者专属资源
- 修正 `js/sw-registration.js` 中 `event` 变量未定义的 bug
- 个人介绍替换为占位文本

## 尚需注意

- `README.md`、`_doc/Manual.md`、`_doc/README.zh.md` 为上游文档，含原作者链接，属正常引用，可保留或自行改写。
- 示例文章 `_posts/` 未删除（数据量大且不可逆），建议你确认后自行清理。
- `theme-color`、`favicon` 等品牌细节可在 `head.html` 与 `pwa/manifest.json` 中进一步统一。
