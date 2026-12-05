import { DOCUMENT } from '@angular/common';
import { Injectable, NgZone, inject } from '@angular/core';

/** Éléments qui apparaissent au défilement (les styles sont dans src/animations.css). */
const REVEAL = [
  '.sec-head > .badge', '.sec-head > h2', '.sec-head > .sub',
  '.card', '.filter-row'
].join(',');

@Injectable({ providedIn: 'root' })
export class ScrollAnimations {
  private readonly zone = inject(NgZone);
  private readonly doc = inject(DOCUMENT);
  private started = false;

  start(): void {
    if (this.started || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    // Respecte le réglage « réduire les animations » de l'appareil
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.started = true;
    this.zone.runOutsideAngular(() => this.init());
  }

  private init(): void {
    const seen = new WeakSet<Element>();

    const reveal = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delay = Math.min(order++, 6) * 90;
        reveal.unobserve(el);
        el.style.setProperty('--rv-delay', `${delay}ms`);
        el.classList.add('rv-in');
        // Une fois l'animation finie, on rend à l'élément ses styles d'origine
        setTimeout(() => el.classList.remove('rv', 'rv-in'), delay + 1700);
      }
    }, { rootMargin: '0px 0px -8% 0px' });

    const sections = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('sx-in');
        sections.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -15% 0px' });

    const scan = () => {
      this.doc.querySelectorAll(REVEAL).forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('rv');
        reveal.observe(el);
      });
      this.doc.querySelectorAll('section').forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('sx');
        sections.observe(el);
      });
    };

    scan();
    // Nouveaux éléments : changement de page, filtre des projets, etc.
    new MutationObserver(scan).observe(this.doc.body, { childList: true, subtree: true });

    this.addProgressBar();
    this.addSpotlight();
  }

  private addProgressBar(): void {
    const bar = this.doc.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    this.doc.body.appendChild(bar);

    const update = () => {
      const max = this.doc.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /** Halo lumineux qui suit la souris sur les cartes. */
  private addSpotlight(): void {
    this.doc.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const card = (event.target as Element).closest?.('.card') as HTMLElement | null;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    }, { passive: true });
  }
}
