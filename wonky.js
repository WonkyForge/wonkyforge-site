// Wonky surprises (Mark, 2026-12-06): little things that happen when you
// hover or click. Styles are at the bottom of site.css. Nothing here is
// needed for the page to work, and motion is skipped for people who ask
// their device for less motion.
(function () {
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  var colors = ['#E8592B', '#C2410C', '#1F1D1B', '#F2C14E'];
  function rand(a, b) { return a + Math.random() * (b - a); }

  // Split text into letters so they can move one at a time.
  // Screen readers still read the whole word.
  function split(el) {
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    for (var i = 0; i < text.length; i++) {
      var c = document.createElement('span');
      c.className = 'ch';
      c.setAttribute('aria-hidden', 'true');
      c.style.setProperty('--i', i);
      c.style.setProperty('--r', rand(-18, 18).toFixed(1) + 'deg');
      c.style.setProperty('--y', rand(-4, 4).toFixed(1) + 'px');
      c.textContent = text[i] === ' ' ? ' ' : text[i];
      el.appendChild(c);
    }
  }
  document.querySelectorAll('.wave, .wonky').forEach(split);

  // Each headline word tips its own way.
  document.querySelectorAll('.jiggle .w').forEach(function (w, i) {
    w.style.setProperty('--r', (i % 2 ? 1 : -1) * rand(2, 5).toFixed(1) + 'deg');
  });

  // Replay a CSS animation by toggling its class.
  function replay(el, cls, ms) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  // The period in "problems." gets knocked loose.
  var dot = document.querySelector('.dot');
  if (dot) dot.addEventListener('click', function () { replay(dot, 'drop', 950); });

  // Hero W: click to bonk it. Five quick clicks and it falls over.
  var mark = document.querySelector('.hero-mark');
  if (mark) {
    var svg = mark.querySelector('svg');
    var hits = 0, timer, down = false;
    mark.addEventListener('click', function (e) {
      if (down) return;
      hits++;
      clearTimeout(timer);
      timer = setTimeout(function () { hits = 0; }, 1500);
      if (hits >= 5) {
        hits = 0; down = true;
        svg.classList.remove('bonk');
        svg.classList.add('flop');
        var note = document.createElement('div');
        note.className = 'okay';
        note.textContent = "I'm okay!";
        mark.appendChild(note);
        setTimeout(function () {
          svg.classList.remove('flop'); note.remove(); down = false;
          var r = svg.getBoundingClientRect();
          confetti(r.left + r.width / 2, r.top + r.height / 3, 16);
        }, 2200);
      } else {
        replay(svg, 'bonk', 520);
      }
    });
  }

  // App logos do a full spin when clicked.
  document.querySelectorAll('.app-logo').forEach(function (img) {
    img.addEventListener('click', function () { replay(img, 'spin', 720); });
  });

  // Tool cards lean toward your cursor, just a little.
  if (!calm) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
      });
      card.addEventListener('mouseleave', function () {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }

  // Headings settle into place as you scroll to them.
  var settles = document.querySelectorAll('.settle');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    settles.forEach(function (h) { io.observe(h); });
  } else {
    settles.forEach(function (h) { h.classList.add('in'); });
  }

  // Clicking on an empty spot throws a few tiny sparks.
  var busy = 'a, button, input, textarea, label, select, .hero-mark, .dot, .app-logo';
  document.addEventListener('click', function (e) {
    if (calm || e.target.closest(busy)) return;
    for (var i = 0; i < 5; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';
      s.style.setProperty('--a', (i * 72 + rand(-15, 15)).toFixed(0) + 'deg');
      document.body.appendChild(s);
      setTimeout(s.remove.bind(s), 520);
    }
  });

  // A burst of little bent rods, for wins (like a sent note).
  function confetti(x, y, n) {
    if (calm) return;
    for (var i = 0; i < (n || 22); i++) {
      var b = document.createElement('span');
      b.className = 'bit';
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      b.style.background = colors[i % colors.length];
      var ang = rand(-Math.PI, 0), dist = rand(60, 170);
      b.style.setProperty('--x', (Math.cos(ang) * dist).toFixed(0) + 'px');
      b.style.setProperty('--y', (Math.sin(ang) * dist + 90).toFixed(0) + 'px');
      b.style.setProperty('--rot', rand(-540, 540).toFixed(0) + 'deg');
      document.body.appendChild(b);
      setTimeout(b.remove.bind(b), 1150);
    }
  }
  window.wonkyConfetti = function (el) {
    var r = el.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2);
  };

  // If you wander off to another tab, the page misses you.
  var title = document.title;
  document.addEventListener('visibilitychange', function () {
    document.title = document.hidden ? 'Come back! The W misses you' : title;
  });

  // A hello for anyone who peeks behind the curtain.
  console.log('%cHi! You found the back room of WonkyForge. Thanks for poking around. - Mark',
    'font: 600 14px Inter, sans-serif; color: #C2410C');
})();
