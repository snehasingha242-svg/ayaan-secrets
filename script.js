
// Switch between the different screens
function goToScreen(number) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(`screen-${number}`).classList.add('active');

  if (number === 2) {
    startTyping();
  }
}

// Typewriter effect on the date screen
function startTyping() {
  const message = document.getElementById('typing-message');
  const text = 'There is a secret you need to hear...\nBut to confirm you are Ayaan, type your favourite date.';

  message.textContent = '';
  let index = 0;

  function type() {
    if (index < text.length) {
      message.textContent += text.charAt(index);
      index++;
      setTimeout(type, 45);
    }
  }

  type();
}

// Date verification: first attempt denied, second attempt accepted
let attempts = 0;

document.getElementById('date-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const input = document.getElementById('date-input');
  const message = document.getElementById('access-message');

  if (input.value.trim() === '') {
    message.textContent = 'Please enter a date first.';
    return;
  }

  attempts++;

  if (attempts === 1) {
    message.textContent = 'ACCESS DENIED. Try again, Ayaan.';
    input.value = '';
  } else {
    message.textContent = 'ACCESS GRANTED.';
    input.disabled = true;

    setTimeout(() => {
      goToScreen(3);
    }, 1000);
  }
});

// Open the envelope and reveal the letter
function openLetter() {
  const envelope = document.querySelector('.envelope');
  const button = document.getElementById('envelope-button');

  envelope.style.transform = 'scale(1.35) rotate(10deg)';
  button.style.pointerEvents = 'none';

  setTimeout(() => {
    goToScreen(5);
  }, 700);
}

// Restart the experience
function restartWebsite() {
  attempts = 0;

  const input = document.getElementById('date-input');
  const message = document.getElementById('access-message');
  const button = document.getElementById('envelope-button');
  const envelope = document.querySelector('.envelope');

  input.value = '';
  input.disabled = false;
  message.textContent = '';

  button.style.pointerEvents = 'auto';
  envelope.style.transform = 'none';

  goToScreen(1);
}

// Create tiny floating pixel hearts
function createHeart() {
  const container = document.getElementById('hearts-container');
  const heart = document.createElement('span');

  heart.className = 'pixel-heart';
  heart.textContent = '♥';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.animationDuration = (7 + Math.random() * 7) + 's';
  heart.style.fontSize = (12 + Math.random() * 10) + 'px';

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 15000);
}

setInterval(createHeart, 900);
