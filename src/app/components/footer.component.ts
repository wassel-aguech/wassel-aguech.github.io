import { TranslationService } from '../i18n/translation.service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer><div class="container footer-in">
    <span>© 2026 Wassel Aguech • {{ ui().footer.built }} 🅰️ Angular & ☕ + 🤖</span>
    <!-- <span class="mono"><a href="#home" style="color:#00e5a0;text-decoration:none">{{ ui().footer.backToTop }}</a></span> -->
  </div></footer>
  `
})
export class FooterComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
}
