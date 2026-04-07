import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

export function mount() {
  console.log("angular mount")
  bootstrapApplication(App, appConfig)
    .catch((err) => console.error(err));
}
