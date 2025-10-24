
 const btn = document.getElementById('celebrateBtn');
    btn.addEventListener('click', () => {
      for (let i = 0; i < 60; i++) {
        const conf = document.createElement('div');
        conf.classList.add('confetti');
        conf.style.left = Math.random() * window.innerWidth + 'px';
        conf.style.top = '0px';
        conf.style.backgroundColor = `hsl(${Math.random()*360}, 80%, 60%)`;
        conf.style.animationDuration = (Math.random() * 2 + 2) + 's';
        conf.style.width = Math.random() * 8 + 4 + 'px';
        conf.style.height = Math.random() * 14 + 6 + 'px';
        conf.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 4000);
      }

      btn.textContent = '🎈 Parabéns, Papai! 🎈';
      setTimeout(() => (btn.textContent = 'Celebrar 🎉'), 2500);
    });
    conf.style.left = Math.random() * window.innerWidth + 'px';
conf.style.top = '0px';
