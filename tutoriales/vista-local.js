// Sin un origen HTTP, YouTube no recibe el Referer y rechaza el reproductor (153).
if (location.protocol !== 'https:' && location.protocol !== 'http:') {
  const player = document.querySelector('figure iframe');
  const preview = document.querySelector('figcaption a').cloneNode(false);
  const image = document.createElement('img');
  image.src = player.dataset.poster;
  image.alt = player.title;
  preview.className = 'youtube-preview';
  preview.append(image);
  player.replaceWith(preview);
}
