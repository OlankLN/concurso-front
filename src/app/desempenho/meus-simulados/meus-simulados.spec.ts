import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeusSimulados } from './meus-simulados';

describe('MeusSimulados', () => {
  let component: MeusSimulados;
  let fixture: ComponentFixture<MeusSimulados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeusSimulados],
    }).compileComponents();

    fixture = TestBed.createComponent(MeusSimulados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
