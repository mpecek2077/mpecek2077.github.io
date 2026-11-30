const copyEmailBtn = document.getElementById('copyEmailBtn');
const toastContainer = document.getElementById('toastContainer');

function showToast(message) {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'pecekmaksymilian@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard.`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}
