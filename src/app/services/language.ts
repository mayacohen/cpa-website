import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

export function initLang(translate: TranslateService) 
{
  return async () => 
  {
    const savedLang = localStorage.getItem('lang') || 'he';
    translate.addLangs(['en', 'he']);
    translate.setFallbackLang('en');
    document.documentElement.lang = savedLang;
    document.documentElement.dir = savedLang === 'he' ? 'rtl' : 'ltr';
    try 
    {
      await firstValueFrom(translate.use(savedLang));
    }
    catch 
    {
      await firstValueFrom(translate.use('en'));
    }
  };
}

