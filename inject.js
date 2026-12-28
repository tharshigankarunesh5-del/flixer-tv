window.addEventListener('load', () => {
  // Wait a bit for security scripts to finish
  setTimeout(() => {
    console.log('Security checks done, injecting remote support');

    // Scale for TV
    document.documentElement.style.zoom = '1.3';

    // Re-enable any disabled features if needed
    document.body.style.pointerEvents = 'auto';
    document.body.style.cursor = 'default';
  }, 3000);
});