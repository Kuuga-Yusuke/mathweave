# 参与数境 · Contributing to MathWeave

[反馈数学问题、操作故障或教学建议](https://github.com/Kuuga-Yusuke/mathweave/issues/new/choose)。欢迎中文或英文。请遵守[社区约定](CODE_OF_CONDUCT.md)。请友好讨论，说明推理和依据，尊重不同的解题方法。公开截图请先遮住人名、学校、学号和账号。请勿上传整份试卷、未获授权的材料或带学生个人信息的作品文件。安全问题请[私下提交](SECURITY.md)。

[Open an issue](https://github.com/Kuuga-Yusuke/mathweave/issues/new/choose) in English or Chinese. Follow our [code of conduct](CODE_OF_CONDUCT.md). Explain the reasoning and respect different ways to solve a problem. Remove identifying details from public screenshots. Please avoid uploading full papers, material you lack permission to share, or projects containing student information. [Report security concerns privately](SECURITY.md).

## 反馈一道题 · Reporting a problem

写明年份、卷别、题号、小问或推导步骤、使用的参数和预期结果。附上公开来源链接或一段推导，便于老师和同学复核。操作问题可补充浏览器、屏幕大小和复现步骤。

Include the year, paper, question, part or step, relevant parameter values and expected result. A public source link or short derivation helps others check the maths. For interface problems, include the browser, screen size and steps to reproduce.

## 本地开发 · Local development

直接打开 `dist/index.html` 可以运行和调试源码。构建两份单文件网页只需 Node.js。浏览器测试推荐 Node.js 24（最低 22）、Chrome 和支持中文的系统字体。

Open `dist/index.html` to run the source. Node.js alone can build both standalone pages. For browser tests use Node.js 24 (minimum 22), Chrome and fonts with Chinese glyphs.

```sh
npm ci --ignore-scripts
npm run build
npm test
```

| 单组检查 / Command | 范围 / Scope |
| --- | --- |
| `npm run test:build` | 单文件、字体、许可、试绘卡和离线跳转 / Bundles, fonts, licences, cards and offline links |
| `npm run test:math` | 数值、表达式、特殊点和曲面 / Numerical methods, expressions, special points and surfaces |
| `npm run test:interaction` | 鼠标、触屏、键盘、不同宽度和状态恢复 / Mouse, touch, keyboard, small screens and state |
| `npm run test:lessons` | 双语图解、选项与分问提示、逐步播放 / Bilingual diagrams, hints and step playback |

- `npm run cards` 会重新从画布生成 `new-cards.json`。仅当示例、卡片或相关绘图变化时更新它。离线发布使用 `python scripts/package.py`，需要 Python 3.10 或更高版本。构建产物和浏览器测试截图无需提交。
- 合并请求请注明教学目的、验证方法和素材来源。界面文字同步更新中英文。保留离线运行能力，为修复添加能复现问题的测试。仅提交你有权在项目许可下共享的内容。
- `npm run cards` regenerates `new-cards.json` from the live canvas. Refresh it when cards or their graphs change. Use `python scripts/package.py` with Python 3.10+ to package an offline release. Leave generated HTML, archives and test screenshots out of commits.
- In a pull request, describe the teaching goal, how you verified it and the source of any assets. Update both languages, keep the lab usable offline and add a regression test for fixes. Submit only work you may share under the project licence.
