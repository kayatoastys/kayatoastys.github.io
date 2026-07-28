(function () {
  // Hero boot-line typing effect
  const bootline = document.getElementById('bootline');
  const bootText = 'welcome — glad you stopped by';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (bootline) {
    if (reduced) {
      bootline.textContent = bootText;
    } else {
      let i = 0;
      (function type() {
        bootline.textContent = bootText.slice(0, i);
        i++;
        if (i <= bootText.length) requestAnimationFrame(() => setTimeout(type, 28));
      })();
    }
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.section, .hero');
  revealEls.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Footer meta
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const deployDate = document.getElementById('deployDate');
  if (deployDate) {
    deployDate.textContent = new Date().toISOString().slice(0, 10);
  }
})();
