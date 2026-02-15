import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private router = inject(Router);

  setSeo(title: string, description?: string, ogURL?: string) {
    // Title الصفحة
    this.title.setTitle(title);

    // Meta description
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
    }

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: title });
    if (description)
      this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({
      property: 'og:url',
      content: `https://accelonhealth.com${ogURL || this.router.url}`,
    });

    // Twitter
    this.meta.updateTag({ name: 'twitter:title', content: title });
    if (description)
      this.meta.updateTag({
        name: 'twitter:description',
        content: description,
      });
  }
}
