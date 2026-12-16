(()=>{
// --- src/js/base.js
// oat - Base Web Component Class
// Provides lifecycle management, event handling, and utilities.

class OtBase extends HTMLElement {
  #initialized = false;

  // Called when element is added to DOM.
  connectedCallback() {
    if (this.#initialized) return;

    // Wait for DOM to be ready.
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.#setup(), { once: true });
    } else {
      this.#setup();
    }
  }

  // Private setup to ensure that init() is only called once.
  #setup() {
    if (this.#initialized) return;
    this.#initialized = true;
    this.init();
  }

  // Called when element is removed from DOM.
  disconnectedCallback() {
    this.cleanup();
  }

  // Override in subclass for cleanup logic.
  cleanup() { }

  // Central event handler - enables automatic cleanup.
  // Usage: element.addEventListener('click', this)
  handleEvent(event) {
    const handler = this[`on${event.type}`];
    if (handler) handler.call(this, event);
  }

  // Given a keyboard event (left, right, home, end), the current selection idx
  // total items in a list, return 0-n index of the next/previous item
  // for doing a roving keyboard nav.
  keyNav(event, idx, len, prevKey, nextKey, homeEnd = false) {
    const { key } = event;
    let next = -1;

    if (key === nextKey) {
      next = (idx + 1) % len;
    } else if (key === prevKey) {
      next = (idx - 1 + len) % len;
    } else if (homeEnd) {
      if (key === 'Home') {
        next = 0;
      } else if (key === 'End') {
        next = len - 1;
      }
    }

    if (next >= 0) event.preventDefault();
    return next;
  }

  // Emit a custom event.
  emit(name, detail = null) {
    return this.dispatchEvent(new CustomEvent(name, {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail
    }));
  }

  // Generate a unique ID string.
  uid() {
    return Math.random().toString(36).slice(2, 10);
  }
}

// Polyfill for command/commandfor (Safari)
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.addEventListener('click', e => {
    const btn = e.target.closest('button[commandfor]');
    if (!btn) return;

    const target = document.getElementById(btn.getAttribute('commandfor'));
    if (!target) return;

    const command = btn.getAttribute('command') || 'toggle';

    if (target instanceof HTMLDialogElement) {
      if (command === 'show-modal') target.showModal();
      else if (command === 'close') target.close();
      else target.open ? target.close() : target.showModal();
    }
  });
}

// Shim to prevent dialog backdrop clicks from bleeding to the element below
// the click on touch devices.
document.addEventListener('touchstart', e => {
  if (e.target instanceof HTMLDialogElement) {
    e.preventDefault();
    e.target.close();
  }
}, { passive: false });

// --- src/js/tabs.js
/**
 * oat - Tabs Component
 * Provides keyboard navigation and ARIA state management.
 *
 * Usage:
 * <ot-tabs>
 *   <div role="tablist">
 *     <button role="tab">Tab 1</button>
 *     <button role="tab">Tab 2</button>
 *   </div>
 *   <div role="tabpanel">Content 1</div>
 *   <div role="tabpanel">Content 2</div>
 * </ot-tabs>
 *
 * Add data-anchor="key" to deep link the active tab's id in the URL's #anchor.
 */


class OtTabs extends OtBase {
  #tabs = [];
  #panels = [];
  #anchor;
  #ids = [];

  init() {
    const tablist = this.querySelector(':scope > [role="tablist"]');
    this.#tabs = tablist ? [...tablist.querySelectorAll('[role="tab"]')] : [];
    this.#panels = [...this.querySelectorAll(':scope > [role="tabpanel"]')];

    if (this.#tabs.length === 0 || this.#panels.length === 0) {
      console.warn('ot-tabs: Missing tab or tabpanel elements');
      return;
    }

    // data-anchor="tab" deep-links the active tab's id in the URL's #anchor.
    this.#anchor = this.dataset.anchor;

    this.#tabs.forEach((tab, i) => {
      const panel = this.#panels[i];
      if (!panel) return;

      this.#ids[i] = tab.id || '';
      tab.id ||= `ot-tab-${this.uid()}`;
      panel.id ||= `ot-panel-${this.uid()}`;
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
    });

    tablist.addEventListener('click', this);
    tablist.addEventListener('keydown', this);
    if (this.#anchor) window.addEventListener('hashchange', this);

    // Select from the hash, else the marked tab, else the first.
    const marked = this.#tabs.findIndex(t => t.ariaSelected === 'true');
    const fromHash = this.#hashIndex();
    this.#activate(Math.max(0, fromHash >= 0 ? fromHash : marked), false);
  }

  cleanup() {
    window.removeEventListener('hashchange', this);
  }

  onclick(e) {
    const index = this.#tabs.indexOf(e.target.closest('[role="tab"]'));
    if (index >= 0) this.#activate(index);
  }

  onkeydown(e) {
    if (!e.target.closest('[role="tab"]')) return;

    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const next = this.keyNav(e, this.activeIndex, this.#tabs.length, rtl ? 'ArrowRight' : 'ArrowLeft', rtl ? 'ArrowLeft' : 'ArrowRight', true);
    if (next >= 0) {
      this.#activate(next);
      this.#tabs[next].focus();
    }
  }

  onhashchange() {
    const idx = this.#hashIndex();
    if (idx >= 0) this.#activate(idx, false);
  }

  #activate(idx, syncHash = true) {
    this.#tabs.forEach((tab, i) => {
      const isActive = i === idx;
      tab.ariaSelected = String(isActive);
      tab.tabIndex = isActive ? 0 : -1;
    });
    this.#panels.forEach((panel, i) => panel.hidden = i !== idx);

    if (syncHash) this.#syncHash(idx);
    this.emit('ot-tab-change', { index: idx, tab: this.#tabs[idx] });
  }

  // Index of the tab whose id is in the hash, or return -1.
  #hashIndex() {
    const id = this.#anchor && new URLSearchParams(location.hash.slice(1)).get(this.#anchor);
    return id ? this.#ids.indexOf(id) : -1;
  }

  // Set the active tab's id in the URL hash under the anchor key, preserving any other eys.
  #syncHash(idx) {
    if (!this.#anchor) return;

    const params = new URLSearchParams(location.hash.slice(1));
    params.set(this.#anchor, this.#ids[idx]);
    for (const [k, v] of [...params]) {
      if (!v) params.delete(k);
    }

    const hash = params.toString();
    history.replaceState(null, '', hash ? `#${hash}` : location.pathname + location.search);
  }

  get activeIndex() {
    return this.#tabs.findIndex(t => t.ariaSelected === 'true');
  }

  set activeIndex(value) {
    if (value >= 0 && value < this.#tabs.length) {
      this.#activate(value);
    }
  }
}

