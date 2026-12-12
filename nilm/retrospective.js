// Keep ordinary YouTube links for readers without JavaScript and for new tabs.
(() => {
  const media = document.querySelector('.film-media');
  const player = media.querySelector('.film-player');
  const image = player.querySelector('img');
  const preview = player.querySelector('a');
  const video = new URL(preview.href).searchParams.get('v');
  const title = document.getElementById('film-title').textContent;

  function checkThumbnail() {
    if (image.naturalWidth > 120) return;
    if (image.src.endsWith('maxresdefault.jpg')) {
      image.src = image.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
    } else {
      image.hidden = true;
    }
  }
  image.addEventListener('error', checkThumbnail);
  image.addEventListener('load', checkThumbnail);
  if (image.complete) checkThumbnail();

  // Only load a YouTube player when a reader chooses to play the talk.
  media.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (location.protocol === 'file:' || !link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const start = new URL(link.href).searchParams.get('t');
    const src = new URL('https://www.youtube-nocookie.com/embed/' + video);
    src.searchParams.set('autoplay', '1');
    src.searchParams.set('rel', '0');
    if (start) src.searchParams.set('start', start);
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = src.href;
    event.preventDefault();
    player.replaceChildren(frame);
    frame.focus({preventScroll:true});
    player.scrollIntoView({block:'nearest'});
  });
})();
