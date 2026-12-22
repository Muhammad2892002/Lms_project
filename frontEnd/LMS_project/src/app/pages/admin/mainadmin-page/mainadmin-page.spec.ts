import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainadminPage } from './mainadmin-page';

describe('MainadminPage', () => {
  let component: MainadminPage;
  let fixture: ComponentFixture<MainadminPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainadminPage],
    }).compileComponents();

    fixture = TestBed.createComponent(MainadminPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
