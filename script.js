const pages=[...document.querySelectorAll('.page')];
function showPage(name){pages.forEach(p=>p.classList.toggle('active',p.id===name));document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));document.getElementById('nav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.getElementById('loginButton').addEventListener('click',()=>document.getElementById('loginDialog').showModal());
document.getElementById('copyIp').addEventListener('click',async()=>{const feedback=document.getElementById('copyFeedback');try{await navigator.clipboard.writeText('BenskiSMP.net');feedback.textContent='Server-Adresse kopiert!';}catch{feedback.textContent='Server-Adresse: BenskiSMP.net';}});
document.getElementById('searchPlayer').addEventListener('click',()=>{const value=document.getElementById('playerSearch').value.trim();const name=document.getElementById('profileName');if(value){name.textContent=value;document.querySelector('#stats .profile-main .eyebrow').textContent='DEMO-PROFIL · BEISPIELWERTE';}else{name.textContent='Benski_YT';}});
document.getElementById('playerSearch').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('searchPlayer').click();});