customElements.define('ot-tabs', OtTabs);

// --- src/js/dropdown.js
/**
 * oat - Dropdown Component
 * Provides positioning, keyboard navigation, and ARIA state management.
 *
 * Usage:
 * <ot-dropdown>
 *   <button popovertarget="menu-id">Options</button>
 *   <menu popover id="menu-id">
 *     <button role="menuitem">Item 1</button>
 *     <button role="menuitem">Item 2</button>
 *   </menu>
 * </ot-dropdown>
 */


class OtDropdown extends OtBase {
  #menu;
  #trigger;
  #position;
  #items;

  init() {
    this.#menu = this.querySelector('[popover]');
    this.#trigger = this.querySelector('[popovertarget]');

    if (!this.#menu || !this.#trigger) return;

    this.#menu.addEventListener('toggle', this);
    this.#menu.addEventListener('keydown', this);

    this.#position = () => {
      // Position has to be calculated and applied manually because
      // popover positioning is like fixed, relative to the window.
      const r = this.#trigger.getBoundingClientRect();
      const m = { width: this.#menu.offsetWidth, height: this.#menu.offsetHeight };

      // Flip if menu overflows viewport.
      this.#menu.style.top = `${r.bottom + m.height > window.innerHeight ? r.top - m.height : r.bottom}px`;
      this.#menu.style.left = `${r.left + m.width > window.innerWidth ? r.right - m.width : r.left}px`;
    };
  }

  ontoggle(e) {
    if (e.newState === 'open') {
      this.#position();
      window.addEventListener('scroll', this.#position, true);
      window.addEventListener('resize', this.#position);
      this.#items = [...this.querySelectorAll('[role="menuitem"]')];
      this.#items[0]?.focus();
      this.#trigger.ariaExpanded = 'true';
    } else {
      this.cleanup();
      this.#items = null;
      this.#trigger.ariaExpanded = 'false';
    }
  }

  onkeydown(e) {
    if (!e.target.matches('[role="menuitem"]')) return;

    const idx = this.#items.indexOf(e.target);
    const next = this.keyNav(e, idx, this.#items.length, 'ArrowUp', 'ArrowDown', true);
    if (next >= 0) this.#items[next].focus();
  }

  cleanup() {
    window.removeEventListener('scroll', this.#position, true);
    window.removeEventListener('resize', this.#position);
  }
}

customElements.define('ot-dropdown', OtDropdown);

// --- src/js/upload.js
/**
 * File upload component
 * Wraps a native file input. Selected files render as removable badges in the
 * optional [data-files] element.
 *
 * Usage:
 * <ot-upload>
 *   <input type="file" name="files" multiple accept="image/*" hidden />
 *   <button type="button">Choose files</button>
 *   <div data-files><small data-hint>Drop files here or click to choose</small></div>
 * </ot-upload>
 *
 * Events:
 *   change             - the native input's change event bubbles up on both
 *                        picker selection and drop/removal.
 */


class OtUpload extends OtBase {
  #input;
  #out;
  #empty;

  init() {
    this.#input = this.querySelector('input[type="file"]');
    if (!this.#input) return;

    this.#out = this.querySelector('[data-files]');
    this.#empty = this.#out ? [...this.#out.childNodes] : [];

    this.classList.add('card', 'vstack', 'align-center');
    this.#out?.classList.add('hstack', 'justify-center');

    for (const e of ['click', 'dragover', 'dragleave', 'drop', 'change']) this.addEventListener(e, this);
  }

  // Click a badge's 'x' to remove the file.
  onclick(e) {
    if (this.#input.disabled) return;

    const x = e.target.closest('button');
    if (x && this.#out?.contains(x)) {
      return this.#set([...this.#input.files].filter((_, i) => i !== [...this.#out.children].indexOf(x.parentElement)));
    }

    if (e.target !== this.#input) this.#input.click();
  }

  ondragover(e) {
    if (this.#input.disabled) return;

    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    this.toggleAttribute('data-drag', true);
  }

  ondragleave(e) {
    if (!this.contains(e.relatedTarget)) this.removeAttribute('data-drag');
  }

  ondrop(e) {
    if (this.#input.disabled) return;

    e.preventDefault();
    this.removeAttribute('data-drag');
    this.#set([...e.dataTransfer.files].slice(0, this.#input.multiple ? Infinity : 1));
  }

  // Triggered by the picker #set().
  onchange() {
    if (!this.#out) return;

    const badges = [...this.#input.files].map(f => {
      const b = document.createElement('span');
      b.className = 'badge';
      b.dataset.variant = 'secondary';
      b.textContent = f.name;

      const x = document.createElement('button');
      x.type = 'button';
      x.ariaLabel = `Remove ${f.name}`;
      x.textContent = '×';
      b.append(x);
      return b;
    });

    this.#out.replaceChildren(...(badges.length ? badges : this.#empty));
  }

  // Set the input's files and fire the native change event.
  #set(files) {
    const dt = new DataTransfer();
    files.forEach(f => dt.items.add(f));
    this.#input.files = dt.files;
    this.#input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

customElements.define('ot-upload', OtUpload);

// --- src/js/tooltip.js
/**
 * oat - Tooltip
 * Converts title attributes to a popover tooltip.
 */
if ('showPopover' in HTMLElement.prototype) {
  const tip = document.createElement('span');
  tip.className = 'ot-tooltip';
  tip.popover = 'manual';
  tip.ariaHidden = 'true';
  let target;

  const hide = () => {
    if (target) tip.hidePopover();
    target = null;
  };

  const update = e => {
    const node = e.type.endsWith('out') ? e.relatedTarget : e.target;
    const el = node?.closest?.('[title], [data-tooltip]');
    if (!el && target?.matches(':hover, :focus-visible')) return;
    if (el === target) return;
    hide();

    if (!el) return;

    const title = el.getAttribute('title');
    if (title) {
      el.dataset.tooltip = title;
      const attr = el.textContent.trim() || el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby') ? 'aria-description' : 'aria-label';
      el.hasAttribute(attr) || el.setAttribute(attr, title);
      el.removeAttribute('title');
    }

    if (!el.dataset.tooltip) return;

    target = el;
    const rect = el.getBoundingClientRect();
    for (const key of ['left', 'top', 'width', 'height']) tip.style[key] = `${rect[key]}px`;
    tip.dataset.tooltip = el.dataset.tooltip;
    tip.dataset.tooltipPlacement = el.dataset.tooltipPlacement || 'top';
    el.after(tip);
    tip.showPopover();
  };

  for (const type of ['mouseover', 'mouseout', 'focusin', 'focusout']) document.addEventListener(type, update);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);
}

// --- src/js/sidebar.js
/**
 * Sidebar toggle handler
 * Toggles data-sidebar-open on layout when toggle button is clicked
 */
document.addEventListener('click', (e) => {
  const toggle = e.target.closest('[data-sidebar-toggle]');
  if (toggle) {
    const layout = toggle.closest('[data-sidebar-layout]');
    layout?.toggleAttribute('data-sidebar-open');
    return;
  }

  // Dismiss sidebar when clicking outside (when sidebar is not an overlay).
  if (!e.target.closest('[data-sidebar]')) {
    const layout = document.querySelector('[data-sidebar-layout][data-sidebar-open]');
    // Hardcode breakpoint (for now) as there's no way to use a CSS variable in
    // the @media{} query which could've been picked up here.
    if (layout && window.matchMedia('(max-width: 768px)').matches) {
      layout.removeAttribute('data-sidebar-open');
    }
  }
});

// --- src/js/taginput.js
/**
 * oat - TagInput Component
 * Uses a native <input> to manage a list of tags and a native <datalist> for optional autocomplete.
 * Type a word and press Enter or comma to turn it into a tag.
 *
 * Usage:
 * <ot-taginput value="apple, mango"><input placeholder="Add tags ..." maxlength="20" /></ot-taginput>
 *
 * Attributes:
 *   value              - comma-separated initial tags
 *   disabled           - disables input like a native <input>
 *
 * Properties:
 *   .value             - read/write array of tags. Each tag is a string, or an
 *                        object whose toString() returns its display text, or a DOM node.
 *   .disabled          - read/write boolean for the `disabled` attrib.
 *   .add(value)        - add a string or object tag, emitting `input`.
 *
 * Events:
 *   input              - dispatched (bubbles) when a tag is added or removed.
 *                        detail = the current array of tags (strings and/or objects)
 */


const h = t => document.createElement(t);

// Return the label to display based on object type. String types are trimmed.
const label = v => (v instanceof Node ? v.textContent ?? '' : String(v)).trim();

class OtTaginput extends OtBase {
  static observedAttributes = ['disabled'];

  // Maps owned badge elements to their string or object values.
  #data = new WeakMap();

  init() {
    this.input = this.querySelector('input');
    if (!this.input) return;

    if (!this.input.readOnly) {
      this.addEventListener('keydown', this);
      this.input.addEventListener('input', e => {
        e.stopPropagation();

        const val = this.input.value;
        const list = this.input.list;
        const picked = list && (e.inputType === 'insertReplacementText' || val.length - (this.prev || '').length > 1);
        this.prev = val;

        if (picked) {
          // A picked <option> may carry an object via `option.data`.
          const opt = [...list.options].find(o => o.value === val);
          if (opt) return requestAnimationFrame(() => this.add(opt.data ?? val));
        }
      });

      this.input.addEventListener('change', e => e.stopPropagation());
      this.input.addEventListener('focus', this);
      this.addEventListener('click', this);
    }

    const val = this.getAttribute('value');
    if (val) this.value = [val];

    this.attributeChangedCallback();
  }

  attributeChangedCallback() {
    if (this.input) this.input.disabled = this.disabled;
    this.setAttribute('aria-disabled', this.disabled);
  }


  get disabled() {
    return this.hasAttribute('disabled');
  }

  set disabled(v) {
    this.toggleAttribute('disabled', !!v);
  }

  // Enter / comma triggers tag addition, backspace removes the last tag.
  onkeydown(e) {
    if (e.target !== this.input || e.defaultPrevented || e.isComposing) return;

    if (e.key === 'Backspace' && !this.input.value) {
      return this.remove(this.input.previousElementSibling);
    }

    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      this.add(this.input.value);
    }
  }

  // On focus, re-run the autocomplete handler.
  onfocus() {
    if (!this.input.list) return;

    this.input.dispatchEvent(new Event('input', { bubbles: true }));

    // Skip the click that originated and show the datalist in the next frame.
    // Without this, for whatever reason, browsers don't seem to render the datalist!
    requestAnimationFrame(() => {
      try {
        this.input.showPicker();
      } catch { }
    });
  }

  // Click a tag's 'x' to remove it.
  onclick(e) {
    if (this.disabled) return;

    const x = e.target.closest('button');
    if (x && this.#data.has(x.parentElement)) this.remove(x.parentElement);
    else if (e.target === this || this.#data.has(e.target)) this.input.focus();
  }

  // Render DOM nodes directly while strings and other objects are converted to text.
  add(v, silent) {
    const text = label(v);
    const value = v && typeof v === 'object' ? v : text;
    if (!text || this.value.some(x => x === value)) {
      return;
    }

    // Render the tag as an oat 'badge'.
    const t = h('span');
    t.className = 'badge';
    t.dataset.variant = 'secondary';
    if (v instanceof Node) {
      t.appendChild(v);
    } else {
      t.textContent = text;
    }
    this.#data.set(t, value);

    if (!this.input.readOnly) {
      // Append the 'x' button.
      const x = h('button');
      x.type = 'button';
      x.ariaLabel = `Remove ${text}`;
      x.textContent = '×';
      t.appendChild(x);

      this.insertBefore(t, this.input);
      this.input.value = this.prev = '';
      this.input.list?.replaceChildren();
    } else {
      this.insertBefore(t, this.input);
    }

    if (!silent) this.emit('input', this.value);
  }

  // `el` is a tag element.
  remove(el) {
    if (!this.#data.has(el) || el.parentElement !== this) return;

    el.remove();
    this.emit('input', this.value);
  }

  get value() {
    return [...this.children].filter(t => this.#data.has(t)).map(t => this.#data.get(t));
  }

  // Set tag values. Each may be a string (comma-splittable) or a rich object.
  set value(tags) {
    this.input ??= this.querySelector('input');

    [...this.children].filter(t => this.#data.has(t)).forEach(t => t.remove());

    (Array.isArray(tags) ? tags : []).forEach(t => {
      if (typeof t === 'string') {
        t.split(',').forEach(v => this.add(v, true));
      } else {
        this.add(t, true);
      }
    });
  }
}

customElements.define('ot-taginput', OtTaginput);

// --- src/js/toast.js
/**
 * oat - Toast Notifications
 *
 * Usage:
 *   ot.toast('Saved!')
 *   ot.toast('Action completed successfully', 'All good')
 *   ot.toast('Operation completed.', 'Success', { variant: 'success' })
 *   ot.toast('Something went wrong.', 'Error', { variant: 'danger', placement: 'bottom-center' })
 *
 *   // Custom markup
 *   ot.toast.el(element)
 *   ot.toast.el(element, { duration: 4000, placement: 'bottom-center' })
 *   ot.toast.el(document.querySelector('#my-template'))
 */

const toasts = {};

function _get(placement) {
  if (!toasts[placement]) {
    const el = document.createElement('div');
    el.className = 'toast-container';
    el.setAttribute('popover', 'manual');
    el.setAttribute('data-placement', placement);
    document.body.appendChild(el);
    toasts[placement] = el;
  }

  return toasts[placement];
}

function _show(el, options = {}) {
  const { placement = 'top-right', duration = 4000 } = options;
  const p = _get(placement);

  el.classList.add('toast');

  let timeout;
  const start = () => {
    if (duration > 0) {
      timeout = setTimeout(() => _remove(el, p), duration);
    }
  };

  // Pause on hover.
  el.onmouseenter = () => clearTimeout(timeout);
  el.onmouseleave = start;

  // Show with animation.
  el.setAttribute('data-entering', '');
  p.appendChild(el);
  p.showPopover();

  // Double RAF to compute styles before transition starts.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.removeAttribute('data-entering');
    });
  });

  start();
  return el;
}

function _remove(el, container) {
  // Ignore if already in the process of exiting.
  if (el.hasAttribute('data-exiting')) {
    return;
  }
  el.setAttribute('data-exiting', '');

  const cleanup = () => {
    el.remove();
    if (!container.children.length) {
      container.hidePopover();
    }
  };

  el.addEventListener('transitionend', cleanup, { once: true });

  // Couldn't confirm what unit this actually returns across browsers, so
  // assume that it could be ms or s. Also, setTimeout() is required because
  // there's no guarantee that the `transitionend` event will always fire,
  // eg: clients that disable animations.
  const t = getComputedStyle(el).getPropertyValue('--transition').trim();
  const val = parseFloat(t);
  const ms = t.endsWith('ms') ? val : val * 1000;
  setTimeout(cleanup, ms);
}

// Show a text toast.
function toast(message, title, options = {}) {
  const { variant = 'info', ...rest } = options;

  const el = document.createElement('output');
  el.setAttribute('data-variant', variant);

  if (title) {
    const titleEl = document.createElement('h6');
    titleEl.className = 'toast-title';
    titleEl.textContent = title;
    el.appendChild(titleEl);
  }

  const msgEl = document.createElement('div');
  msgEl.className = 'toast-message';
  msgEl.textContent = message;
  el.appendChild(msgEl);

  return _show(el, rest);
}

// Element-based toast.
function toastEl(el, options = {}) {
  let t;

  if (el instanceof HTMLTemplateElement) {
    t = el.content.firstElementChild?.cloneNode(true);
  } else if (el) {
    t = el.cloneNode(true);
  }

  if (!t) {
    return;
  }

  t.removeAttribute('id');

  return _show(t, options);
}

// Clear all toasts, or only those of the given placement.
function toastClear(placement) {
  (placement ? [toasts[placement]] : Object.values(toasts)).forEach(c => {
    if (!c) return;
    c.innerHTML = '';
    c.hidePopover();
  });
}

// --- src/js/index.js

// Register the global window.ot.* APIs.
const ot = window.ot || (window.ot = {});
ot.toast = toast;
ot.toast.el = toastEl;
ot.toast.clear = toastClear;


})();
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&!a.getAttribute('href').startsWith('#'))e.preventDefault()});document.addEventListener('submit',e=>{if(e.target.method!=='dialog')e.preventDefault()});


  function setDemoTheme(theme) {
    if (theme === 'default') {
      document.documentElement.removeAttribute('data-demo-theme');
    } else {
      document.documentElement.setAttribute('data-demo-theme', theme);
    }
    localStorage.setItem('demo-theme', theme);
    // document.getElementById('theme-menu').hidePopover();
  }
  setDemoTheme(localStorage.getItem('demo-theme') || 'default');
