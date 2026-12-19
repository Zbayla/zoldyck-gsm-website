(function(){var q=new URLSearchParams(location.search).get('lang');var L=q;if(L!=='hu'&&L!=='en'){try{L=localStorage.getItem('zg-lang')}catch(e){}}if(L!=='en')L='hu';
document.documentElement.lang=L;document.querySelectorAll('[lang]').forEach(function(el){if(el!==document.documentElement)el.classList.toggle('on',el.getAttribute('lang')===L)});
document.querySelectorAll('.lang a').forEach(function(a){if(a.dataset.l===L)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
try{localStorage.setItem('zg-lang',L)}catch(e){}
if(L==='en'&&document.body.dataset.ten)document.title=document.body.dataset.ten;})();
