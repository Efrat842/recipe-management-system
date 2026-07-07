import { TestBed } from '@angular/core/testing';

import { RecipeTransferService } from './recipe-transfer.service';

describe('RecipeTransferService', () => {
  let service: RecipeTransferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecipeTransferService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
