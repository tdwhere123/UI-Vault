(() => {
  'use strict';
  const owned = [];
  let stopped = false;
  function listen(el, type, fn) {
    const wrapped = (event) => { if (!stopped) fn(event); };
    el.addEventListener(type, wrapped);
    owned.push(() => el.removeEventListener(type, wrapped));
  }
  function dispose() {
    if (stopped) return;
    stopped = true;
    owned.splice(0).forEach((fn) => fn());
  }
  listen(window, 'atlas:dispose', dispose);
  listen(window, 'pagehide', dispose);
  
// Submit feedback inside the allow-scripts-only sandbox: native submission stays blocked, and the visitor sees a local demo status instead of nothing. No data leaves the preview.
const submitStatus=(form,text)=>{let note=form.parentElement.querySelector(':scope > .atlas-submit-status');if(!note){note=document.createElement('p');note.className='atlas-submit-status';note.setAttribute('role','status');note.setAttribute('aria-live','polite');note.style.cssText='margin:12px 0 0;padding:8px 10px;border:2px solid currentColor;font:bold 14px/1.4 inherit;background:#fff;color:#000';form.after(note);}note.textContent=text;};
const submitMessage=form=>{const email=form.querySelector('input[type=email]');if(email&&!email.checkValidity())return '请输入有效的邮箱地址（演示，不会发送）。';return '演示提交已收到'+(email&&email.value?'：'+email.value:'')+'。这是本地预览，不会发送或保存任何数据。';};
  listen(document, 'submit', (event) => {
    event.preventDefault();
    const form = event.target;
    if (form && form.matches && form.matches('form')) submitStatus(form, submitMessage(form));
  });
  // Invalid required fields stop the submit event before it fires, so the click on the submit control gives the feedback.
  listen(document, 'click', (event) => {
    const btn = event.target && event.target.closest && event.target.closest('button, input[type=submit]');
    const form = btn && btn.form;
    if (form && (btn.type === 'submit')) { event.preventDefault(); submitStatus(form, submitMessage(form)); }
  });
  listen(document, 'click', (event) => {
    const link = event.target && event.target.closest && event.target.closest('a[href]');
    if (link) event.preventDefault();
  });
})();
