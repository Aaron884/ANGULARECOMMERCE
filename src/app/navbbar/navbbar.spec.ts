import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navbbar } from './navbbar';

describe('Navbbar', () => {
  let component: Navbbar;
  let fixture: ComponentFixture<Navbbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
