const track = document.getElementById('sliderTrack');
const thumb = document.getElementById('sliderThumb');
const valueLabel = document.getElementById('sliderValue');

let isDragging = false;

thumb.addEventListener('mousedown', (e) => {
  isDragging = true;
  document.body.style.userSelect = 'none';
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  document.body.style.userSelect = '';
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  const trackRect = track.getBoundingClientRect();
  let newLeft = e.clientX - trackRect.left;

  newLeft = Math.max(0, Math.min(newLeft, trackRect.width));

  thumb.style.left = `${newLeft}px`;

  const percentage = Math.round((newLeft / trackRect.width) * 100);
  valueLabel.textContent = `Значение: ${percentage}`;
});
