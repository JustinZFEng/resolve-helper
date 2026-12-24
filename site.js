(function(){
var q=document.getElementById('q');
if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase().trim();document.querySelectorAll('[data-s]').forEach(function(el){el.hidden=v&&el.textContent.toLowerCase().indexOf(v)===-1;});});
var audio=null,cur=null;
function stop(){if(audio){audio.pause();audio=null;}if(cur){cur.classList.remove('on');cur.setAttribute('aria-pressed','false');cur=null;}}
document.querySelectorAll('.play').forEach(function(b){
b.addEventListener('click',function(){
var same=(cur===b);stop();if(same)return;
audio=new Audio(b.getAttribute('data-src'));cur=b;b.classList.add('on');b.setAttribute('aria-pressed','true');
audio.addEventListener('ended',stop);
audio.play().catch(function(){stop();});
});});
})();
