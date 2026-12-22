(function(){
var MAP={"maher-muaiqly":"ar.mahermuaiqly","mishary-alafasy":"ar.alafasy","ali-hudhaifi":"ar.hudhaify",
"mahmoud-husary":"ar.husary","muhammad-minshawi":"ar.minshawi","ahmad-ajmi":"ar.ahmedajamy",
"muhammad-ayyub":"ar.muhammadayyoub"};
var NAMES={"ar.mahermuaiqly":"Maher al-Muaiqly","ar.alafasy":"Mishary al-Afasy","ar.hudhaify":"Ali al-Hudhaifi",
"ar.husary":"Mahmoud Khalil al-Husary","ar.minshawi":"Muhammad Siddiq al-Minshawi",
"ar.ahmedajamy":"Ahmed al-Ajamy","ar.muhammadayyoub":"Muhammad Ayyub"};
var DEF="ar.alafasy", CDN="https://cdn.islamic.network/quran/audio/128/", rec=DEF, cur=null;
function slug(u){var m=/\/audio\/([^\/]+)\//.exec(u||"");return m?m[1]:"";}
var ARA={"ar.mahermuaiqly":"ماهر المعيقلي","ar.alafasy":"مشاري العفاسي","ar.hudhaify":"علي الحذيفي",
"ar.husary":"محمود خليل الحصري","ar.minshawi":"محمد صديق المنشاوي","ar.ahmedajamy":"أحمد العجمي",
"ar.muhammadayyoub":"محمد أيوب"};
var isAr=(document.documentElement.lang||"").indexOf("ar")===0;
function name(){var b=document.getElementById("pa-name");if(!b)return;
  b.textContent=(isAr?(ARA[rec]||ARA[DEF]):(NAMES[rec]||NAMES[DEF]));}
var sel=document.getElementById("rec");
function sync(){if(!sel)return;rec=MAP[slug(sel.value)]||DEF;name();}
if(sel){sel.addEventListener("change",function(){sync();stop();});}
var au=document.getElementById("pa-audio");
if(!au){au=document.createElement("audio");au.id="pa-audio";au.preload="none";document.body.appendChild(au);}
function stop(){var b=document.querySelector(".pa.playing");if(b){b.classList.remove("playing");b.setAttribute("aria-pressed","false");}}
var btns=document.querySelectorAll(".pa");
for(var i=0;i<btns.length;i++){
  btns[i].addEventListener("click",function(e){
    e.preventDefault();
    var g=this.getAttribute("data-g");
    if(cur===g&&!au.paused){au.pause();this.classList.remove("playing");this.setAttribute("aria-pressed","false");cur=null;return;}
    stop();
    au.src=CDN+rec+"/"+g+".mp3";
    au.play().catch(function(){});
    this.classList.add("playing");this.setAttribute("aria-pressed","true");cur=g;
  });
}
au.addEventListener("ended",function(){stop();cur=null;});
sync();
})();