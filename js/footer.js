/**
 * 共享页脚组件
 * 在所有页面中使用统一的页脚样式和联系方式
 */

// 定义页脚HTML结构
const footerHTML = `
    <!-- 页脚与社交链接 -->
    <footer class="footer">
        <div class="social-links">
            <!-- 抖音 -->
            <a href="https://www.douyin.com/user/MS4wLjABAAAAoqyEw_zA8y_UllvbhZEvLBL8Sd02jRy4CopE958Z91RZtvfGHH1Pew3ry4ZPsstW" target="_blank" class="social-link" title="抖音">
                <i class="fab fa-tiktok"></i>
            </a>
            <!-- QQ (设备自适应逻辑) -->
            <a href="#" id="qqLink" class="social-link" title="QQ">
                <i class="fab fa-qq"></i>
            </a>
            <!-- 邮箱 -->
            <a href="mailto:1468119954@qq.com" class="social-link" title="发送邮件">
                <i class="fas fa-envelope"></i>
            </a>
            <!-- 支付宝 (设备自适应：移动端跳转，桌面端悬停显示二维码) -->
            <a href="https://qr.alipay.com/fkx15284n672jmrrcwk7y27" id="alipayLink" class="social-link" title="支付宝">
                <i class="fab fa-alipay"></i>
                <!-- 桌面端悬停显示的二维码 -->
                <div class="alipay-qrcode-popup">
                    <img src="../assets/Alipaymentcode.png" alt="支付宝二维码">
                    <p>扫码支持主播</p>
                </div>
            </a>
        </div>
        <p>© <span id="currentYear"></span> 未说 | 版权所有</p>
        <p style="margin-top: 5px; font-size: 0.9em; opacity: 0.7;">直播状态：<span id="liveStatusText">检测中...</span></p>
    </footer>
`;

// 定义页脚CSS样式
const footerCSS = `
    .footer { text-align: center; padding: 30px 0; color: var(--text-secondary); border-top: 1px solid rgba(0, 0, 0, 0.05); margin-top: 20px; }
    .social-links { display: flex; justify-content: center; gap: 20px; margin-bottom: 20px; }
    .social-link { width: 50px; height: 50px; border-radius: 50%; background: var(--card-bg); display: flex; align-items: center; justify-content: center; color: var(--text-primary); text-decoration: none; font-size: 1.4rem; box-shadow: var(--shadow-soft); transition: var(--transition); position: relative; }
    .social-link:hover { transform: translateY(-5px); color: var(--primary-color); }
    
    /* 支付宝二维码悬停弹层 */
    .alipay-qrcode-popup {
        position: absolute;
        bottom: 70px;
        left: 50%;
        transform: translateX(-50%) scale(0.8);
        opacity: 0;
        visibility: hidden;
        background: white;
        padding: 15px;
        border-radius: 12px;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        border: 1px solid #eee;
        transition: all 0.3s ease;
        z-index: 100;
        width: 180px;
        text-align: center;
    }
    .alipay-qrcode-popup::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        margin-left: -8px;
        border-width: 8px;
        border-style: solid;
        border-color: white transparent transparent transparent;
    }
    .alipay-qrcode-popup img {
        width: 150px;
        height: 150px;
        display: block;
        margin-bottom: 8px;
    }
    .alipay-qrcode-popup p {
        font-size: 0.8rem;
        color: #666;
        margin: 0;
    }
    .social-link:hover .alipay-qrcode-popup {
        opacity: 1;
        visibility: visible;
        transform: translateX(-50%) scale(1);
    }
    
    @media (max-width: 768px) {
        .alipay-qrcode-popup { display: none; } /* 移动端不显示二维码弹窗 */
    }
`;

