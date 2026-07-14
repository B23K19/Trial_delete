import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

if ((CSS as any).paintWorklet) {
  (CSS as any).paintWorklet.addModule('https://unpkg.com/smooth-corners');
}
