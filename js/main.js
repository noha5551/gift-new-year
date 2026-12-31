const targetDate = new Date(2027, 0, 1, 0, 0, 0); // midnight in the visitor's local time
const $ = id => document.getElementById(id);
const openBtn = $("openGift");
const previewBtn = $("previewBtn");
const unlockNote = $("unlockNote");
const countdownWrap = $("countdownWrap");
let previewMode = new URLSearchParams(location.search).has("preview");
let giftOpened = false;

function unlockGift(){
  openBtn.disabled = false;
  unlockNote.textContent = "Your new chapter starts now. Happy New Year ♡";
  openBtn.classList.add("unlocked");
}
function updateCountdown(){
  const diff = targetDate - new Date();
  if(diff <= 0){ ["days","hours","minutes","seconds"].forEach(id => $(id).textContent="00"); unlockGift(); return; }
  const d = Math.floor(diff/86400000), h = Math.floor(diff%86400000/3600000),
        m = Math.floor(diff%3600000/60000), s = Math.floor(diff%60000/1000);
  $("days").textContent=String(d).padStart(2,"0");
  $("hours").textContent=String(h).padStart(2,"0");
  $("minutes").textContent=String(m).padStart(2,"0");
  $("seconds").textContent=String(s).padStart(2,"0");
}
function revealGift(){
  if(giftOpened) return;
  giftOpened=true; unlockGift();
  document.body.classList.add("gift-opened");
  document.querySelector("#welcome").scrollIntoView({behavior:"smooth"});
  launchHearts(28);
}
if(previewMode) unlockGift();
updateCountdown(); setInterval(updateCountdown,1000);
openBtn.addEventListener("click",()=>{ if(!openBtn.disabled) revealGift(); });
previewBtn.addEventListener("click",()=>{ previewMode=true; revealGift(); });
$("envelope").addEventListener("click",()=>{
  $("letterPaper").classList.toggle("open");
  $("envelope").classList.toggle("opened");
  if($("letterPaper").classList.contains("open")) $("letterPaper").scrollIntoView({behavior:"smooth",block:"center"});
});
$("heartBtn").addEventListener("click",()=>{ $("heartMessage").classList.add("show"); launchHearts(24); playChime(); });

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

function launchHearts(count=8){
  const holder=document.querySelector(".floating-hearts");
  for(let i=0;i<count;i++){
    const heart=document.createElement("span"); heart.className="float-heart"; heart.textContent=["♡","♥","✦"][Math.floor(Math.random()*3)];
    heart.style.left=Math.random()*100+"%"; heart.style.fontSize=(12+Math.random()*22)+"px";
    heart.style.animationDuration=(5+Math.random()*5)+"s"; holder.appendChild(heart);
    setTimeout(()=>heart.remove(),10500);
  }
}
setInterval(()=>launchHearts(2),1800);

let audioCtx=null, soundOn=false;
function playChime(){
  if(!soundOn) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    [523.25,659.25,783.99].forEach((freq,i)=>{
      const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
      osc.frequency.value=freq; osc.type="sine"; gain.gain.setValueAtTime(.0001,audioCtx.currentTime+i*.16);
      gain.gain.exponentialRampToValueAtTime(.055,audioCtx.currentTime+i*.16+.03);
      gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+i*.16+.65);
      osc.connect(gain);gain.connect(audioCtx.destination);osc.start(audioCtx.currentTime+i*.16);osc.stop(audioCtx.currentTime+i*.16+.7);
    });
  }catch(e){}
}
$("soundBtn").addEventListener("click",()=>{
  soundOn=!soundOn; $("soundBtn").innerHTML=soundOn?"♫ <span>Sound on</span>":"♫ <span>Sound</span>";
  if(soundOn) playChime();
});
