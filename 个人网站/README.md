# 个人网站 - Cloudflare Pages 部署版本

## 项目概述
这是一个用于展示蛋仔派对主播“未说”的个人网站，已按照Cloudflare Pages部署要求进行优化。

## 部署结构
```
个人网站/
├── index.html              (导航主页)
├── thoughts.html           (主播碎碎念)
├── live-preview/
│   └── index.html         (直播预告)
├── image-tool/
│   ├── index.html         (轻描蛋写)
│   ├── frame.png
│   ├── code1.png
│   └── code2.png
├── assets/
│   ├── livenotify.png
│   ├── eggyface.png
│   ├── liveprofile.png
│   ├── douyinprofile.png
│   └── Alipayentcode.png
└── js/
    └── footer.js          (共享页脚组件)
```

## 主要功能特性

### 1. 统一的页脚组件
- 所有页面均使用`js/footer.js`提供的共享页脚
- 实现了响应式的社交媒体链接
- 包含QQ、抖音、邮箱、支付宝等联系方式
- 设备自适应：移动端使用`mqqwpa://`协议，PC端使用`https://wpa.qq.com/`

### 2. 动态直播状态检测
- 根据预设时间表自动检测直播状态
- 每分钟更新一次直播状态
- 显示当前是否正在直播

### 3. 响应式设计
- 支持移动端和桌面端访问
- 自适应布局适配不同屏幕尺寸

## 页面功能

### 首页 (index.html)
- 导航主页，提供各功能模块的入口
- 显示主播简介和工具导航

### 直播预告 (live-preview/index.html)
- 展示详细的直播时间安排
- 包含每周的直播时段和玩法

### 轻描蛋写 (image-tool/index.html)
- 蛋仔画脸预览工具
- 已移除原有的联系方式布局，统一使用共享页脚

### 主播碎碎念 (thoughts.html)
- 主播心得分享页面

## 部署说明

1. 将整个`个人网站`目录作为根目录部署
2. Cloudflare Pages会自动识别HTML文件并提供服务
3. 所有路径均使用相对路径，确保部署后正常访问

## 技术特点

- 使用纯HTML/CSS/JavaScript构建，无需后端支持
- 响应式设计，适配各种设备
- 模块化页脚组件，便于维护
- 优化的用户体验和交互效果