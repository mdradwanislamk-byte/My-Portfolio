const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');
    menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
    document.getElementById('year').textContent=new Date().getFullYear();
    document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      document.querySelectorAll('.project').forEach(card=>{card.style.display=btn.dataset.filter==='all'||card.dataset.type===btn.dataset.filter?'':'none';});
    }));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
