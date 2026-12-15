const theme=document.getElementById('theme');const saved=localStorage.getItem('amit-theme');if(saved==='dark')document.body.classList.add('dark');theme.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('amit-theme',document.body.classList.contains('dark')?'dark':'light')});document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}}));
/* ---------- INTERACTIVE EFFECTS ---------- */
const progress = document.querySelector('.scroll-progress');
const orb = document.querySelector('.parallax-orb');
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / Math.max(max,1) * 100) + '%';
}, {passive:true});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

if (window.matchMedia('(pointer:fine)').matches) {
  document.body.classList.add('cursor-active');

  window.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';

    if (orb) {
      const x = (e.clientX / window.innerWidth - .5) * 22;
      const y = (e.clientY / window.innerHeight - .5) * 22;
      orb.style.transform = `translate(${x}px, ${y}px) rotate(-22deg)`;
    }
  }, {passive:true});

  document.querySelectorAll('a, button, .project, .skills > div').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) * .10;
    const y = (e.clientY - r.top - r.height/2) * .10;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});
