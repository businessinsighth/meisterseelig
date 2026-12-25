document.documentElement.classList.add('js');
const b=document.querySelector('button[aria-controls]'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
document.getElementById('yr').textContent=new Date().getFullYear();