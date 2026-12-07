import { TranslationService } from '../i18n/translation.service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROJECTS } from '../data/portfolio-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="projects" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> {{ ui().projects.eyebrow }}</div>
    <h2>{{ ui().projects.title }} <span>{{ ui().projects.titleAccent }}</span></h2><p class="sub">{{ ui().projects.subtitle }}</p><button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" [attr.aria-label]="ui().common.collapse"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
    <div class="filter-row">
      <button *ngFor="let c of cats" [class.active]="filter===c" (click)="filter=c">{{ c === 'All' ? ui().projects.all : c }}</button>
    </div>
    <div class="projects">
      <div class="card" *ngFor="let pr of filtered()">
        <div class="proj-img"><img [src]="pr.image" [alt]="i18n.l(pr.title)" loading="lazy" /></div>
        <span class="mono" style="font-size:.75rem;color:#00e5a0">{{ pr.category }}</span>
        <h3 style="margin:6px 0">{{ i18n.l(pr.title) }}</h3>
        <p style="color:#9aa3c7;font-size:.92rem">{{ i18n.l(pr.desc) }}</p>
        <div class="chips"><span class="chip blue" *ngFor="let t of pr.tech">{{ t }}</span></div>
        <div style="display:flex;gap:10px;margin-top:16px">
          <a class="btn btn-ghost" style="padding:9px 16px" [href]="pr.github" target="_blank">💻 Code</a>
          <a class="btn btn-primary" style="padding:9px 16px" [href]="pr.demo" target="blanc">🔗 {{ ui().projects.demo }}</a>
        </div>
      </div>
    </div>
    </div></div>
  </div></section>
  `
})
export class ProjectsComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;

  open = true;
  projects = PROJECTS;
  filter = 'All';
  cats = ['All', 'Full-Stack', 'Frontend'];
  filtered() {
    return this.filter === 'All' ? this.projects : this.projects.filter(p => p.category === this.filter);
  }
}