// 初始化页脚
function initFooter() {
    // 注入CSS
    const style = document.createElement('style');
    style.textContent = footerCSS;
    document.head.appendChild(style);
    
    // 注入HTML
    // 将页脚添加到body的末尾，确保它出现在页面底部
    document.body.insertAdjacentHTML('beforeend', footerHTML);
    
    // 设置年份
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // 设置QQ链接
    setupFooterQQLink();
    
    // 设置支付宝链接
    setupAlipayLink();
    
    // 更新直播状态
    updateLiveStatus();
    
    // 每1分钟检查一次直播状态
    setInterval(updateLiveStatus, 1 * 60 * 1000);
}

// 智能设置页脚QQ链接
function setupFooterQQLink() {
    const qqLink = document.getElementById('qqLink');
    if (!qqLink) return;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        // 移动端：尝试唤起QQ App，失败则跳转网页版
        qqLink.addEventListener('click', function(e) {
            e.preventDefault();
            const startTime = Date.now();
            window.location.href = "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=1468119954";
            setTimeout(function() {
                if (Date.now() - startTime < 2000) {
                    window.open('https://wpa.qq.com/msgrd?v=3&uin=1468119954&site=qq&menu=yes', '_blank');
                }
            }, 800);
        });
        qqLink.href = "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=1468119954";
    } else {
        // 桌面端：直接打开临时会话网页
        qqLink.href = "https://wpa.qq.com/msgrd?v=3&uin=1468119954&site=qq&menu=yes";
        qqLink.target = "_blank";
    }
}

// 智能设置支付宝链接
function setupAlipayLink() {
    const alipayLink = document.getElementById('alipayLink');
    if (!alipayLink) return;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        // 移动端：点击直接跳转到支付宝URL
        alipayLink.href = "https://qr.alipay.com/fkx15284n672jmrrcwk7y27";
        alipayLink.target = "_blank";
        // 移除二维码弹层相关事件
        const popup = alipayLink.querySelector('.alipay-qrcode-popup');
        if (popup) popup.style.display = 'none';
    } else {
        // 桌面端：点击依然跳转，但主要功能是悬停显示二维码
        alipayLink.href = "https://qr.alipay.com/fkx15284n672jmrrcwk7y27";
        alipayLink.target = "_blank";
    }
}

// 设置直播时间表
const liveSchedule = {
    1: [ [18, 0, 23, 0] ],      // 周一: 18:00-23:00
    2: [ [12, 0, 15, 0], [18, 0, 23, 0] ], // 周二: 12:00-15:00 和 18:00-23:00
    3: [],                       // 周三: 休息 (无直播时段)
    4: [ [12, 0, 15, 0], [18, 0, 23, 0] ], // 周四: 同周二
    5: [ [18, 0, 23, 0] ],      // 周五: 同周一
    6: [ [12, 0, 15, 0], [18, 0, 23, 0] ], // 周六: 同周二
    0: [ [12, 0, 15, 0], [18, 0, 23, 0] ]  // 周日: 同周二
};

// 根据复杂时间表判断是否在直播
function isLiveNow() {
    const now = new Date();
    const currentDay = now.getDay(); // 0周日, 1周一...
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const todaySchedule = liveSchedule[currentDay];
    
    if (!todaySchedule || todaySchedule.length === 0) return false;
    
    const totalCurrent = currentHour * 60 + currentMinute;
    
    for (const session of todaySchedule) {
        const [startH, startM, endH, endM] = session;
        const totalStart = startH * 60 + startM;
        const totalEnd = endH * 60 + endM;
        
        if (totalCurrent >= totalStart && totalCurrent <= totalEnd) {
            return true;
        }
    }
    return false;
}

// 更新直播状态文本
function updateLiveStatus() {
    const liveStatusText = document.getElementById('liveStatusText');
    if (!liveStatusText) return;
    
    const isLive = isLiveNow();
    const now = new Date();
    const day = now.getDay();
    const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    
    if (isLive) {
        liveStatusText.innerHTML = '<span style="color:#FF4757;">🔴 正在直播！</span>';
    } else {
        const statusMsg = day === 3 ? '周三休息日' : `当前未开播 (${dayNames[day]})`;
        liveStatusText.textContent = statusMsg;
    }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
} else {
    initFooter();
}
