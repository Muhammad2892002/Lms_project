import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopStrip } from './top-strip';

describe('TopStrip', () => {
  let component: TopStrip;
  let fixture: ComponentFixture<TopStrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopStrip],
    }).compileComponents();

    fixture = TestBed.createComponent(TopStrip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
