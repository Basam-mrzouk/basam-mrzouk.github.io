if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}

window.addEventListener('load', function () {
  document.querySelectorAll('.reels-row').forEach(function (r) { r.scrollLeft = 0; });
});
