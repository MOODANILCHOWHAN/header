import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { getAuthState } from 'src/assets/auth/global-auth';

@Injectable({
  providedIn: 'root'
})
export class KeyclockSyncService {

  
  private synced = false;

  constructor(private http: HttpClient) {}

  async syncWithBackend() {
    const { authenticated } = getAuthState();
    if (!authenticated || this.synced) return;

    this.synced = true;

    // EXISTING BACKEND API — DO NOT CHANGE
    return this.http.post('/auth/keycloak-login', {}).toPromise();
  }
}
