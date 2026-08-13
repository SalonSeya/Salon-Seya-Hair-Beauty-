// Simple script for any interactive enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add subtle hover effects to the glass card
    const glassCard = document.querySelector('.glass-card');
    
    glassCard.addEventListener('mousemove', (e) => {
        const rect = glassCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        glassCard.style.setProperty('--mouse-x', `${x}px`);
        glassCard.style.setProperty('--mouse-y', `${y}px`);
        
        // Slight tilt effect
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const tiltX = (y - centerY) / 20;
        const tiltY = (centerX - x) / 20;
        
        glassCard.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    glassCard.addEventListener('mouseleave', () => {
        glassCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        glassCard.style.transition = 'transform 0.5s ease';
    });
    
    glassCard.addEventListener('mouseenter', () => {
        glassCard.style.transition = 'none';
    });
});
