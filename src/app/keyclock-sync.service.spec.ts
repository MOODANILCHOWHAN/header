import { TestBed } from '@angular/core/testing';

import { KeyclockSyncService } from './keyclock-sync.service';

describe('KeyclockSyncService', () => {
  let service: KeyclockSyncService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KeyclockSyncService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
