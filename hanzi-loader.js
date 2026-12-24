window.noelHanzi = (() => {
  let request;
  return {
    ensure(text) {
      if (!/\p{Script=Han}/u.test(text) || typeof hanziMedians !== 'undefined') return Promise.resolve(false);
      if (!request) request = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = new URL('vendor/hanzi-medians.js', document.baseURI).href;
        script.onload = () => resolve(true);
        script.onerror = () => { script.remove(); request = undefined; reject(new Error('Chinese stroke data unavailable')); };
        document.head.append(script);
      });
      return request;
    }
  };
})();
