/* ZAN × DATAISEC content layer — keeps the supplied page structure/animation. */
window.addEventListener('load', () => {
  const set = (selector, values) => document.querySelectorAll(selector).forEach((el, i) => {
    if (values[i]) el.textContent = values[i];
  });
  set('.nav-item', ['專案介紹', '產學合作', '專案成果', '團隊成員']);
  const navTargets = ['#about', '#flight', '#benefits', '#global'];
  document.querySelectorAll('.nav-item').forEach((el, i) => {
    if (navTargets[i]) el.setAttribute('href', navTargets[i]);
  });
  document.querySelectorAll('.nav-item').forEach(el => {
    const label = el.textContent.trim();
    el.setAttribute('aria-label', label);
    el.innerHTML = `<div class="nav-item_label"><div hover="text" class="t7 text-dark hover">${label}</div><div hover="text" class="t7 text-dark is-2 hover">${label}</div></div><div class="nav-item_bg"><div hover="bg" class="nav-item_bg_hover"></div></div>`;
  });
  document.querySelectorAll('.link-logo').forEach(el => el.setAttribute('href', '#hero'));
  document.querySelectorAll('h1').forEach((el) => {
    el.innerHTML = 'DAM+<br>PROJECT';
  });
  set('h2', [
    '產學合作',
    '產學合作',
    '產學合作',
    '專案成果',
    '合作航程',
    '團隊成員',
    '我們學到的'
  ]);
  set('h3', [
    '我們與智安數據科技合作的專案是什麼？',
    '我們是如何跨域產學合作？',
    '市場調查到產品雛形的完整過程',
    '跨越市場、設計、商業與技術的合作成果',
    '由七個不同角色組成的跨域合作團隊'
  ]);
  set('p', [
    'ZAN 跨域整合團隊與數據智安科技產學合作，以 DAM+ 上雲服務為主題，整合市場研究、使用者分析、商業規劃、UI／UX、雲端架構與資料保護成果。',
    'DAM+ 是智安數據科技所開發的資料庫活動監控系統，具備資料庫、異常偵測、告警、報表與法規管理等功能。',
    '團隊持續與企業導師進行會議與成果討論，依據企業回饋調整研究方向、介面內容與技術規劃。',
    '市場研究、使用者需求分析、SaaS 商業模式、UI／UX、雲端架構、資料去識別化與行銷推廣，最終整合為完整產品提案。',
    '我們是 ZAN 跨域整合團隊。透過跨域分工與企業協作，完成 DAM+ SaaS 上雲服務的完整產品規劃雛形。',
    '從企業的需求出發，經過市場研究、分析、協作與多次修正，我們完成了一段跨域合作旅程。'
  ]);
  document.querySelectorAll('a,button').forEach(el => {
    const t = el.textContent.replace(/\s+/g, ' ').trim();
    if (/\+971|info@jeskojets|Private Travel/i.test(t)) el.remove();
  });
  document.querySelectorAll('#hero p').forEach(el => {
    if (/Every flight|DAM\+ 是智安數據科技/.test(el.textContent)) el.remove();
  });
  document.querySelectorAll('#hero .hero-s_bot_desc_w').forEach(el => el.remove());
  document.querySelectorAll('#hero .hero-s_bot_desc .line-divider-w').forEach(el => el.remove());
  document.querySelectorAll('#hero .hero-s_bot_desc_title').forEach(el => {
    el.innerHTML = '<div class="zan-hero-note zan-project-note"><strong>ZAN × DATAISEC</strong><div class="zan-hero-copy">世新大學資訊傳播學系<br>DAM+ 上雲服務產學合作專案</div></div>';
  });
  document.querySelectorAll('.header_logo').forEach(el => {
    el.innerHTML = '<a class="link-logo" href="#hero" aria-label="ZAN × DATAISEC"><span class="zan-logo-text">ZAN <i>×</i> DATAISEC</span></a>';
  });
  document.querySelectorAll('.zan-journey-cta').forEach(el => el.remove());
  document.querySelectorAll('.btn-cta').forEach(el => {
    el.setAttribute('href', '#about');
    el.removeAttribute('pop-up-open');
    el.querySelectorAll('.t7').forEach(label => {
      label.textContent = '開始這段航程';
      label.setAttribute('aria-label', '開始這段航程');
    });
  });
  const style = document.createElement('style');
  style.textContent = '.zan-logo-text{display:block;color:inherit;font:300 clamp(15px,1.45vw,22px)/1 "Eurostile Extended","Microgramma D Extended","Arial Rounded MT Bold",Arial,sans-serif;letter-spacing:.08em;white-space:nowrap;transform:scaleY(.72);transform-origin:center}.zan-logo-text i{font-family:inherit;font-weight:300;font-style:normal}.header_nav .nav-item .t7{font-size:clamp(15px,1.08vw,19px)!important}.hero-s_title-l h1{position:relative;top:clamp(14px,1.8vw,30px)}#hero .hero-s_bot_desc{display:block!important}.hero-s_bot_desc_title{width:clamp(260px,26vw,390px)!important;border:0!important;background:none!important}.hero-s_bot_desc_title::before,.hero-s_bot_desc_title::after{display:none!important;content:none!important}.zan-hero-note{position:relative;top:clamp(18px,2.2vw,38px);color:#f8f6f0!important;max-width:390px!important;overflow-wrap:anywhere}.zan-hero-note,.zan-hero-note *{border:0!important;box-shadow:none!important;text-decoration:none!important}.zan-hero-note::before,.zan-hero-note::after,.zan-hero-note *::before,.zan-hero-note *::after{display:none!important;content:none!important}.zan-hero-note strong{display:block!important;font:700 clamp(26px,2.5vw,42px)/1.08 Arial,sans-serif!important;letter-spacing:-.055em!important;white-space:normal!important}.zan-project-note strong{font:600 clamp(19px,1.55vw,27px)/1.15 Arial,sans-serif!important;letter-spacing:.055em!important}.zan-hero-copy{display:block!important;margin-top:17px!important;color:rgba(255,255,255,.82)!important;font:400 clamp(13px,1vw,17px)/1.7 Arial,sans-serif!important;letter-spacing:.015em!important;white-space:normal!important}#hero{position:relative}#hero .zan-journey-cta{position:fixed;z-index:30;left:50%;bottom:18px;transform:translateX(-50%);display:flex;align-items:center;justify-content:space-between;width:220px;height:44px;padding:5px 5px 5px 22px;border-radius:999px;background:linear-gradient(180deg,#e2e2e1,#969795);color:#10141d;font:700 14px/1 Arial,sans-serif;letter-spacing:-.04em;text-decoration:none;box-shadow:0 8px 18px rgba(0,0,0,.2);transition:transform .35s ease,filter .35s ease}#hero .zan-journey-cta:hover{transform:translateX(-50%) translateY(-3px);filter:brightness(1.08)}#hero .zan-journey-cta b{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#10141d;color:#d9d9d5;font:400 15px/1 Arial,sans-serif;transform:rotate(-18deg)}@media(max-width:767px){#hero .zan-journey-cta{bottom:20px;width:210px;height:43px;font-size:14px;padding-left:21px}#hero .zan-journey-cta b{width:33px;height:33px;font-size:15px}}';
  document.head.appendChild(style);
  document.title = 'ZAN × DATAISEC — DAM+ CLOUD JOURNEY';
});
