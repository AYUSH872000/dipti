const surpriseBtn = document.getElementById('surpriseBtn');
const loveYes = document.getElementById('loveYes');
const loveNo = document.getElementById('loveNo');
const loveMessage = document.getElementById('loveMessage');

function launchConfetti(){
  confetti({
    particleCount: 140,
    spread: 80,
    origin: { y: 0.6 },
    colors:['#ff5c93','#ff8fb2','#ffd166','#c77dff','#ffffff']
  });
}
window.addEventListener('load', launchConfetti);

loveYes.addEventListener('click',()=>{
  loveMessage.innerHTML = "Aww Babe... now the surprise is unlocked for you 💖✨";
  surpriseBtn.classList.remove('hidden');
  launchConfetti();
});

loveNo.addEventListener('mouseover',()=>{
  const x = Math.random()*120 - 60;
  const y = Math.random()*40 - 20;
  loveNo.style.transform = `translate(${x}px, ${y}px)`;
});

loveNo.addEventListener('click',()=>{
  loveMessage.innerHTML = "Srabani,This button is too shy to unlock the surprise 😜";
});

surpriseBtn.addEventListener('click',()=>{
  window.location.href = "surprise.html";
});