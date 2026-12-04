const platform = navigator.userAgentData?.platform || navigator.platform || '';
const system = /win/i.test(platform) ? 'Windows' : /mac/i.test(platform) ? 'Mac' : '';

for (const link of document.querySelectorAll('a[data-start-app]')) {
  const app = link.dataset.startApp;
  const install = system
    ? ` Install it to add a shortcut on ${system}.`
    : ' Install it to add a shortcut where supported.';
  link.title = `Click here to start ${app} in a new browser tab. Bookmark it and use it anywhere.${install}`;
}
