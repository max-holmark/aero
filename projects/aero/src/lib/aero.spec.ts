import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aero } from './aero';

describe('Aero', () => {
  let component: Aero;
  let fixture: ComponentFixture<Aero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aero],
    }).compileComponents();

    fixture = TestBed.createComponent(Aero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
