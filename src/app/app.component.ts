import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollAnimations } from './animations/scroll-animations';
import { NavbarComponent } from './components/navbar.component';
import { FooterComponent } from './components/footer.component';
import { ScrollTopComponent } from './components/scroll-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, ScrollTopComponent, RouterOutlet],
  template: `
    <app-navbar />
    <router-outlet />
    <app-footer />
    <app-scroll-top />
  `
})
export class AppComponent {
  constructor() {
    const animations = inject(ScrollAnimations);
    afterNextRender(() => animations.start());
  }
}
