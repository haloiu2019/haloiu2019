# ksdnwb — IT 运维个人主页

一个无需构建工具、无需后端服务的单页个人主页，适用于 GitHub Pages。

## 本地预览

直接用浏览器打开 `index.html` 即可。页面没有外部资源或运行时依赖，使用系统字体显示。

## 发布到 GitHub Pages

此仓库名为 `haloiu2019`，对应的个人站点地址是：

**https://haloiu2019.github.io/haloiu2019/**

1. 将本项目文件放在 `haloiu2019/haloiu2019` 仓库根目录的 `main` 分支。
2. 打开仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 将分支设置为 `main`，目录选择 `/(root)`，点击 **Save**。
5. 等待 GitHub Pages 完成发布，然后打开上方站点地址。

页面使用相对路径加载 CSS、JavaScript 和图标，不需要购买域名或配置自定义域名。GitHub Pages 首次发布可能需要几分钟。

## 在线 Linux 命令练习

主页中的命令练习区域通过相对路径嵌入 `haloiu2019/linux-command-typing` 仓库的 GitHub Pages。该练习仓库也需要在 **Settings → Pages** 中从 `main` 分支根目录发布。练习只检查输入内容，不会执行命令；课程进度保存在访问者当前浏览器中。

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
