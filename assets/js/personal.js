// This module is requested only by a personal link or a remembered browser.
const preference = 'personal-view';
const portrait = document.querySelector('.portrait img');
let busy = false;

// Only the opt-in flag is stored in localStorage. IndexedDB can retain the
// non-exportable CryptoKey without saving the original link or its text.
function deviceKey(action, key) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(preference, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('keys');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('keys', action === 'read' ? 'readonly' : 'readwrite');
      const store = tx.objectStore('keys');
      const op = action === 'read' ? store.get(1) : action === 'save' ? store.put(key, 1) : store.delete(1);
      tx.oncomplete = () => { db.close(); resolve(op.result); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}

function isSaved() {
  try { return localStorage.getItem(preference) === '1'; }
  catch { return false; }
}

async function display(key) {
  if (busy || !key) return;
  busy = true;
  try {
    const response = await fetch('/assets/personal.bin', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const payload = new Uint8Array(await response.arrayBuffer());
    const html = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: payload.slice(0, 12) }, key, payload.slice(12)
    );
    const panel = document.createElement('dialog');
    panel.className = 'personal-sheet';
    panel.lang = 'zh-Hans';
    panel.setAttribute('aria-label', '私人页面');
    panel.innerHTML = '<form method="dialog"><label><input type="checkbox"> 记住这台设备</label>' +
      '<button type="submit" autofocus>关闭</button></form>' +
      '<iframe title="私人页面" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>';
    const remember = panel.querySelector('input');
    remember.checked = isSaved();
    remember.addEventListener('change', async () => {
      remember.disabled = true;
      try {
        if (remember.checked) {
          await deviceKey('save', key);
          localStorage.setItem(preference, '1');
        } else {
          localStorage.removeItem(preference);
          await deviceKey('clear');
        }
        remember.disabled = false;
      } catch {
        remember.parentNode.textContent = '无法更改设置，请检查浏览器的站点存储权限。';
      }
    });
    const closeWithEscape = event => {
      if (event.key === 'Escape' && panel.open) {
        event.preventDefault();
        panel.close();
      }
    };
    document.addEventListener('keydown', closeWithEscape);
    panel.addEventListener('close', () => {
      document.removeEventListener('keydown', closeWithEscape);
      panel.remove();
      busy = false;
    });
    panel.querySelector('iframe').srcdoc = new TextDecoder().decode(html);
    document.body.append(panel);
    panel.showModal();
  } catch {
    busy = false;
    window.alert('链接未能打开。请检查网络和完整链接，再重新打开。');
  }
}

export async function openLink(token) {
  const raw = atob(token.replaceAll('-', '+').replaceAll('_', '/') + '=');
  const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt']);
  await display(key);
}

let taps = 0;
let lastTap = 0;
portrait.style.touchAction = 'manipulation';
portrait.style.userSelect = 'none';
portrait.addEventListener('click', async () => {
  const now = performance.now();
  taps = now - lastTap < 650 ? taps + 1 : 1;
  lastTap = now;
  if (taps === 5 && isSaved()) {
    taps = 0;
    const key = await deviceKey('read').catch(() => null);
    if (key) await display(key);
    else localStorage.removeItem(preference);
  }
});
