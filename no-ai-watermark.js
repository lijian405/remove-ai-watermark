// ==UserScript==
// @name         AI无水印图片下载器
// @namespace    http://www.yehaoji.com/
// @version      1.0
// @description  一键下载AI生成的无水印高清图片，适配MJ/SD/豆包/醒图/美图等所有AI平台
// @author       建哥
// @match        *://*/*
// @grant        none
// @require      https://cdn.jsdelivr.net/npm/file-saver@2.0.5/dist/FileSaver.min.js
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    // ===================== 配置区域 =====================
    const BUTTON_STYLE = {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: '#409eff',
        color: '#fff',
        border: 'none',
        fontSize: '16px',
        cursor: 'pointer',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        zIndex: '999999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s'
    };
    // 过滤水印/缩略图的关键词
    const FILTER_KEYWORDS = ['watermark', 'thumbnail', 'small', 'icon', 'logo', 'cover', 'preview'];
    // 最小图片尺寸（过滤小图标）
    const MIN_IMAGE_SIZE = 800;
    // ====================================================

    // 创建悬浮下载按钮
    function createDownloadBtn() {
        const btn = document.createElement('button');
        btn.innerText = '📷';
        btn.title = '下载AI无水印原图';
        // 设置样式
        Object.keys(BUTTON_STYLE).forEach(key => btn.style[key] = BUTTON_STYLE[key]);
        // 鼠标悬浮效果
        btn.onmouseover = () => btn.style.backgroundColor = '#66b1ff';
        btn.onmouseout = () => btn.style.backgroundColor = '#409eff';
        // 绑定点击事件
        btn.onclick = downloadAllAIImages;
        // 添加到页面
        document.body.appendChild(btn);
    }

    // 获取所有无水印高清原图
    function getValidImages() {
        const imgList = [];
        const images = document.getElementsByTagName('img');

        for (let img of images) {
            let src = img.src || '';
            // 优先获取高清原图属性（很多平台原图存在data-src/data-original）
            if (img.dataset.src) src = img.dataset.src;
            if (img.dataset.original) src = img.dataset.original;

            // 过滤条件
            if (!src) continue;
            // 过滤base64小图标
            if (src.startsWith('data:image/') && src.length < 10000) continue;
            // 过滤水印/缩略图关键词
            if (FILTER_KEYWORDS.some(key => src.toLowerCase().includes(key))) continue;
            // 过滤小尺寸图片
            if (img.naturalWidth < MIN_IMAGE_SIZE || img.naturalHeight < MIN_IMAGE_SIZE) continue;
            // 去重
            if (!imgList.includes(src)) imgList.push(src);
        }
        return imgList;
    }

    // 下载单张图片（解决跨域问题）
    async function downloadImage(url, index) {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const fileName = `AI无水印图片_${new Date().getTime()}_${index}.${blob.type.split('/')[1] || 'jpg'}`;
            saveAs(blob, fileName);
            console.log(`✅ 下载成功：${fileName}`);
        } catch (e) {
            console.error(`❌ 下载失败：${url}`, e);
            // 降级方案：直接跳转下载
            window.open(url, '_blank');
        }
    }

    // 批量下载所有有效图片
    async function downloadAllAIImages() {
        const images = getValidImages();
        if (images.length === 0) {
            alert('未找到无水印高清图片！');
            return;
        }
        if (confirm(`找到 ${images.length} 张无水印原图，是否全部下载？`)) {
            for (let i = 0; i < images.length; i++) {
                await downloadImage(images[i], i + 1);
                // 间隔500ms，避免下载过快被限制
                await new Promise(resolve => setTimeout(resolve, 500));
            }
            alert('🎉 全部下载完成！');
        }
    }

    // 初始化脚本
    window.addEventListener('load', () => {
        // 延迟1秒加载按钮，避免页面未渲染完成
        setTimeout(createDownloadBtn, 1000);
    });
})();