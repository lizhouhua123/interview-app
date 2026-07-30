# 面试通 - 500强面试题库

基于《世界500强企业面试全真题》的离线面试备考 PWA 应用。题库内置、完全离线可用、可安装到手机主屏幕，数据仅存本地（IndexedDB），无需注册、无需服务器。

线上访问：<https://lizhouhua123.github.io/interview-app/>

## 功能特性

- **每日推荐**：每天推送固定数量题目（默认 10 题，可在设置中调整为 5/10/15），优先推送未掌握的题目
- **题库浏览**：按章节 / 小节浏览全部题目，支持掌握度标记（已掌握 / 待复习 / 未掌握）
- **参考答案**：题目卡片支持内嵌展开参考答案与试题点评
- **复盘中心**：重点收藏夹、面试技巧学习、真实面试复盘记录
- **错题本**：自动汇总标记为"未掌握"的题目，便于针对性复习
- **章节进度**：可视化每章学习进度（已掌握 / 总题数）
- **完全离线**：首次加载后 Service Worker 缓存全部资源，断网也能正常使用
- **可安装 PWA**：手机浏览器"添加到主屏幕"后如同原生 App，全屏运行、桌面图标

## 技术栈

- **框架**：React 18 + TypeScript
- **构建**：Vite
- **样式**：TailwindCSS
- **路由**：React Router（HashRouter）
- **本地存储**：IndexedDB（通过 idb 库）
- **PWA**：vite-plugin-pwa
- **部署**：GitHub Pages

## 项目结构

```
interview-app/
├── book.md                    # 原书 Markdown 源文本
├── scripts/
│   └── parse-book.mjs         # 书本解析脚本（生成 src/data/book.json）
├── src/
│   ├── components/            # 通用组件（题目卡片、底部导航、图标等）
│   ├── pages/                 # 页面（每日推荐、题库、复盘、我的等）
│   ├── data/
│   │   └── book.json          # 解析后的结构化题库数据
│   ├── App.tsx                # 路由与布局
│   ├── db.ts                  # IndexedDB 操作封装
│   ├── store.tsx              # 全局状态管理（Context + 状态派生）
│   ├── types.ts               # 类型定义
│   ├── main.tsx               # 应用入口
│   └── index.css              # 全局样式
├── vite.config.ts             # Vite + PWA 配置
└── package.json
```

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建产物
npm run preview
```

## 重新解析题库

原书内容更新后，重新生成 `book.json`：

```bash
node scripts/parse-book.mjs
```

解析脚本会输出各章题数、答案覆盖率、节末答案拆分失败列表等统计信息，便于核对。

## 部署到 GitHub Pages

项目已配置 `gh-pages` 工具，一键部署：

```bash
npm run deploy
```

该命令会先执行 `npm run build`，再把 `dist/` 目录推送到 `gh-pages` 分支。GitHub Pages 会自动从 `gh-pages` 分支发布。

> 部署前请确保 `vite.config.ts` 中的 `base` 与 `package.json` 中的 `homepage` 与你的仓库名一致。

## 题库数据说明

- **来源**：《世界500强企业面试全真题》
- **结构**：6 章（基本素质 / 智商测试 / 工作能力 / 分类面试 / 职位面试 / 名企面试解析）
- **题目字段**：`id` / `chapterId` / `section` / `text`（题干）/ `answer`（参考答案）/ `comment`（试题点评）
- **答案组织**：原书第 1 章为"题 + 答案"一一对应，第 2 章为"节末统一参考答案"，解析脚本会按编号自动拆分给各题

## 数据隐私

- 所有用户数据（掌握度标记、收藏、练习记录、面试复盘）仅存储在浏览器本地的 IndexedDB
- 不上传任何数据到服务器
- 清除浏览器数据会清空所有学习记录

## License

仅供个人学习使用。
