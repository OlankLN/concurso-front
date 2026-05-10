import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IniciarSimulado } from './iniciar-simulado';

describe('IniciarSimulado', () => {
  let component: IniciarSimulado;
  let fixture: ComponentFixture<IniciarSimulado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IniciarSimulado],
    }).compileComponents();

    fixture = TestBed.createComponent(IniciarSimulado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
