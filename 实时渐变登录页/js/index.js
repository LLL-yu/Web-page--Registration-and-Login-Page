function createFloatingIcon(emoji) {
    const icon = document.createElement('div');
    icon.className = 'floating-icon';
    icon.style.left = Math.random() * window.innerWidth + 'px';
    icon.style.top = Math.random() * window.innerHeight + 'px';
    icon.style.animationDelay = Math.random() * 5 + 's';
    icon.textContent = emoji;
    document.body.appendChild(icon);
}

const emojis = ['🚀', '💻', '📊', '🔐', '📈'];
emojis.forEach(createFloatingIcon);

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const button = this.querySelector('.login-button');
    button.style.animation = 'none';
    button.offsetHeight; // Trigger reflow
    button.style.animation = null;
    // 在这里添加登录逻辑
});

document.getElementById('loginContainer').addEventListener('mousemove', function(e) {
    const { left, top, width, height } = this.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    
    this.style.transform = `
        perspective(1000px)
        rotateY(${(x - 0.5) * 10}deg)
        rotateX(${(y - 0.5) * -10}deg)
    `;
});

document.getElementById('loginContainer').addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
});