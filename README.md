# 森林小冒险

一个面向 4 岁小孩的纯 HTML/CSS/JavaScript 网页小游戏项目。

第一阶段 6 次已完成，并已扩展到 6 个可玩的小游戏：找规律、分一分、找不同、拼一拼、住哪间、谁不一样。项目提供可直接打开的静态入口、绘本风首页、世界地图、小游戏注册、每个已开放玩法 30 关、Web Audio 合成音效、场景环境声、语音提示、可统一关闭的动画系统、localStorage 存档、关卡花路、星星记录和关卡包校验。后续可以继续扩展“下一步”等更多小游戏。

## 运行

直接用浏览器打开 `index.html` 即可。

也可以在项目目录运行：

```bash
python3 -m http.server 5173
```

然后访问 `http://localhost:5173`。

## 发布到 GitHub Pages

项目是纯静态站点，已经包含 `.github/workflows/pages.yml`。推送到 GitHub 的 `main` 分支后，GitHub Actions 会自动发布到 GitHub Pages。

如果本机安装了 GitHub CLI，可以在项目目录运行：

```bash
gh auth login
gh repo create 4yo-mind-puzzle- --public --source=. --remote=origin --push
```

也可以先在 GitHub 网站新建仓库，然后运行：

```bash
git remote add origin https://github.com/jolie454/4yo-mind-puzzle-.git
git push -u origin main
```

推送后进入仓库的 Actions 页面查看部署结果。成功后会得到一个类似这样的试玩地址：

```text
https://jolie454.github.io/4yo-mind-puzzle-/
```

## 目录

```text
assets/
  audio/          音效素材
  images/         背景、地图、道具图片
  sprites/        角色动作、表情、动画帧
data/
  game-catalog.js 小游戏清单和地图节点配置
  forest-items.js  多玩法共享的森林物品素材和分类标签
  pattern-levels.js 找规律关卡数据契约
  sorting-levels.js 分一分关卡数据契约
  spot-difference-levels.js 找不同关卡数据契约
  puzzle-levels.js 拼一拼关卡数据契约
  homes-levels.js 住哪间关卡数据契约
  odd-one-levels.js 谁不一样关卡数据契约
docs/
  architecture.md 架构说明
src/
  core/           状态、路由、存档、音频、动画、关卡加载
  components/     可复用 UI、角色和关卡花路组件
  mini-games/     小游戏注册表、共享工具和具体玩法
  scenes/         首页、地图、游戏场景
styles/           主题、布局、组件、场景、动画、玩法样式
```

## 增加新小游戏

1. 在 `data/game-catalog.js` 加一条游戏配置。
2. 在 `data/` 下创建对应关卡包。
3. 在 `src/mini-games/` 下创建小游戏模块。
4. 用 `ForestAdventure.MiniGames.register(...)` 注册。
5. 在 `index.html` 中按顺序引入新文件。

每个小游戏模块只需要实现 `mount(ctx, options)`，并在完成关卡时调用 `ctx.progress.completeLevel(...)`。

关卡包可以用 `ForestAdventure.LevelLoader.validateLevelPack(gameId)` 做基础校验，避免答案、选项或视觉素材 id 写错。
