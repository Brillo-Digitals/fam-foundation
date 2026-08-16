
(function(){
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector('.fam-nav-toggle');
  var links  = document.querySelector('.fam-nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('fam-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ links.classList.remove('fam-open'); });
    });
  }

  /* ---------- Scroll reveal (progressive enhancement) ----------
     Elements are visible by default via CSS. Only once we know JS
     and IntersectionObserver both work do we add "fam-pre" to hide
     them ahead of their reveal animation. This guarantees content
     is never stuck invisible if a script is blocked or fails. */
  var reveals = document.querySelectorAll('.fam-reveal');
  if(reveals.length && 'IntersectionObserver' in window){
    reveals.forEach(function(el){ el.classList.add('fam-pre'); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.remove('fam-pre');
          entry.target.classList.add('fam-inview');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    reveals.forEach(function(el){ io.observe(el); });
  }

  /* ---------- Donation amount selector ---------- */
  var amountBtns = document.querySelectorAll('.fam-amount-btn');
  var customInput = document.querySelector('.fam-custom-amount input');
  if(amountBtns.length){
    amountBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        amountBtns.forEach(function(b){ b.classList.remove('fam-active'); });
        btn.classList.add('fam-active');
        if(customInput){ customInput.value = ''; }
      });
    });
  }
  if(customInput){
    customInput.addEventListener('input', function(){
      amountBtns.forEach(function(b){ b.classList.remove('fam-active'); });
    });
  }

  /* ---------- One-time / Monthly toggle ---------- */
  var freqBtns = document.querySelectorAll('.fam-donate-toggle button');
  if(freqBtns.length){
    freqBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        freqBtns.forEach(function(b){ b.classList.remove('fam-active'); });
        btn.classList.add('fam-active');
      });
    });
  }

  /* ---------- Donate button placeholder ---------- */
  var donateSubmit = document.querySelector('.fam-donate-box .fam-btn-donate');
  if(donateSubmit){
    donateSubmit.addEventListener('click', function(e){
      e.preventDefault();
      alert('This is a design prototype. Connect your payment processor (e.g. Stripe, PayPal Giving Fund, or Givebutter) to activate real donations. See the implementation guide for details.');
    });
  }

  /* ---------- Static forms: prevent submission in prototype ---------- */
  document.querySelectorAll('.fam-form, .fam-newsletter-form').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var msg = form.querySelector('.fam-form-success');
      if(!msg){
        msg = document.createElement('p');
        msg.className = 'fam-form-success';
        msg.style.cssText = 'margin-top:14px;font-weight:700;color:#5A237A;';
        form.appendChild(msg);
      }
      msg.textContent = 'Thank you. This form is a visual prototype. Connect it to your email service or form handler (e.g. Google Forms, Formspree) to receive submissions.';
    });
  });

  /* ---------- Active nav link highlighting ---------- */
  var here = (window.location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.fam-nav-links a').forEach(function(a){
    var href = a.getAttribute('href');
    if(href === here || (here === '' && href === 'index.html')){
      a.classList.add('fam-active');
    }
  });

})();
