// @ts-nocheck
const template = document.createElement('template');

template.innerHTML = `
<style>
  :host {
    display: block;
    margin: 2.2em 0 1.8em;
    --splat-surface: #141311;
    --splat-ink: #f1ecdf;
    --splat-muted: rgba(241, 236, 223, 0.66);
    --splat-rule: rgba(241, 236, 223, 0.22);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }

  .figure {
    margin: 0;
    color: var(--ink, #171614);
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 9px;
    border-bottom: 1px solid var(--rule-strong, rgba(23, 22, 20, 0.48));
  }

  .eyebrow,
  .index,
  .credit {
    margin: 0;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    line-height: 1.5;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .eyebrow {
    color: var(--ember, #ff5a2e);
  }

  .index {
    color: var(--muted, rgba(23, 22, 20, 0.63));
  }

  .title {
    margin: 14px 0 6px;
    font-family: var(--font-display, 'Instrument Serif', Georgia, serif);
    font-weight: 400;
    font-size: clamp(1.85rem, 3vw, 2.35rem);
    line-height: 1.15;
    letter-spacing: -0.012em;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 8px;
    margin: 0 0 16px;
    color: var(--muted, rgba(23, 22, 20, 0.63));
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    line-height: 1.6;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .meta span {
    padding: 3px 8px;
    border: 1px solid var(--rule, rgba(23, 22, 20, 0.17));
  }

  .stage {
    position: relative;
    isolation: isolate;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border: 1px solid var(--ink, #171614);
    background: var(--splat-surface);
    color: var(--splat-ink);
    box-shadow: 8px 8px 0 var(--plate-shadow, #171614);
  }

  .poster {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 1fr auto;
    align-content: space-between;
    padding: 18px;
    background:
      radial-gradient(circle at 28% 58%, rgba(255, 90, 46, 0.62), transparent 20%),
      radial-gradient(circle at 52% 42%, rgba(132, 192, 162, 0.5), transparent 25%),
      radial-gradient(circle at 70% 62%, rgba(119, 134, 255, 0.52), transparent 22%),
      radial-gradient(circle at 50% 50%, rgba(241, 236, 223, 0.08), transparent 48%),
      var(--splat-surface);
    transition: opacity 0.35s var(--ease-out, cubic-bezier(0.2, 0.7, 0.2, 1));
  }

  .poster::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(241, 236, 223, 0.42) 0.8px, transparent 1px);
    background-size: 9px 9px;
    opacity: 0.5;
    -webkit-mask-image: linear-gradient(to bottom, transparent 4%, black 25%, black 75%, transparent 96%);
    mask-image: linear-gradient(to bottom, transparent 4%, black 25%, black 75%, transparent 96%);
  }

  .poster::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 34%;
    aspect-ratio: 1;
    border: 1px solid rgba(241, 236, 223, 0.34);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow:
      0 0 0 22px rgba(241, 236, 223, 0.05),
      0 0 0 46px rgba(241, 236, 223, 0.028);
  }

  .poster__label,
  .poster__meta {
    position: relative;
    z-index: 1;
    margin: 0;
    color: rgba(241, 236, 223, 0.76);
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    line-height: 1.55;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .poster__meta {
    text-align: right;
  }

  .poster__center {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    pointer-events: none;
  }

  .poster__glyph {
    color: rgba(241, 236, 223, 0.94);
    font-family: var(--font-display, 'Instrument Serif', Georgia, serif);
    font-size: clamp(3.6rem, 8.4vw, 6.4rem);
    line-height: 1;
    letter-spacing: -0.03em;
    text-shadow: 0 0 36px rgba(255, 90, 46, 0.2);
  }

  .poster__glyph span {
    color: var(--ember, #ff5a2e);
  }

  .stage[data-state='ready'] .poster {
    opacity: 0;
    pointer-events: none;
  }

  .canvas {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    background: transparent;
    cursor: grab;
    outline: none;
    touch-action: none;
  }

  .canvas:active {
    cursor: grabbing;
  }

  .canvas:focus-visible {
    outline: 2px solid var(--ember, #ff5a2e);
    outline-offset: -2px;
  }

  .hud {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    padding: 28px 14px 10px;
    background: linear-gradient(to top, rgba(12, 11, 10, 0.86), rgba(12, 11, 10, 0));
    color: rgba(241, 236, 223, 0.8);
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
    line-height: 1.6;
    letter-spacing: 0.04em;
    pointer-events: none;
  }

  .hud__hint {
    margin: 0;
    max-width: 68%;
  }

  .hud__actions {
    display: flex;
    gap: 8px;
    pointer-events: auto;
  }

  .hud button,
  .retry {
    appearance: none;
    border: 1px solid rgba(241, 236, 223, 0.45);
    background: rgba(12, 11, 10, 0.55);
    color: var(--splat-ink);
    font: inherit;
    line-height: 1.4;
    letter-spacing: 0.06em;
    padding: 7px 10px;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  }

  .hud button:hover {
    border-color: var(--ember, #ff5a2e);
    color: var(--ember, #ff5a2e);
  }

  button:focus-visible {
    outline: 2px solid var(--ember, #ff5a2e);
    outline-offset: 3px;
  }

  .overlay {
    position: absolute;
    inset: 0;
    z-index: 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 24px;
    text-align: center;
    background: linear-gradient(to top, rgba(12, 11, 10, 0.74), rgba(12, 11, 10, 0.22) 55%, rgba(12, 11, 10, 0.28));
  }

  .overlay--state {
    background: rgba(12, 11, 10, 0.78);
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
  }

  .load {
    appearance: none;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    max-width: 100%;
    padding: 13px 16px;
    border: 1px solid var(--block-fg, #f1ecdf);
    background: var(--block-fg, #f1ecdf);
    color: #171614;
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 5px 5px 0 rgba(0, 0, 0, 0.55);
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  }

  .load:hover {
    background: var(--ember, #ff5a2e);
    border-color: var(--ember, #ff5a2e);
    transform: translate(-2px, -2px);
    box-shadow: 7px 7px 0 rgba(0, 0, 0, 0.6);
  }

  .load:active {
    transform: translate(0, 0);
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.55);
  }

  .load__size {
    color: rgba(23, 22, 20, 0.62);
    font-weight: 400;
    white-space: nowrap;
  }

  .overlay__note {
    margin: 0;
    max-width: 40ch;
    color: rgba(241, 236, 223, 0.8);
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 11px;
    line-height: 1.75;
    letter-spacing: 0.01em;
  }

  .loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 100%;
    max-width: 320px;
  }

  .loading__label {
    margin: 0;
    color: var(--splat-ink);
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 11px;
    line-height: 1.6;
    letter-spacing: 0.06em;
  }

  .bar {
    width: 100%;
    height: 2px;
    overflow: hidden;
    background: rgba(241, 236, 223, 0.25);
  }

  .bar__fill {
    width: 0%;
    height: 100%;
    background: var(--ember, #ff5a2e);
    transition: width 0.18s linear;
  }

  .bar.is-indeterminate .bar__fill {
    width: 34%;
    animation: splat-indeterminate 1.4s ease-in-out infinite alternate;
  }

  @keyframes splat-indeterminate {
    from { margin-left: 0; }
    to { margin-left: 66%; }
  }

  .error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    max-width: 320px;
  }

  .error__text {
    margin: 0;
    color: var(--splat-ink);
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 12px;
    line-height: 1.75;
  }

  .retry {
    border-color: var(--ember, #ff5a2e);
    background: transparent;
    color: var(--ember, #ff5a2e);
    font-family: var(--font-mono, 'DM Mono', monospace);
    font-size: 10px;
  }

  .retry:hover {
    background: rgba(255, 90, 46, 0.14);
  }

  .caption {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    margin-top: 12px;
    color: var(--muted, rgba(23, 22, 20, 0.63));
    font-family: var(--font-sans, system-ui, sans-serif);
    font-size: 11px;
    line-height: 1.75;
  }

  .caption p {
    margin: 0;
  }

  .caption__text {
    max-width: 68ch;
  }

  .credit {
    letter-spacing: 0.04em;
    white-space: nowrap;
  }

  .credit a {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: var(--rule-strong, rgba(23, 22, 20, 0.48));
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .credit a:hover {
    color: var(--ember, #ff5a2e);
  }

  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 620px) {
    .stage {
      aspect-ratio: 1 / 1;
      box-shadow: 6px 6px 0 var(--plate-shadow, #171614);
    }

    .poster {
      padding: 14px;
    }

    .meta {
      margin-bottom: 12px;
    }

    .title {
      margin-top: 12px;
    }

    .hud {
      padding: 28px 12px 10px;
      font-size: 9px;
      gap: 8px;
    }

    .hud__hint {
      max-width: 62%;
    }

    .hud button {
      white-space: nowrap;
      padding: 6px 8px;
    }

    .load {
      padding: 12px 14px;
      font-size: 10px;
      gap: 9px;
    }

    .caption {
      font-size: 10px;
    }

    .credit {
      white-space: normal;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .poster,
    .load,
    .bar__fill,
    .hud button,
    .retry {
      transition: none;
    }

    .bar.is-indeterminate .bar__fill {
      animation: none;
      margin-left: 33%;
    }
  }
</style>

<figure class="figure" part="figure" aria-labelledby="splat-title">
  <header class="head">
    <p class="eyebrow">互动插图 · 高斯泼溅</p>
    <span class="index">FIG. 01</span>
  </header>
  <p class="title" id="splat-title" data-title></p>
  <p class="meta">
    <span>SPZ</span>
    <span>WEBGL 2</span>
    <span data-size></span>
    <span data-license>MIT 示例</span>
  </p>

  <div class="stage" part="stage" data-state="idle" data-stage role="group" aria-label="三维高斯泼溅场景插图">
    <div class="poster" aria-hidden="true">
      <p class="poster__label">Specimen<br>Horned Lizard</p>
      <p class="poster__meta">Gaussian<br>Splatting</p>
      <div class="poster__center"><span class="poster__glyph">3<span>D</span></span></div>
    </div>

    <canvas
      class="canvas"
      data-canvas
      hidden
      tabindex="0"
      role="img"
      aria-label=""
    ></canvas>

    <div class="hud" data-hud hidden>
      <p class="hud__hint">拖动旋转 · 滚轮或双指缩放 · 方向键微调</p>
      <div class="hud__actions">
        <button type="button" data-reset>重置视角</button>
      </div>
    </div>

    <div class="overlay" data-idle>
      <button class="load" type="button" data-load aria-describedby="splat-note">
        加载互动场景 <span class="load__size" data-size-inline></span>
      </button>
      <p class="overlay__note" id="splat-note">
        首次点击后下载并在本机渲染，不自动播放。加载完成后可旋转、缩放查看。
      </p>
    </div>

    <div class="overlay overlay--state" data-loading hidden>
      <div class="loading">
        <p class="loading__label" data-loading-label>正在准备渲染器…</p>
        <div class="bar" data-bar><div class="bar__fill" data-progress></div></div>
      </div>
    </div>

    <div class="overlay overlay--state" data-error hidden>
      <div class="error">
        <p class="error__text" data-error-text>场景加载失败。请检查网络连接后重试。</p>
        <button class="retry" type="button" data-retry>重试</button>
      </div>
    </div>
  </div>

  <figcaption class="caption">
    <p class="caption__text" data-caption></p>
    <p class="credit"><a href="" target="_blank" rel="noopener noreferrer" data-credit></a></p>
  </figcaption>

  <p class="sr" role="status" aria-live="polite" data-status></p>
</figure>
`;

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes >= 1_000_000_000) return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(0)} KB`;
  return `${bytes} B`;
}

class SplatViewerElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    const $ = (selector) => this.shadowRoot.querySelector(selector);
    this._title = $('#splat-title');
    this._stage = $('[data-stage]');
    this._canvas = $('[data-canvas]');
    this._hud = $('[data-hud]');
    this._reset = $('[data-reset]');
    this._idle = $('[data-idle]');
    this._loading = $('[data-loading]');
    this._loadingLabel = $('[data-loading-label]');
    this._bar = $('[data-bar]');
    this._progress = $('[data-progress]');
    this._error = $('[data-error]');
    this._errorText = $('[data-error-text]');
    this._loadButton = $('[data-load]');
    this._retryButton = $('[data-retry]');
    this._size = $('[data-size]');
    this._sizeInline = $('[data-size-inline]');
    this._caption = $('[data-caption]');
    this._credit = $('[data-credit]');
    this._status = $('[data-status]');

    this._state = 'idle';
    this._engineImport = null;
    this._api = null;
    this._bound = false;

    this._onLoad = () => this._load();
    this._onReset = () => this._api?.resetView?.();
  }

  connectedCallback() {
    if (!this._bound) {
      this._bound = true;
      this._loadButton.addEventListener('click', this._onLoad);
      this._retryButton.addEventListener('click', this._onLoad);
      this._reset.addEventListener('click', this._onReset);
    }
    this._readAttributes();
    this._setState('idle');
  }

  disconnectedCallback() {
    this._api?.destroy?.();
    this._api = null;
  }

  _readAttributes() {
    const title = this.getAttribute('scene') || 'Horned Lizard 示例场景';
    const bytes = Number(this.getAttribute('bytes'));
    const sizeText = formatBytes(bytes);
    const caption = this.getAttribute('caption') || '';
    const credit = this.getAttribute('credit') || '';
    const creditUrl = this.getAttribute('credit-url') || '';

    this._title.textContent = title;
    this._size.textContent = sizeText ? `约 ${sizeText}` : '';
    this._size.hidden = !sizeText;
    this._sizeInline.textContent = sizeText ? `· ${sizeText}` : '';
    this._caption.textContent = caption;
    this._caption.hidden = !caption;

    if (credit && /^https?:\/\//i.test(creditUrl)) {
      this._credit.textContent = credit;
      this._credit.href = creditUrl;
      this._credit.parentElement.hidden = false;
    } else {
      this._credit.parentElement.hidden = true;
    }

    this._syncCanvasLabel(title);
  }

  _syncCanvasLabel(title = this.getAttribute('scene') || 'Horned Lizard 示例场景') {
    this._canvas.setAttribute(
      'aria-label',
      `${title}。三维高斯泼溅场景，可拖动旋转或缩放。方向键旋转，加号与减号缩放，Home 键重置视角。`,
    );
  }

  _replaceCanvas() {
    const next = this._canvas.cloneNode(false);
    next.removeAttribute('hidden');
    this._canvas.replaceWith(next);
    this._canvas = next;
    this._syncCanvasLabel();
  }

  async _load() {
    if (this._state === 'loading' || this._state === 'ready') return;

    const src = this.getAttribute('src');
    if (!src) {
      this._fail('未找到场景文件地址，无法加载插图。');
      return;
    }

    const wasError = this._state === 'error';
    if (wasError) this._replaceCanvas();
    this._state = 'loading';
    this._setState('loading');
    this._status.textContent = '正在准备三维场景。';
    this._canvas.focus({ preventScroll: true });

    try {
      if (!this._engineImport) {
        this._engineImport = import(new URL('./engine.js', import.meta.url).href);
      }
      const engine = await this._engineImport;
      this._api = await engine.mountSplat({
        canvas: this._canvas,
        src,
        reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
        onProgress: (value) => this._onProgress(value),
        onReady: () => this._ready(),
      });
    } catch (error) {
      console.error('[splat-viewer] 场景加载失败', error);
      this._engineImport = null;
      const message = String(error?.message || error || '');
      if (/webgl/i.test(message)) {
        this._fail('当前浏览器无法启用 WebGL 2，互动场景未能加载。');
      } else if (error?.name === 'AbortError') {
        this._fail('场景加载已取消。');
      } else {
        this._fail('场景加载失败。请检查网络连接后重试。');
      }
    }
  }

  _onProgress(value) {
    if (this._state !== 'loading') return;
    if (typeof value === 'number' && Number.isFinite(value)) {
      const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
      this._bar.classList.remove('is-indeterminate');
      this._progress.style.width = `${Math.max(4, pct)}%`;
      this._loadingLabel.textContent = `正在下载并解析场景 ${pct}%`;
    } else {
      this._bar.classList.add('is-indeterminate');
      this._progress.style.width = '';
      this._loadingLabel.textContent = '正在下载并解析场景…';
    }
  }

  _ready() {
    this._state = 'ready';
    this._setState('ready');
    this._progress.style.width = '100%';
    this._bar.classList.remove('is-indeterminate');
    this._status.textContent = '三维场景已加载，可拖动旋转或缩放查看；方向键可旋转，Home 键重置视角。';
  }

  _fail(message) {
    this._state = 'error';
    this._errorText.textContent = message;
    this._setState('error');
    this._status.textContent = message;
    this._retryButton.focus({ preventScroll: true });
  }

  _setState(next) {
    this._state = next;
    this._stage.dataset.state = next;
    const isLoading = next === 'loading';
    const isReady = next === 'ready';
    const isError = next === 'error';

    this._canvas.hidden = !(isLoading || isReady);
    this._idle.hidden = next !== 'idle';
    this._loading.hidden = !isLoading;
    this._error.hidden = !isError;
    this._hud.hidden = !isReady;
    this._stage.toggleAttribute('aria-busy', isLoading);
    this._stage.setAttribute(
      'aria-label',
      next === 'ready'
        ? '三维高斯泼溅场景。使用鼠标或触摸拖动旋转，滚轮或双指缩放。'
        : '三维高斯泼溅场景插图',
    );
  }
}

if (!customElements.get('splat-viewer')) {
  customElements.define('splat-viewer', SplatViewerElement);
}
