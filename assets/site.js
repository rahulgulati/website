// Load the YouTube player only when someone presses play.
document.querySelectorAll('[data-video]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1';
    frame.title = link.getAttribute('aria-label').replace(/^Play /, '');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(frame);
    frame.focus();
  });
});

// Ask for the captcha before sending. Web3Forms enforces it on its side too.
var form = document.querySelector('#contact form');
if (form) form.addEventListener('submit', function (event) {
  var answer = form.querySelector('[name="h-captcha-response"]');
  if (answer && answer.value) return;
  event.preventDefault();
  form.querySelector('.error').textContent = answer
    ? 'Please complete the captcha, then send again.'
    : 'The captcha did not load. Check your connection or ad blocker, then reload the page.';
});
