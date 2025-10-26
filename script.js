const statCards = document.querySelectorAll('.stat-card');
const statContainer = document.querySelector('.stat-scroll-container');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  statCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerBottom && rect.right > 0) {
      card.classList.add('visible');
    }
  });
};

const showScrollHint = () => {
  if (statContainer.scrollWidth > statContainer.clientWidth) {
    statContainer.classList.add('show-scroll-hint');
  }
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  revealOnScroll();
  showScrollHint();
});