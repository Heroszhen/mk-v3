import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Actress } from './actress';

describe('Actress', () => {
  let component: Actress;
  let fixture: ComponentFixture<Actress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actress],
    }).compileComponents();

    fixture = TestBed.createComponent(Actress);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
