import { TranslationService } from '../i18n/translation.service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="about"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> {{ ui().about.eyebrow }}</div>
    <h2>{{ ui().about.title }} <span>{{ ui().about.titleAccent }}</span></h2></div>
    <div class="grid2">
      <div class="card">
        <img *ngIf="photoOk" [src]="p.photo" alt="Photo de Wassel Aguech, développeur web full stack" class="profile-photo large" (error)="photoOk=false" />
        <div *ngIf="!photoOk" class="avatar">WA</div>
        <p style="color:#c6cdea">{{ ui().about.iAm }} <b>{{ p.name }}</b>, {{ i18n.l(p.role) }} {{ ui().about.basedIn }} {{ i18n.l(p.location) }}. {{ ui().about.specialize }} <b style="color:#00e5a0">Java / Spring Boot</b> {{ ui().about.backends }} <b style="color:#6cb8ff">Angular</b>{{ ui().about.frontends }}</p>
        <p style="color:#9aa3c7;margin-top:12px">{{ ui().about.p2 }}</p>
        <div class="chips"><span class="chip">📍 {{ i18n.l(p.location) }}</span><span class="chip blue">✉️ {{ p.email }}</span><a class="chip purple" [href]="p.whatsappLink" target="_blank" rel="noopener noreferrer">💬 WhatsApp : {{ p.phone }}</a></div>
        <div class="about-btns">
          <a class="btn btn-primary" [href]="'assets/' + ui().about.cvFile" [attr.download]="ui().about.cvFile">{{ ui().about.downloadCv }}</a>
          <a class="btn btn-ghost" [href]="p.github" target="_blank">GitHub</a>
          <a class="btn btn-ghost" [href]="p.linkedin" target="_blank">LinkedIn</a>
        </div>
      </div>
      <div class="card">
        <h3 style="margin-bottom:14px">🛠️ {{ ui().about.whatIDo }}</h3>
        <div class="wido" style="display:grid;gap:12px">
          <div>🌐 <b>Front-end{{ ui().about.colon }}</b> <span style="color:#9aa3c7">{{ ui().about.frontendDesc }}</span></div>
          <div>⚙️ <b>Back-end{{ ui().about.colon }}</b> <span style="color:#9aa3c7">{{ ui().about.backendDesc }}</span></div>
          <div>🐳 <b>DevOps{{ ui().about.colon }}</b> <span style="color:#9aa3c7">{{ ui().about.devopsDesc }}</span></div>
          <div>🤖 <b>{{ ui().about.ai }}{{ ui().about.colon }}</b> <span style="color:#9aa3c7">{{ ui().about.aiDesc }}</span></div>
        </div>
        <div class="skill-bar" style="margin-top:20px"><i style="width:92%"></i></div>
        <p class="mono" style="font-size:.8rem;color:#9aa3c7;margin-top:8px">{{ ui().about.motto }}</p>
      </div>
    </div>
  </div></section>
  `
})
export class AboutComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
 p = PROFILE; photoOk = true; }
