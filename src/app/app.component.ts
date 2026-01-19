import { Component } from '@angular/core';
import { initAuth } from 'src/assets/auth/global-auth';
import { KeyclockSyncService } from './keyclock-sync.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'js-header-mf';
   constructor(private sync: KeyclockSyncService) {}

  async ngOnInit() {
    await initAuth();
    await this.sync.syncWithBackend();
  }
}
