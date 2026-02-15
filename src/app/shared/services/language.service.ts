import { Injectable, signal, effect, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { CustomLoader } from '../../core/custom-loader';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  currentLang = signal<string>('en'); // signal بدل BehaviorSubject

  constructor(
    private translate: TranslateService,
    private http: HttpClient,
  ) {}

  initLanguage() {
    const savedLang = localStorage.getItem('lang') || 'en';
    this.translate.setDefaultLang('en');
    this.useLanguage(savedLang);
  }

  useLanguage(lang: string) {
    this.currentLang.set(lang); // signal trigger
    localStorage.setItem('lang', lang);
    this.setDirection(lang);
    this.loadLanguage(lang);
  }

  private loadLanguage(lang: string) {
    const loader = new CustomLoader(this.http);
    loader.getTranslation(lang).subscribe((translations) => {
      this.translate.setTranslation(lang, translations, true);
      this.translate.use(lang);
    });
  }

  private setDirection(lang: string) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
  }

  instant(key: string) {
    return this.translate.instant(key);
  }

  getCurrentLang(): string {
    return this.currentLang();
  }
}
