import { Component,inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-error',
  imports: [TranslatePipe],
  templateUrl: './error.html',
  styleUrl: './error.scss',
})
export class Error {
   private translate = inject(TranslateService);
    constructor(private router:Router ) {
        this.translate.addLangs(['he', 'en']);
        this.translate.setFallbackLang('en');
        this.translate.use('he');
    }
  onButtonReturn()
  {
    this.router.navigate([""]);
  }

}
