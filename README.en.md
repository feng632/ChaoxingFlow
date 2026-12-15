<div align="center">

# ChaoxingFlow

**Continuous playback for Chaoxing courses**

![Version](https://img.shields.io/badge/version-2.4.0-1463CE)
![Browser](https://img.shields.io/badge/Edge%20%7C%20Chrome-MV3-087E73)

[简体中文](README.md) · **English**

[Download ZIP](https://github.com/feng632/ChaoxingFlow/archive/refs/heads/main.zip) ｜ [Illustrated setup guide](GUIDE.en.md) ｜ [Report an issue](https://github.com/feng632/ChaoxingFlow/issues)

</div>


Open a Chaoxing video lesson and click **超星 · 顺序连播** in your browser’s Extensions menu. When the video ends, ChaoxingFlow waits about 4.5 seconds for progress to save, then looks for the next lesson. Click the extension again to stop.

Playback works without an API key. The extension interface is in Chinese. The [English guide](GUIDE.en.md) explains the labels you’ll see.

## Quick start

1. [Download the ZIP](https://github.com/feng632/ChaoxingFlow/archive/refs/heads/main.zip) and extract it. Find the folder that directly contains `manifest.json`.
2. Open `edge://extensions/` or `chrome://extensions/`. Enable **Developer mode**, click **Load unpacked**, and select that folder.
3. Refresh your video lesson and click **超星 · 顺序连播** in the puzzle-piece menu. If prompted, press Play once.

![Edge showing Load unpacked and the enabled ChaoxingFlow extension](docs/install.png)

## What to expect

| Scenario | Behavior |
| --- | --- |
| One lesson open | Looks for an available **下一节** (Next lesson) button. Stops with a message if it cannot find one. |
| Several lessons open | First follows same-course lesson tabs to the right in their order at startup. Then looks for **下一节**. |
| Optional quiz assistance | Handles common text-based single choice, multiple choice, true/false and fill-in questions, including sequential and grouped prompts. |
| Local answer history | Reuses confirmed answers and displays up to 50 recent entries. Accuracy excludes unconfirmed results. |

Keep the lesson in the foreground and follow your course rules. The platform determines completion. Some layouts, image questions and custom input fields may need manual interaction. Model answers can be wrong and automatic submission may affect grades.

## Permissions and privacy

- Access to Chaoxing pages lets the extension find videos, quizzes and navigation controls. Start playback assistance with the toolbar button.
- When quiz assistance is enabled and no saved answer matches, question text and options are sent to DeepSeek. API fees may apply. Only use this feature with content you are allowed to share.
- The key, answer history and preferences stay in the current browser profile. The extension does not encrypt the stored key. Avoid shared devices and never post keys in issues.

## Source map

The extension loads directly from this repository. See `manifest.json` for permissions, `player.js` and `queue.js` for playback, `quiz.js` and `model.js` for quizzes, and `settings.html` and `settings.js` for preferences.

Independent project. No affiliation with Chaoxing or DeepSeek.

