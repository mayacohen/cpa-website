import { Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslateService, TranslatePipe,
    TranslateDirective } from '@ngx-translate/core';
@Component({
  selector: 'app-main',
  imports: [Header, /*TranslateDirective,*/ TranslatePipe],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  private translate!: TranslateService;
  constructor() 
  {
    this.translate = inject(TranslateService);
    const savedLang = localStorage.getItem('lang') || 'he';
    this.translate.addLangs(['en', 'he']);
    this.translate.setFallbackLang('en');
    this.translate.use(savedLang);
    document.documentElement.lang = savedLang;
    document.documentElement.dir = savedLang === 'he' ? 'rtl' : 'ltr';
  }
}
