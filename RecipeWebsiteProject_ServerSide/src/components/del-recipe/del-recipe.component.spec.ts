import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelRecipeComponent } from './del-recipe.component';

describe('DelRecipeComponent', () => {
  let component: DelRecipeComponent;
  let fixture: ComponentFixture<DelRecipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DelRecipeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DelRecipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
