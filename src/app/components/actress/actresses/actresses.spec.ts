import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Actresses } from './actresses';

describe('Actresses', () => {
  let component: Actresses;
  let fixture: ComponentFixture<Actresses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actresses],
    }).compileComponents();

    fixture = TestBed.createComponent(Actresses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
