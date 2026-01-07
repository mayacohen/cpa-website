import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection,
  provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { routes } from './app.routes';
import { provideHttpClient, HttpClient  } from '@angular/common/http';
import { TranslateHttpLoader, provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { initLang } from './services/language';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: './i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en'
    }) ,
     provideAppInitializer(() => {
       const translate = inject(TranslateService);
       return initLang(translate)();
     })
  ]
};
