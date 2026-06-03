import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberRegistrationForm } from './member-registration-form';

describe('MemberRegistrationForm', () => {
  let component: MemberRegistrationForm;
  let fixture: ComponentFixture<MemberRegistrationForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberRegistrationForm],
    }).compileComponents();

    fixture = TestBed.createComponent(MemberRegistrationForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
