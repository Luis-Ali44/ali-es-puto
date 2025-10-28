import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchResultsContainer } from './search-results-container';

describe('SearchResultsContainer', () => {
  let component: SearchResultsContainer;
  let fixture: ComponentFixture<SearchResultsContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchResultsContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchResultsContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
