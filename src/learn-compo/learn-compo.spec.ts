import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnCompo } from './learn-compo';

describe('LearnCompo', () => {
  let component: LearnCompo;
  let fixture: ComponentFixture<LearnCompo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnCompo],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnCompo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
