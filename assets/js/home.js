document.addEventListener('DOMContentLoaded', () => {
  const panels = document.querySelectorAll('.panel');
  panels.forEach(panel => {
    panel.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 && !panel.classList.contains('active')) {
        e.preventDefault();
        panels.forEach(p => p.classList.remove('active'));
        panel.classList.add('active');
      }
    });
  });
});
