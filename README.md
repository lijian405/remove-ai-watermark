# AI Watermark-Free Image Downloader - Complete User Guide[中文版](README_zh.md)

**Version**: v1.0  

**Supported Browsers**: Chrome/Edge/Firefox/360 Secure Browser and all other Chromium-based browsers

**Supported AI Platforms**: Over 90% of mainstream AI image generation platforms (see the complete list below)  

**Last Updated**: April 17, 2026

## Table of Contents

1. [Script Introduction](#script-introduction)

2. [Prerequisite: Install Tampermonkey Extension](#prerequisite-install-tampermonkey-extension)

3. [Script Installation Steps](#script-installation-steps)

4. [Basic Usage Guide](#basic-usage-guide)

5. [Advanced Features & Usage Tips](#advanced-features--usage-tips)

6. [Complete List of Supported Platforms](#complete-list-of-supported-platforms)

7. [Common Issues & Solutions](#common-issues--solutions)

8. [Notes & Disclaimer](#notes--disclaimer)

9. [Changelog](#changelog)

---

## Script Introduction

This is a **universal, one-click** userscript designed to solve the problem of AI-generated images being watermarked and unable to be directly downloaded in high definition. The script automatically scans all images on the page, intelligently filters watermarked thumbnails, small icons and ad images, directly extracts the**highest-definition watermark-free original images** hidden by the platform, and supports single and batch downloads.

### Core Features

- ✅ Floating download button in the lower right corner of the page, without blocking content

- ✅ Automatically identifies and extracts high-definition original images (prioritizes reading hidden attributes such as `data-src`/`data-original`)

- ✅ Intelligently filters watermarks, thumbnails, small icons and ad images

- ✅ Solves the problem of cross-domain images being unable to be directly downloaded

- ✅ Batch download with automatic file naming

- ✅ Automatically degrades to opening the original image in a new tab if download fails

- ✅ Compatible with all mainstream AI image generation platforms

---

## Prerequisite: Install Tampermonkey Extension

Tampermonkey is a browser extension used to run user-defined scripts.

### Installation Steps

1. Open your browser's extension store:
        

    - Chrome Browser: [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)

    - Edge Browser: [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

    - Firefox Browser: [Firefox Add-ons](https://addons.mozilla.org/zh-CN/firefox/addon/tampermonkey/)

2. Click the "Add to Chrome"/"Get" button to complete the extension installation

3. After successful installation, the Tampermonkey icon 🐵 will appear in the upper right corner of the browser

---

## Script Installation Steps

1. Click the Tampermonkey icon 🐵 in the upper right corner of the browser

2. Select "Add a new script" from the pop-up menu

3. A new editing page will open; **select all and delete** all default code

4. Copy and paste the [Complete Script Code](#complete-script-code) at the end of this document into the editing box

5. Click "File" → "Save" in the upper left corner of the editing box (or press the shortcut key `Ctrl+S`)

6. The script will be automatically enabled after saving

---

## Basic Usage Guide

### One-Click Download All AI Images

1. Open any AI image generation platform, generate or find the images you want to download

2. Wait for the page to load completely

3. Click the blue circular floating button 📷 in the lower right corner of the page

4. The script will automatically scan the page and pop up a confirmation box showing the number of watermark-free images found

5. Click "OK" to start batch download

6. A prompt "All downloads completed!" will pop up after the download is finished

### Single Image Download

If you only want to download one image, there are two methods:

1. First delete other unwanted images on the page, then click the floating button to download in batch

2. Right-click the image → select "Open image in new tab" → then click the floating button to download in the new tab

---

## Advanced Features & Usage Tips

### 1. Custom Script Configuration

You can modify the configuration area at the beginning of the script to adjust the script behavior:

```JavaScript

// ===================== Configuration Area =====================
const BUTTON_STYLE = {
    position: 'fixed',
    bottom: '30px',  // Distance from the bottom of the button
    right: &#30px',   // Distance from the right side of the button
    width: '50px',   // Button width
    height: '50px',  // Button height
    backgroundColor: '#409eff',  // Button color
};
// Keywords for filtering watermarks/thumbnails
const FILTER_KEYWORDS = ['watermark', 'thumbnail', 'small', 'icon', 'logo', 'cover', 'preview'];
// Minimum image size (filters images smaller than this size)
const MIN_IMAGE_SIZE = 200;
// ====================================================
```

### 2. Solve Anti-Hotlinking Issues

Some platforms have enabled anti-hotlinking, which may cause direct downloads to fail. In this case, you can:

1. Right-click the image → select "Open image in new tab"

2. Click the floating button to download in the newly opened image page

3. If it still fails, you can right-click the image → select "Save image as" to save manually

### 3. Download History

The script will print download logs in the browser console:

1. Press `F12` to open the developer tools

2. Switch to the "Console" tab

3. You can view the download status and detailed information of each image

---

## Complete List of Supported Platforms

### Overseas Platforms

- Midjourney (Discord Web Version)

- DALL·E 3 (ChatGPT Web Version)

- Stable Diffusion WebUI (Local Deployment Version)

- [Leonardo.AI](Leonardo.AI)

- Ideogram

- Playground AI

- Adobe Firefly

### Domestic Platforms

- ByteDance Doubao AI

- Baidu Wenxin Yiyan

- Alibaba Tongyi Wanxiang

- Tencent Hunyuan AI

- Xingtuyu AI

- Meitu Xiuxiu AI

- 6pen Art

- LiblibAI

- Jimeng AI

- TusiAI

- Wujie AI

- Duitang AI

- Gaoding Design AI

### Universal Support

All websites and forums displaying AI-generated images

---

## Common Issues & Solutions

### 1. Floating Button Does Not Appear

- **Solution 1**: Refresh the page (press `F5`)

- **Solution 2**: Click the Tampermonkey icon in the upper right corner of the browser to confirm the script is enabled (the switch is blue)

- **Solution 3**: Disable other scripts that may conflict

- **Solution 4**: Restart the browser

### 2. Prompt "No Watermark-Free High-Definition Images Found"

- **Reason 1**: The page is not fully loaded; wait for all images to load before trying again

- **Reason 2**: The image size is less than 200px and is filtered by the script

- **Reason 3**: The platform uses a special image loading method

- **Solution**: Right-click the image → "Open in new tab" → then download in the new tab

### 3. Download Failed

- **Reason**: The platform has enabled anti-hotlinking

- **Solution**: Refer to the method in "Solve Anti-Hotlinking Issues" above

- **Degradation Plan**: The script will automatically open the original image in a new tab, and you can save it manually by right-clicking

### 4. Downloaded Images Still Have Watermarks

- **Important Note**: This script **can only extract watermark-free original images provided by the platform** and **cannot remove** watermarks that have already been printed on the images

- **Solution**: Upgrade to a member of the corresponding platform to obtain the real watermark-free original images

### 5. Many Unwanted Images Are Downloaded

- **Reason**: There are many other images that meet the conditions on the page

- **Solution**: First delete the unwanted images on the page, then click the download button

---

## Notes & Disclaimer

1. **Copyright Notice**: This script is for personal study and research purposes only. Please comply with the user agreement and copyright regulations of the original platform for downloaded images; **commercial use is prohibited**

2. **Usage Restrictions**: Do not download a large number of images in a short period of time to avoid being restricted by the platform

3. **Privacy Protection**: This script does not collect any user data, and all operations are completed in the local browser

4. **Compatibility**: The script has been tested and passed on the latest versions of Chrome/Edge browsers; compatibility issues may exist in other browsers

5. **Update and Maintenance**: Due to the continuous update of AI platforms, the script may become invalid at certain times. If you find any problems, please feedback in a timely manner

---

## Changelog

### v1.0 (April 17, 2026)

- Initial release

- Implemented basic image recognition and download functions

- Supports batch download

- Solves cross-domain download issues

- Intelligently filters watermarks and thumbnails

