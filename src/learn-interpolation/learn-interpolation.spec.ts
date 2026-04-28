import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnInterpolation } from './learn-interpolation';

describe('LearnInterpolation', () => {
  let component: LearnInterpolation;
  let fixture: ComponentFixture<LearnInterpolation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnInterpolation],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnInterpolation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
