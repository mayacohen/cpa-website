import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslateService, TranslatePipe,
    TranslateDirective } from '@ngx-translate/core';
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterOutlet, TranslateDirective, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
    private translate = inject(TranslateService);
    constructor() {
        this.translate.addLangs(['he', 'en']);
        this.translate.setFallbackLang('en');
        this.translate.use('he');
    }
}
