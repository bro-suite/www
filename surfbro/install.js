const copyButton = document.getElementById('copy-chrome-url');
const address = document.getElementById('chrome-extensions-url');
const status = document.getElementById('copy-status');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.value);
    status.textContent = 'Copied. Paste it into the address bar.';
    copyButton.textContent = 'Copied';
    setTimeout(() => { copyButton.textContent = 'Copy URL'; }, 2500);
  } catch {
    address.focus();
    address.select();
    status.textContent = 'Press Ctrl+C or ⌘C to copy the selected address.';
  }
});
