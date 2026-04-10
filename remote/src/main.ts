import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

export function mount() {

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        node.parentNode?.removeChild(node);
        console.log('Added to head:', node);
      });
    });
  });

  observer.observe(document.head, { childList: true });

  bootstrapApplication(App, appConfig)
    .then(x => {
      observer.disconnect();
    })
    .catch((err) => console.error(err));
}
