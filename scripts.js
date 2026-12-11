const clips = document.querySelectorAll('video[data-ambient]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateToggle(video) {
  const button = video.parentElement.querySelector('[data-video-toggle]');
  if (!button) return;
  const paused = video.paused;
  button.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
  const subject = video.getAttribute('aria-label') || 'video';
  button.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} ${subject}`);
  if (video.parentElement.classList.contains('walking-clip')) {
    video.parentElement.classList.toggle('is-paused', paused);
  }
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const video = entry.target;
    if (entry.isIntersecting && !reduceMotion.matches && video.dataset.userPaused !== 'true') {
      video.play().catch(() => updateToggle(video));
    } else {
      video.pause();
    }
    updateToggle(video);
  }
}, { threshold: 0.25 });

for (const video of clips) {
  video.muted = true;
  video.addEventListener('play', () => updateToggle(video));
  video.addEventListener('pause', () => updateToggle(video));
  video.parentElement.querySelector('[data-video-toggle]').addEventListener('click', () => {
    if (video.paused) {
      video.dataset.userPaused = 'false';
      video.play().catch(() => updateToggle(video));
    } else {
      video.dataset.userPaused = 'true';
      video.pause();
    }
    updateToggle(video);
  });
  if (reduceMotion.matches) video.pause();
  observer.observe(video);
  updateToggle(video);
}
