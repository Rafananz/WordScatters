const title = document.getElementById('main-title');
const text = "Welcome! To My World";

setTimeout(() => {
  title.style.visibility = 'hidden';

  const startY = window.innerHeight - 100;
  const centerX = window.innerWidth / 2;
  const textWidth = text.length * 28;
  const startX = centerX - textWidth / 2;

  text.split('').forEach((char, i) => {
    if (char === ' ') return;

    const el = document.createElement('span');
    el.classList.add('letter');
    el.textContent = char;
    el.style.left = (startX + i * 28) + 'px';
    el.style.top = startY + 'px';
    el.style.opacity = '1';
    document.body.appendChild(el);

    const targetX = Math.random() * (window.innerWidth - 60);
    const targetY = Math.random() * (window.innerHeight - 60);
    const rotation = (Math.random() - 0.5) * 720;
    const duration = 0.8 + Math.random() * 0.8;
    const delay = Math.random() * 0.4;

    el.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${targetX - (startX + i * 28)}px, ${targetY - startY}px) rotate(${rotation}deg)`, opacity: 0.85 }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });
  });
}, 2950);