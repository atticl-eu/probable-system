// Tab switching
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach((b) => b.classList.remove('active'));
    tabPanels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${target}`)?.classList.add('active');
  });
});

// Clipboard helper + toast
let toastTimer;
function showToast(label) {
  const box = document.getElementById('toastBox');
  const message = document.getElementById('toastMessage');
  if (!box || !message) return;

  message.textContent = label || 'copied';
  box.classList.remove('opacity-0');
  box.classList.add('opacity-100');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.remove('opacity-100');
    box.classList.add('opacity-0');
  }, 1800);
}

async function copyText(value, label) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      showToast(label);
      return;
    }
  } catch (_) {}

  const el = document.createElement('textarea');
  el.value = value;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
    showToast(label);
  } catch (_) {}
  document.body.removeChild(el);
}

document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', () => {
    const value = el.dataset.copy;
    const label = el.dataset.copyLabel;
    if (value) copyText(value, label);
  });
});

// Netherlands time
function updateClock() {
  const clockEl = document.getElementById('nlClock');
  if (!clockEl) return;
  const formatted = new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Amsterdam',
  });
  clockEl.textContent = `${formatted} CET`;
}
updateClock();
setInterval(updateClock, 15000);
