
    // Thème: lecture / application / persistance
    (function(){
      const root = document.documentElement;
      const toggle = document.getElementById('themeToggle');
      const icon = document.getElementById('themeIcon');
      const label = document.getElementById('themeLabel');

      // Determine initial theme from localStorage or prefers-color-scheme
      const saved = localStorage.getItem('theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = saved ? saved : (prefersDark ? 'dark' : 'light');

      function applyTheme(theme){
        if(theme === 'dark'){
          root.setAttribute('data-theme','dark');
          icon.textContent = '🌙';
          label.textContent = 'Sombre';
          toggle.setAttribute('aria-pressed','true');
        } else {
          root.removeAttribute('data-theme');
          icon.textContent = '🌞';
          label.textContent = 'Clair';
          toggle.setAttribute('aria-pressed','false');
        }
      }

      applyTheme(initial);

      toggle.addEventListener('click',()=>{
        const isDark = root.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('theme', next);
      });

      // Small keyboard accessibility: Enter / Space toggles when focused
      toggle.addEventListener('keydown', (e)=>{
        if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle.click(); }
      });
    })();

    // Reveal animation for cards using IntersectionObserver
    (function(){
      const cards = document.querySelectorAll('.card');
      const io = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('in-view');
            // unobserve once visible for performance
            io.unobserve(entry.target);
          }
        });
      },{threshold:0.12});

      cards.forEach((c,i)=>{
        // add a tiny staggered delay using inline style to make fade nicer
        c.style.transitionDelay = (i * 80) + 'ms';
        io.observe(c);
      });
    })();

    // Optional: click handler for Add buttons (simple visual feedback)
    document.querySelectorAll('.btn').forEach(b=>{
      b.addEventListener('click', (e)=>{
        const btn = e.currentTarget;
        btn.textContent = 'Ajouté ✓';
        btn.disabled = true;
        setTimeout(()=>{
          btn.textContent = 'Ajouter';
          btn.disabled = false;
        }, 900);
      });
    });
