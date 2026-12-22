(function(){
  var KEY='quranlang';
  function apply(v){
    var en=(v==='en');
    document.documentElement.classList.toggle('show-en',en);
    var bs=document.querySelectorAll('.langswitch button');
    for(var i=0;i<bs.length;i++){
      var on=bs[i].getAttribute('data-lang')===(en?'en':'ar');
      bs[i].classList.toggle('on',on);
      bs[i].setAttribute('aria-pressed',on?'true':'false');
    }
  }
  var v='ar';
  try{v=localStorage.getItem(KEY)||'ar';}catch(e){}
  if(v!=='en'){v='ar';}
  apply(v);
  var sw=document.querySelector('.langswitch');
  if(sw){
    sw.addEventListener('click',function(ev){
      var b=ev.target.closest?ev.target.closest('button'):null;
      if(!b){return;}
      var l=b.getAttribute('data-lang')==='en'?'en':'ar';
      try{localStorage.setItem(KEY,l);}catch(e2){}
      apply(l);
    });
  }
})();
