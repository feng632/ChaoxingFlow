# ChaoxingFlow setup guide for Windows

[简体中文](GUIDE.md) · [Project overview](README.en.md) · [Download ZIP](https://github.com/feng632/ChaoxingFlow/archive/refs/heads/main.zip)

Use desktop Edge or Chrome. Steps 1–3 are all you need for playback. The screenshots show Edge in Chinese. The extension itself uses Chinese labels even when your browser is in English.

## 1. Download and extract

1. Click **Download ZIP** above, or open the repository and choose **Code → Download ZIP**.
2. Press **Ctrl + J** to see your downloads. Find **ChaoxingFlow-main.zip** and click the folder icon to show it in File Explorer.
3. Right-click the ZIP, choose **Extract All**, pick a permanent location such as Documents, and click **Extract**.
4. Open the extracted folder. If you see another folder named **ChaoxingFlow-main**, open it too. Stop when you see these files together. Windows may hide the .json suffix.

   ```text
   Documents
   └── ChaoxingFlow-main    ← select this folder
       ├── manifest.json
       ├── player.js
       ├── queue.js
       └── settings.html
   ```

Press **Alt + D** and then **Ctrl + C** in File Explorer to copy this folder’s path. Keep the extracted folder in place after installation. You can delete the ZIP.

## 2. Load the extension

1. In your browser press **Ctrl + L**. Type **edge://extensions/** in Edge or **chrome://extensions/** in Chrome and press Enter.
2. Turn on **Developer mode** (开发人员模式). Look near the bottom left in Edge or top right in Chrome. Blue means on.

   ![Developer mode switched on](docs/toggle.png)

3. Click **Load unpacked** (加载解压缩的扩展), the leftmost of the three buttons in the upper right of the screenshot. In the folder picker press **Alt + D**, paste the copied path with **Ctrl + V**, and press Enter.
4. Click **Select Folder**. The picker may hide individual files. The extension card below appears after installation. The blue switch on its right means it is enabled. An inactive service worker can simply be idle.

![Edge showing Load unpacked at the top and the enabled extension below](docs/install.png)

## 3. Start and stop playback

1. Sign in to Chaoxing and open one lesson until you see the video player. If the tab was open before installation, refresh it with **F5**.
2. Click the puzzle-piece icon in the browser toolbar, then click **超星 · 顺序连播**. The pin beside the name only pins the icon.
3. Check the lower left of the page. **连播中** means continuous playback is active. **请点击视频播放** means you need to press the video’s Play button once.
4. Keep the tab in the foreground. After the video ends, wait a few seconds. Check that the lesson title changes and the new video’s timer advances. Leave only one lesson tab open if you want the site’s **下一节** (Next lesson) order.
5. To pause the current video, use the player. To stop automatic navigation, click the extension again. The current video may keep playing.

## 4. Optional quiz assistance

Check that your course allows AI assistance and sharing question text. DeepSeek may charge for API calls. You can skip this section entirely.

1. Sign in at the [DeepSeek platform](https://platform.deepseek.com/), review pricing and balance, then create and copy a private key under **API Keys**.
2. On the extension card shown above, click **Details** (详细信息), then **Extension options** (扩展选项).
3. Paste the key into the top field. Leave the model at its default for the first test.
4. The first checkbox enables suggested answers. Leave the second unchecked to review them yourself. The second enables automatic submission, which can affect grades.
5. Click **保存设置** (Save settings) below the checkboxes. The blue button directly below the key field deletes the key. Look for **已保存** (Saved), then close the settings tab.

![Settings with an empty key field, model selector, two unchecked boxes and Save settings](docs/options.png)

The key stays in this browser profile without extra encryption. To replace it, enter a new key and save. Leaving the field blank keeps the existing key. **删除已保存的密钥** deletes the local copy. **清空题库和记录** clears answer history separately. Revoke exposed keys at DeepSeek.

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| Missing or unreadable manifest | Extract the ZIP and select the folder directly containing manifest.json. |
| No response | Check site access for Chaoxing, refresh the lesson page, then click the extension. |
| Playback stops after one lesson | Check for an enabled 下一节 button. If unavailable, open the next lesson from the course list and start again. |
| Quiz pauses playback | Review any preselected answer and press 提交 (Submit). After a correct result click 继续学习 (Continue learning) if needed. |
| API request fails | Check the key, account balance and connection. Answer manually while troubleshooting. |
| Empty answer history | Only confirmed answers are saved to the local answer bank. |

## Update or remove

Extract the new ZIP and copy its contents into the original extension folder, replacing files with the same names. Avoid creating another nested folder. Click **Reload** (重新加载) on the extension card and refresh the lesson tab.

To uninstall, choose **Remove** (删除). This may erase preferences and local history. You can then delete the extracted folder.

[Report a problem](https://github.com/feng632/ChaoxingFlow/issues) with your browser, extension version, steps and status message. Hide names, student IDs, full lesson URLs and keys in screenshots.
