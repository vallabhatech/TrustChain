const form = document.querySelector('#upload');
const button = document.querySelector('#submit');
const result = document.querySelector('#result');
const output = document.querySelector('#output');
const copy = document.querySelector('#copy');
let fingerprint = '';
form.addEventListener('submit', async event => {
  event.preventDefault();
  result.hidden = false;
  copy.hidden = true;
  button.disabled = true;
  output.textContent = 'Processing your PDF…';
  try {
    const file = document.querySelector('#certificate').files[0];
    if (!file || file.size > 4 * 1024 * 1024) throw new Error('Choose a PDF no larger than 4 MiB.');
    const response = await fetch('/api/certificates/hash', {method:'POST', body:new FormData(form)});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || `Upload failed (${response.status}).`);
    fingerprint = data.hash;
    output.textContent = `${data.hash}\n\n${data.fileSizeBytes.toLocaleString()} bytes · ${data.algorithm}`;
    copy.textContent = 'Copy fingerprint';
    copy.hidden = false;
  } catch (error) { output.textContent = error.message || 'Unable to connect. Please try again.'; }
  finally { button.disabled = false; }
});
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(fingerprint); copy.textContent = 'Copied'; }
  catch { copy.textContent = 'Select and copy the fingerprint above'; }
});
