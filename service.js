module.exports = async ({ browser }) => {
  browser.on('TVInputDevice.KeyReleased', (key) => {
    const keyMap = {
      38: 'ArrowUp',
      40: 'ArrowDown',
      37: 'ArrowLeft',
      39: 'ArrowRight',
      13: 'Enter',
      461: 'Escape',
    };
    const simulatedKey = keyMap[key];
    if (simulatedKey) {
      browser.evaluate(`
        document.dispatchEvent(new KeyboardEvent('keydown', {
          key: '${simulatedKey}',
          bubbles: true
        }));
      `);
    }
  });
};