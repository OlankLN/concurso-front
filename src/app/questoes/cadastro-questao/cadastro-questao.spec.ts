import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroQuestao } from './cadastro-questao';

describe('CadastroQuestao', () => {
  let component: CadastroQuestao;
  let fixture: ComponentFixture<CadastroQuestao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroQuestao],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastroQuestao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
