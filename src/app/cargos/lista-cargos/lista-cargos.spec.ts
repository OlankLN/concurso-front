import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCargos } from './lista-cargos';

describe('ListaCargos', () => {
  let component: ListaCargos;
  let fixture: ComponentFixture<ListaCargos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCargos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaCargos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
