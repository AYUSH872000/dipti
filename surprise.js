const openBtn = document.getElementById('openBtn');
const frontCard = document.getElementById('frontCard');
const letter = document.getElementById('letter');
const celebration = document.getElementById('celebration');
const blushBtn = document.getElementById('blushBtn');
const cryBtn = document.getElementById('cryBtn');
const reactionArea = document.getElementById('reactionArea');

function launchConfetti(){
  confetti({
    particleCount: 220,
    spread: 120,
    origin: { y: 0.6 },
    colors:['#ff5c93','#ff8fb2','#ffd166','#c77dff','#ffffff','#9bf6ff']
  });
}

function createBalloons(){
  const items = ['🎈','🎈','🎈','🌸','🌺','🌷','💖','✨'];
  for(let i=0;i<28;i++){
    const el = document.createElement('div');
    el.className = 'balloon';
    el.textContent = items[Math.floor(Math.random()*items.length)];
    el.style.left = Math.random()*100 + '%';
    el.style.animationDuration = (6 + Math.random()*6) + 's';
    el.style.animationDelay = (Math.random()*2) + 's';
    celebration.appendChild(el);
  }
}

openBtn.addEventListener('click',()=>{
  frontCard.style.display = 'none';
  letter.classList.remove('hidden');
  launchConfetti();
  createBalloons();
  window.scrollTo({top:0,behavior:'smooth'});
});

blushBtn.addEventListener('click', () => {
  reactionArea.innerHTML = `
    <img class="blush-photo" src="Blush.jpeg" alt="Blush Photo">
    <p style="margin-top:10px;color:#ff4f8b;font-weight:600;">
      Aww... that blush is the cutest gift for this birthday surprise 💖
    </p>
  `;

  launchConfetti();
});

cryBtn.addEventListener('click',()=>{
  reactionArea.innerHTML = `
    <div class="message">
      <strong>Hey, no crying today 🥺💖</strong><br><br>
      On this special day, you don't have the permission to cry. Today is only for smiles, blushes, laughter, cake, and beautiful memories. If tears come, they should be happy tears because you are loved, appreciated, and celebrated. 🌸✨
    </div>
  `;
});