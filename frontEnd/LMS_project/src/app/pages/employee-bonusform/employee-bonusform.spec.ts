import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeBonusform } from './employee-bonusform';

describe('EmployeeBonusform', () => {
  let component: EmployeeBonusform;
  let fixture: ComponentFixture<EmployeeBonusform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeBonusform],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeBonusform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
