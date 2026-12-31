// 在页脚显示当前年份，保持页面不用每年手动改。
document.querySelector('footer').textContent += ' · ' + new Date().getFullYear();
