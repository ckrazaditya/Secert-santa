const assignments = {
  "Rohan Raj": "Saurabh Kumar Panday",
  "Vivek Kumar Shrivastava": "Anushka Singh",
  "Naman Jha": "Rohan Raj",
  "Saurabh Kumar Panday": "Shashank Pal",
  "Rajan Chauhan": "Vineet Kumar",
  "Mohd Zubair": "Aniket Singh",
  "Noor Alam": "Atul Singh",
  "Shashank Pal": "Rajan Chauhan",
  "Aniket Singh": "MD Danish",
  "MD Danish": "Noor Alam",
  "Anushka Singh": "Vivek Kumar Shrivastava",
  "Atul Singh": "Barenyam Kashyap Lakharu",
  "Barenyam Kashyap Lakharu": "Mohd Zubair",
  "Vineet Kumar": "Naman Jha"
};
const people = Object.keys(assignments);
const STORAGE_KEY = 'aionos_secret_santa_revealed_v1';

function getRevealedNames() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function markAsRevealed(name) {
  const revealedNames = getRevealedNames();
  if (!revealedNames.includes(name)) {
    revealedNames.push(name);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(revealedNames));
  }
}
const select = document.getElementById('personSelect');
const continueBtn = document.getElementById('continueBtn');
const selectPanel = document.getElementById('selectPanel');
const revealPanel = document.getElementById('revealPanel');
const recipientName = document.getElementById('recipientName');
const canvas = document.getElementById('scratchCanvas');
const ctx = canvas.getContext('2d');
const scratchHint = document.getElementById('scratchHint');
const revealedNote = document.getElementById('revealedNote');
let scratching = false;
let revealed = false;

function populatePeople() {
  const revealedNames = getRevealedNames();
  select.innerHTML = '<option value="">Select your name</option>';
  people.forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    const alreadyRevealed = revealedNames.includes(name);
    option.textContent = alreadyRevealed ? `${name} — Already Revealed` : name;
    option.disabled = alreadyRevealed;
    select.appendChild(option);
  });
}

populatePeople();
select.addEventListener('change', () => {
  continueBtn.disabled = !select.value || getRevealedNames().includes(select.value);
});

continueBtn.addEventListener('click', () => {
  const chosen = select.value;
  if (!chosen || !assignments[chosen]) return;
  if (getRevealedNames().includes(chosen)) {
    populatePeople();
    select.value = '';
    continueBtn.disabled = true;
    alert('This name has already revealed its Secret Santa recipient on this browser.');
    return;
  }
  recipientName.textContent = assignments[chosen];
  document.getElementById('greeting').textContent = `Hello ${chosen} — scratch the card to reveal your recipient.`;
  selectPanel.classList.add('hidden');
  revealPanel.classList.remove('hidden');
  revealed = false;
  revealedNote.classList.add('hidden');
  scratchHint.classList.remove('hidden');
  requestAnimationFrame(drawCover);
});

document.getElementById('backBtn').addEventListener('click', () => {
  revealPanel.classList.add('hidden');
  selectPanel.classList.remove('hidden');
  select.value = '';
  continueBtn.disabled = true;
  populatePeople();
});

function drawCover() {
  canvas.style.display = 'block';
  canvas.style.opacity = '1';
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width, h = rect.height;
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#c99b55');
  grad.addColorStop(.5, '#e8c987');
  grad.addColorStop(1, '#b7833e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  for(let i=0;i<22;i++) {
    const x=(i*73)%w, y=(i*47)%h;
    ctx.beginPath(); ctx.arc(x,y,2+(i%3),0,Math.PI*2); ctx.fill();
  }
  ctx.fillStyle = '#fff8e9';
  ctx.textAlign = 'center';
  ctx.font = '700 16px DM Sans, sans-serif';
  ctx.fillText('AIONOS SECRET SANTA', w/2, h/2-12);
  ctx.font = '12px DM Sans, sans-serif';
  ctx.fillText('A surprise is waiting for you', w/2, h/2+14);
  ctx.font = '26px sans-serif';
  ctx.fillText('🎁', w/2, h/2+55);
  ctx.globalCompositeOperation = 'destination-out';
}
function point(e) {
  const r = canvas.getBoundingClientRect();
  return {x:e.clientX-r.left,y:e.clientY-r.top};
}
function scratch(e) {
  if(!scratching || revealed) return;
  const p=point(e);
  ctx.beginPath(); ctx.arc(p.x,p.y,22,0,Math.PI*2); ctx.fill();
  if(Math.random() < .12) checkProgress();
}
function checkProgress() {
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let clear=0, total=0;
  for(let i=3;i<data.length;i+=32) { total++; if(data[i]===0) clear++; }
  if(clear/total > .43) {
    revealed=true;
    markAsRevealed(select.value);
    populatePeople();
    canvas.style.transition='opacity .45s';
    canvas.style.opacity='0';
    scratchHint.classList.add('hidden');
    revealedNote.classList.remove('hidden');
    setTimeout(()=>{canvas.style.display='none';},500);
  }
}
canvas.addEventListener('pointerdown',e=>{scratching=true;canvas.setPointerCapture(e.pointerId);scratch(e);});
canvas.addEventListener('pointermove',scratch);
canvas.addEventListener('pointerup',()=>{scratching=false;checkProgress();});
canvas.addEventListener('pointercancel',()=>scratching=false);
window.addEventListener('resize',()=>{if(!revealPanel.classList.contains('hidden') && !revealed) drawCover();});
