import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Logup } from './logup';

describe('Logup', () => {
  let component: Logup;
  let fixture: ComponentFixture<Logup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Logup],
    }).compileComponents();

    fixture = TestBed.createComponent(Logup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
