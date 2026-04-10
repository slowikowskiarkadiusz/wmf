import { OverlayContainer } from '@angular/cdk/overlay';
import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet } from '@angular/router';
import { Second } from "./second/second";

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, Second],
  encapsulation: ViewEncapsulation.ShadowDom,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ngremote');
  overlayContainer = inject(OverlayContainer);

  ngOnInit() {
    const shadowRoot = document.querySelector('app-root')?.shadowRoot;
    if (shadowRoot) {
      this.overlayContainer.getContainerElement().remove();
      (shadowRoot as any).appendChild(this.overlayContainer.getContainerElement());
    }
  }
}
