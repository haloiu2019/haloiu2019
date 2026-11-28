# ksdnwb — IT 运维个人主页

一个无需构建工具、无需后端服务的单页个人主页，适用于 GitHub Pages。

## 本地预览

直接用浏览器打开 `index.html` 即可。页面没有外部图片或运行时依赖；CSS 字体使用在线 Google Fonts，无法访问时会自动使用本机后备字体。

## 发布到 GitHub Pages

此仓库名为 `haloiu2019`，对应的个人站点地址是：

**https://haloiu2019.github.io/**

1. 将本目录下的全部文件提交并推送到 `haloiu2019/haloiu2019` 仓库的 `main` 分支。
2. 打开仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 将分支设置为 `main`，目录选择 `/(root)`，点击 **Save**。
5. 等待 GitHub Pages 完成发布，然后打开上方站点地址。

页面使用相对路径加载 CSS、JavaScript 和图标，不需要购买域名或配置自定义域名。GitHub Pages 首次发布可能需要几分钟。

## 文件结构

```text
.
├── index.html
├── README.md
├── style.css
├── main.js
└── favicon.svg
```

更新项目、介绍或链接时，直接编辑 `index.html`；调整外观请编辑 `style.css`。
