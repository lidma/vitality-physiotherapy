/* ============================================
   Vitality Physiotherapy — Shared Script
   Runs defensively: each feature only activates
   if its target element exists on the page.
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Gait-cycle walking figure (homepage hero) ---------- */
  const walker = document.getElementById('walker');
  if (walker) {
    const NS = "http://www.w3.org/2000/svg";

    function limb(x1, y1, x2, y2, cls) {
      const l = document.createElementNS(NS, "line");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1);
      l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      l.setAttribute("class", cls || "figure");
      return l;
    }
    function circ(cx, cy, r, cls) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", r);
      c.setAttribute("class", cls || "figure");
      return c;
    }

    const group = document.createElementNS(NS, "g");
    group.setAttribute("transform", "translate(20,0)");

    const head = circ(0, 40, 7);
    const torso = limb(0, 47, 0, 90);
    const armBack = limb(0, 58, -14, 80, "figure accent");
    const armFront = limb(0, 58, 12, 78);
    const legBack = limb(0, 90, -16, 148, "figure accent");
    const legFront = limb(0, 90, 18, 148);

    group.append(torso, armBack, armFront, legBack, legFront, head);
    walker.appendChild(group);

    let x = 0;
    let dir = 1;
    let t = 0;

    function animate() {
      t += 0.045;
      x += dir * 1.4;
      if (x > 330) { dir = -1; }
      if (x < 0) { dir = 1; }

      const swing = Math.sin(t) * 16;
      legFront.setAttribute("x2", 18 + swing);
      legBack.setAttribute("x2", -16 - swing);
      armFront.setAttribute("x2", 12 - swing * 0.6);
      armBack.setAttribute("x2", -14 + swing * 0.6);

      const bob = Math.abs(Math.sin(t)) * 2;
      group.setAttribute("transform", `translate(${20 + x}, ${-bob}) ${dir < 0 ? 'scale(-1,1)' : ''}`);

      requestAnimationFrame(animate);
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animate();
    } else {
      group.setAttribute("transform", "translate(180,0)");
    }
  }

  /* ---------- Contact / booking form (contact page) ---------- */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      bookingForm.style.display = 'none';
      const confirmMsg = document.getElementById('confirmMsg');
      if (confirmMsg) confirmMsg.style.display = 'block';
      return false;
    });
  }

  /* ---------- Hamburger / Mobile Menu Toggle ---------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburgerBtn.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) {
        mobileMenu.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

});