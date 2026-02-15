import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';

@Component({
  selector: 'app-end-to-end-rcm',
  imports: [],
  templateUrl: './end-to-end-rcm.component.html',
  styleUrl: './end-to-end-rcm.component.css',
})
export class EndToEndRcmComponent implements AfterViewInit {
  PLATFORM_ID = inject(PLATFORM_ID);

  @ViewChildren('counterEl') counters!: QueryList<ElementRef>;

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.PLATFORM_ID)) {
      setTimeout(() => {
        this.initCounterObserver();
      }, 100);
    }
  }

  initCounterObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            const counter = entry.target as HTMLElement;
            const target = Number(counter.getAttribute('data-target'));

            let count = 0;
            const duration = 1500;
            const increment = target / (duration / 16);

            const updateCount = () => {
              count += increment;

              if (count < target) {
                counter.innerText = Math.ceil(count).toString();
                requestAnimationFrame(updateCount);
              } else {
                counter.innerText = target.toString();
              }
            };

            updateCount();

            observer.unobserve(counter);
          }
        });
      },
      {
        threshold: 0.3, // مهم جداً مع AOS
      },
    );

    this.counters.forEach((counter) => {
      observer.observe(counter.nativeElement);
    });
  }
}
