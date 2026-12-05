import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { PROFILE } from '../data/portfolio-data';
import { TranslationService } from '../i18n/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer>
    <div class="container ft">
      <p>© {{ year }} {{ p.name }} • {{ i18n.l(p.role) }} • {{ i18n.l({ fr: 'Tunis, Tunisie', en: 'Tunis, Tunisia' }) }}</p>
      <nav class="ft-links" [attr.aria-label]="i18n.l({ fr: 'Liens de contact', en: 'Contact links' })">
        <a [href]="p.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span aria-hidden="true">·</span>
        <a [href]="p.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span aria-hidden="true">·</span>
        <a [href]="p.whatsappLink" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <span aria-hidden="true">·</span>
        <a [href]="'mailto:' + p.email" (click)="copyEmail()">{{ i18n.l({ fr: 'E-mail', en: 'Email' }) }}</a>
      </nav>
      <!-- Si aucune application e-mail ne s'ouvre, le visiteur a quand même une solution -->
      <div class="ft-mail" role="status">
        @if (emailClicked) {
          <span>{{ copied ? i18n.l({ fr: '✓ Adresse copiée :', en: '✓ Address copied:' }) : i18n.l({ fr: 'Mon adresse :', en: 'My address:' }) }} <b>{{ p.email }}</b></span>
          <a [href]="gmail" target="_blank" rel="noopener noreferrer">{{ i18n.l({ fr: 'Écrire avec Gmail', en: 'Write with Gmail' }) }}</a>
        }
      </div>
    </div>
  </footer>
  `,
  styles: [`
    .ft { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
    .ft-links { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4px 10px; }
    .ft-links a { display: inline-block; padding: 6px 2px; color: #00e5a0; font-weight: 600; text-decoration: none; transition: color .2s; }
    .ft-links a:hover { color: #00b8ff; text-decoration: underline; }
    .ft-mail { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; overflow-wrap: anywhere; }
    .ft-mail:empty { display: none; }
    .ft-mail a { color: #00b8ff; font-weight: 600; }
    /* Laisse la place à la flèche « retour en haut » sur les écrans étroits */
    @media (max-width: 960px) { .ft { padding-bottom: 68px; } }
  `]
})
export class FooterComponent {
  readonly p = PROFILE;
  readonly year = new Date().getFullYear();
  readonly i18n = inject(TranslationService);
  private readonly changes = inject(ChangeDetectorRef);
  readonly gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;
  emailClicked = false;
  copied = false;

  /** Le lien mailto reste actif ; on copie aussi l'adresse. */
  async copyEmail(): Promise<void> {
    this.emailClicked = true;
    try {
      await navigator.clipboard.writeText(this.p.email);
      this.copied = true;
    } catch {
      this.copied = false;
    }
    this.changes.markForCheck();
  }
}
