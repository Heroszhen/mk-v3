import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Funny } from './funny';

describe('Funny', () => {
  let component: Funny;
  let fixture: ComponentFixture<Funny>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Funny],
    }).compileComponents();

    fixture = TestBed.createComponent(Funny);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
