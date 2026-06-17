/* Less Is More — shared lead-capture component for all tool pages */
(function () {
  'use strict';

  var CSS = [
    '.lim-lead-overlay{position:fixed;inset:0;z-index:9999;background:rgba(44,24,16,.6);',
    'backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);',
    'display:flex;align-items:center;justify-content:center;padding:20px;',
    'animation:limFadeIn .3s ease;}',
    '@keyframes limFadeIn{from{opacity:0}to{opacity:1}}',
    '.lim-lead-box{background:#FFFDF9;border-radius:20px;padding:44px 40px;max-width:440px;',
    'width:100%;text-align:center;position:relative;',
    'box-shadow:0 32px 96px rgba(44,24,16,.3);',
    'animation:limPopIn .42s cubic-bezier(.2,.8,.2,1);}',
    '@keyframes limPopIn{from{transform:scale(.9) translateY(24px);opacity:0}to{transform:none;opacity:1}}',
    '.lim-lead-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;',
    'border:none;background:#EFE8DA;color:#5C3D2E;cursor:pointer;font-size:16px;',
    'display:flex;align-items:center;justify-content:center;transition:background .2s;line-height:1;}',
    '.lim-lead-close:hover{background:#E0D0BB;}',
    '.lim-lead-icon{font-size:40px;margin-bottom:14px;}',
    '.lim-lead-eyebrow{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;',
    'color:#B8892A;margin-bottom:10px;}',
    '.lim-lead-title{font-family:"Cormorant Garamond",Georgia,serif;font-size:30px;font-weight:600;',
    'color:#2C1810;line-height:1.15;margin-bottom:10px;}',
    '.lim-lead-sub{color:#8B6355;font-size:14px;line-height:1.75;margin-bottom:26px;}',
    '.lim-lead-sub strong{color:#2C1810;}',
    '.lim-lead-btn{display:block;padding:15px 28px;background:#B8892A;color:#FFFDF9;',
    'border-radius:50px;text-decoration:none;font-weight:800;font-size:14px;letter-spacing:.02em;',
    'transition:background .2s,transform .2s;margin-bottom:12px;box-shadow:0 4px 20px rgba(184,137,42,.3);}',
    '.lim-lead-btn:hover{background:#5C3D2E;transform:translateY(-1px);}',
    '.lim-lead-or{font-size:11px;color:#B8A098;margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em;}',
    '.lim-lead-alt{font-size:13px;color:#8B6355;}',
    '.lim-lead-alt a{color:#B8892A;font-weight:700;text-decoration:none;}',
    '.lim-lead-alt a:hover{text-decoration:underline;}',
    '@media(max-width:480px){.lim-lead-box{padding:36px 24px;}.lim-lead-title{font-size:26px;}}'
  ].join('');

  if (!document.getElementById('limSharedStyles')) {
    var s = document.createElement('style');
    s.id = 'limSharedStyles';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.showLeadCapture = function () {
    var existing = document.getElementById('limLeadOverlay');
    if (existing) { existing.style.display = 'flex'; return; }

    var overlay = document.createElement('div');
    overlay.className = 'lim-lead-overlay';
    overlay.id = 'limLeadOverlay';
    overlay.innerHTML =
      '<div class="lim-lead-box">' +
        '<button class="lim-lead-close" aria-label="Close" id="limCloseBtn">✕</button>' +
        '<div class="lim-lead-icon">🌟</div>' +
        '<p class="lim-lead-eyebrow">Brought to you free by Less Is More</p>' +
        '<h2 class="lim-lead-title">Need a website like this?</h2>' +
        '<p class="lim-lead-sub">Professional, mobile-ready websites built in 20 minutes.<br><strong>Starting at ₱1,000.</strong> No payment upfront.</p>' +
        '<a href="https://www.facebook.com/share/1F7CRmAGyp/" target="_blank" rel="noopener" class="lim-lead-btn">💬 Let’s talk on Messenger →</a>' +
        '<p class="lim-lead-or">or</p>' +
        '<p class="lim-lead-alt">Email: <a href="mailto:lessizmore.ph@gmail.com">lessizmore.ph@gmail.com</a></p>' +
      '</div>';

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.style.display = 'none';
    });
    document.body.appendChild(overlay);
    document.getElementById('limCloseBtn').addEventListener('click', function () {
      overlay.style.display = 'none';
    });
  };

})();
