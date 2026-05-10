import { TestBed } from '@angular/core/testing';

import { Questao } from './questao';

describe('Questao', () => {
  let service: Questao;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Questao);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
