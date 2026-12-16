import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

function showFatalError(error) {
  const root = document.getElementById('root');
  if (!root) return;
  const detail = error?.stack || error?.message || String(error || 'Unknown startup error');
  root.innerHTML = '';
  const shell = document.createElement('main');
  shell.style.cssText = 'min-height:100vh;display:grid;place-items:center;padding:28px;box-sizing:border-box;background:#101719;color:#f3f0e8;font-family:Arial,sans-serif';
  const card = document.createElement('section');
  card.style.cssText = 'max-width:480px;width:100%;padding:26px;border:1px solid #59685b;background:#172321';
  const eyebrow = document.createElement('div');
  eyebrow.textContent = 'MLIMANI CITY · STARTUP DIAGNOSTICS';
  eyebrow.style.cssText = 'font:10px monospace;letter-spacing:.14em;color:#c6a979';
  const title = document.createElement('h1');
  title.textContent = 'The experience could not start.';
  title.style.cssText = 'font-size:25px;font-weight:500;line-height:1.2';
  const copy = document.createElement('p');
  copy.textContent = 'We caught a browser error instead of leaving you with a blank screen. Send this error to the developer.';
  copy.style.cssText = 'font-size:14px;line-height:1.6;color:#b8c3bb';
  const pre = document.createElement('pre');
  pre.textContent = detail;
  pre.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;max-height:35vh;overflow:auto;padding:12px;background:#0d1516;color:#e1cda7;font:11px monospace';
  const button = document.createElement('button');
  button.textContent = 'Reload experience';
  button.style.cssText = 'padding:12px 16px;border:0;background:#c6a979;color:#17201e;font-weight:700';
  button.onclick = () => location.reload();
  card.append(eyebrow,title,copy,pre,button);
  shell.append(card);
  root.append(shell);
}

window.addEventListener('error', event => {
  showFatalError(event.error || event.message || 'Script loading error');
});
window.addEventListener('unhandledrejection', event => {
  showFatalError(event.reason || 'Unhandled promise rejection');
});

try {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode><App /></React.StrictMode>
  );
} catch (error) {
  showFatalError(error);
}
