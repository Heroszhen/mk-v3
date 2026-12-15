import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlobBanner } from './blob-banner';

describe('BlobBanner', () => {
  let component: BlobBanner;
  let fixture: ComponentFixture<BlobBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlobBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(BlobBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
