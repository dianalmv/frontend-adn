import { TestBed } from '@angular/core/testing';

import { DnaApi } from './dna-api';

describe('DnaApi', () => {
  let service: DnaApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DnaApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
