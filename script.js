let index = 0;
const slider = document.getElementById('slider');

function showSlide() {
  slider.style.transform = `translateX(-${index * 100}vw)`;
}

function nextSlide() {
  if (index < 5) {
    index++;
    showSlide();
  }
}

function prevSlide() {
  if (index > 0) {
    index--;
    showSlide();
  }
}

// Stars
for (let i = 0; i < 60; i++) {
  let star = document.createElement('div');
  star.className = 'star';
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  document.body.appendChild(star);
}

// Floating objects
const symbols = ['🌙','✨','⭐','💫'];

for (let i = 0; i < 15; i++) {
  let obj = document.createElement('div');
  obj.className = 'floating';
  obj.innerText = symbols[Math.floor(Math.random() * symbols.length)];
  obj.style.left = Math.random() * 100 + '%';
  obj.style.top = Math.random() * 100 + '%';
  document.body.appendChild(obj);
}