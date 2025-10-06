//<script>
//document.addEventListener('DOMContentLoaded', function() {
  // Scope hanya di section Cara Belajar biar nggak konflik
  const cards = document.querySelectorAll('.cara-belajar .card');
  if (!cards.length) return;

  // Fungsi untuk munculin kartu + efek jeda (staggered)
  const reveal = (el, i) => {
    el.style.transitionDelay = (i * 120) + 'ms';
    el.classList.add('show');
  };

  // Kalau browser support IntersectionObserver
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Cari index card untuk delay
          const idx = Array.prototype.indexOf.call(cards, entry.target);
          reveal(entry.target, idx);
          obs.unobserve(entry.target); // animasi sekali saja
        }
      });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
  } else {
    // Fallback: tampilkan semua tanpa observer
    cards.forEach((card, i) => reveal(card, i));
  }
});
</script>
