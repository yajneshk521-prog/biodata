// Theme toggle (saved in localStorage when available)
(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  var b=document.getElementById('themeBtn');
  if(b)b.addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')?root.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
    var n=dark?'light':'dark';root.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n);}catch(e){}
  });
  // Highlight current page in nav
  var page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('nav a').forEach(function(a){
    if(a.getAttribute('href')===page){a.classList.add('active');a.setAttribute('aria-current','page');}
  });
  // Animate skill bars
  document.querySelectorAll('.fill').forEach(function(f){
    setTimeout(function(){f.style.width=f.dataset.level+'%';},150);
  });
  // Contact form validation
  var form=document.getElementById('contactForm');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=form.name.value.trim(),m=form.email.value.trim(),t=form.message.value.trim(),out=document.getElementById('msg');
    var ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m);
    if(!n||!ok||t.length<10){out.className='msg err';out.textContent='Enter your name, a valid email, and a message of at least 10 characters.';return;}
    var recipient=form.getAttribute('data-recipient');
    if(!recipient){out.className='msg err';out.textContent='The contact email is not configured yet.';return;}
    var subject=encodeURIComponent('Website message from '+n);
    var body=encodeURIComponent('From: '+n+' ('+m+')\n\n'+t);
    out.className='msg ok';out.textContent='Your email app will open with the message ready to send.';
    window.location.href='mailto:'+recipient+'?subject='+subject+'&body='+body;
  });
})();
