import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaSimulado } from './tela-simulado';

describe('TelaSimulado', () => {
  let component: TelaSimulado;
  let fixture: ComponentFixture<TelaSimulado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaSimulado],
    }).compileComponents();

    fixture = TestBed.createComponent(TelaSimulado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
