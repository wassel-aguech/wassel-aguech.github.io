import { TranslationService } from '../i18n/translation.service';

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
  <section id="contact">
    <div class="container">

      <div class="sec-head">
        <div class="badge">
          <span class="dot"></span> {{ ui().contact.eyebrow }}
        </div>

        <h2>{{ ui().contact.title }} <span>{{ ui().contact.titleAccent }}</span></h2>

        <p class="sub">{{ ui().contact.subtitle }}</p>
      </div>

      <div class="grid2">

        <!-- CONTACT FORM -->
        <form
          class="card contact"
          (ngSubmit)="send()"
          #f="ngForm"
        >

          <input
            name="name"
            [(ngModel)]="model.name"
            required
            [placeholder]="ui().contact.namePlaceholder"
          />

          <input
            name="email"
            [(ngModel)]="model.email"
            required
            type="email"
            email
            [placeholder]="ui().contact.emailPlaceholder"
          />

          <input
            name="subject"
            [(ngModel)]="model.subject"
            [placeholder]="ui().contact.subjectPlaceholder"
          />

          <textarea
            name="message"
            [(ngModel)]="model.message"
            required
            rows="5"
            [placeholder]="ui().contact.messagePlaceholder"
          ></textarea>

          <!-- SEND BUTTON -->
          <button
            class="btn btn-primary"
            type="submit"
            [disabled]="isSending || f.invalid"
          >
            <ng-container *ngIf="!isSending">
              {{ ui().contact.send }}
            </ng-container>

            <ng-container *ngIf="isSending">
              {{ ui().contact.sending }}
            </ng-container>
          </button>

          <!-- SUCCESS MESSAGE -->
          <p
            *ngIf="sent"
            style="color:#00e5a0;font-weight:600;margin-top:15px"
            role="status"
          >
            ✅ {{ ui().contact.thanks }} {{ sentName }} !
            {{ ui().contact.sent }}
          </p>

          <!-- ERROR MESSAGE -->
          <p
            *ngIf="failed"
            style="color:#ff6464;font-weight:600;margin-top:15px"
            role="alert"
          >
            ❌ {{ ui().contact.error }}
          </p>

        </form>

        <!-- CONTACT INFORMATION -->
        <div class="card">

          <h3>📬 {{ ui().contact.info }}</h3>

          <p style="color:#9aa3c7;margin:10px 0">
            ✉️
            <a
              [href]="'mailto:'+p.email"
              style="color:#00e5a0;font-weight:600"
            >
              {{ p.email }}
            </a>

            <br>
            💬 WhatsApp :
            <a
              [href]="p.whatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              style="color:#00e5a0;font-weight:600;white-space:nowrap"
            >
              {{ p.phone }}
            </a>

            <br>
            📍 {{ i18n.l(p.location) }}

            <br>
            🕐 {{ ui().contact.availability }}
          </p>

          <div class="chips">

            <a
              class="chip"
              [href]="p.github"
              target="_blank"
              rel="noopener noreferrer"
              style="text-decoration:none"
            >
              💻 GitHub: wassel-aguech
            </a>

            <a
              class="chip blue"
              [href]="p.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              style="text-decoration:none"
            >
              💼 LinkedIn
            </a>

            <!-- <a
              class="chip purple"
              [href]="'mailto:'+p.email"
              style="text-decoration:none"
            >
              ✉️ {{ ui().contact.emailMe }}
            </a> -->

          </div>

          <hr style="border:0;border-top:1px solid rgba(255,255,255,.1);margin:18px 0">

          <h4>⚡ {{ ui().contact.services }}</h4>

          <p style="color:#9aa3c7">{{ ui().contact.servicesList }}</p>

        </div>

      </div>
    </div>
  </section>
  `
})
export class ContactComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;


  p = PROFILE;

  // Web3Forms configuration
  private readonly ACCESS_KEY =
    'f2337639-4543-484b-bac0-4731338a7594';

  // Form data
  model = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  // Form states
  isSending = false;
  sent = false;
  sentName = '';
  failed = false;

  // Send email
  async send(): Promise<void> {

    if (
      this.isSending ||
      !this.model.name.trim() ||
      !this.model.email.trim() ||
      !this.model.message.trim()
    ) {
      return;
    }

    this.isSending = true;
    this.sent = false;
    this.failed = false;

    const clientName = this.model.name.trim();

    const payload = {
      access_key: this.ACCESS_KEY,
      name: clientName,
      email: this.model.email.trim(),
      subject: this.model.subject.trim() ||
        `${this.ui().contact.defaultSubject} ${clientName}`,
      message: this.model.message.trim(),
      from_name: 'Wassel.dev Portfolio'
    };

    try {

      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to send your message.'
        );
      }

      // Success
      this.sentName = clientName;
      this.sent = true;

      // Reset form
      this.model = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };

    } catch (error) {

      console.error('Web3Forms error:', error);

      this.failed = true;

    } finally {

      this.isSending = false;

    }
  }
}
