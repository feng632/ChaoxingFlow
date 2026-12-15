<div align="center">

# ChaoxingFlow

**超星顺序连播 · Chaoxing video playback**

![Version](https://img.shields.io/badge/version-2.4.0-1463CE)
![Browser](https://img.shields.io/badge/Edge%20%7C%20Chrome-MV3-087E73)

**简体中文** · [English](README.en.md)

[下载 ZIP](https://github.com/feng632/ChaoxingFlow/archive/refs/heads/main.zip) ｜ [图文安装手册](GUIDE.md) ｜ [English guide](GUIDE.en.md) ｜ [反馈问题](https://github.com/feng632/ChaoxingFlow/issues)

</div>


在电脑上看超星学习通视频时，打开一讲，点一次扩展图标。视频结束后，插件会等待约 4.5 秒，再尝试打开下一讲。再次点击图标即可停止连播。



适用于桌面版 Microsoft Edge 和 Chrome。浏览器中显示的名字是 **超星 · 顺序连播**。无需安装编程工具，只用连播无需 API Key。

## 三步试播

1. 下载 ZIP，右键选择「全部解压」。打开解压后的文件夹，找到能直接看见 `manifest.json` 的那一层。
2. 在地址栏输入 `edge://extensions/` 或 `chrome://extensions/`，开启「开发人员模式」，点击「加载解压缩的扩展」，选择上一步的文件夹。
3. 打开超星的**视频学习页**，点击右上角拼图里的「超星 · 顺序连播」。看到左下角出现「连播中」就可以开始观看。

![Edge 中的扩展名称、加载按钮和启用开关](docs/install.png)

## 功能与边界

| 场景 | 插件会做什么 |
| --- | --- |
| 只打开一讲 | 播完后查找并点击「下一节」。页面没有可用按钮时会停止并提示 |
| 已打开多讲 | 优先按启动时当前标签右侧的同课程学习页顺序切换，队列用完后再找「下一节」 |
| 随堂弹题（可选） | 识别常见的文字单选、判断、多选和普通文本填空，可处理逐题显示及多题同屏 |
| 本地题库 | 优先查询已确认的答案。可在设置页查看最近 50 条记录和已判定题目的正确率 |

部分学校的页面结构、图片题和特殊输入框可能无法识别。浏览器可能要求手动开始播放。插件不修改平台观看时长，完成情况以课程页面为准。请遵守课程规定，保持学习页在前台。模型可能答错，自动提交可能影响成绩。

## 数据与权限

- 超星域名权限用于识别视频、弹题和章节按钮。点击连播后才启动处理。
- 开启自动作答且题库未命中时，插件把题干、选项等题目信息发送到 DeepSeek，可能产生费用。请勿发送不允许外传的课程内容。
- API Key、题库、记录和偏好保存在当前浏览器的本地扩展存储中。密钥未额外加密。不要在共用电脑保存，也不要将密钥发到 Issues。

## 项目文件

| 文件 | 用途 |
| --- | --- |
| `manifest.json` | 版本、权限和扩展入口 |
| `queue.js` / `player.js` | 连播队列、视频事件和章节切换 |
| `quiz.js` / `model.js` | 弹题识别、题库及模型请求 |
| `settings.html` / `settings.js` | 设置页面和本地记录 |

本项目为独立开发的浏览器扩展，与超星及 DeepSeek 无官方关联。



