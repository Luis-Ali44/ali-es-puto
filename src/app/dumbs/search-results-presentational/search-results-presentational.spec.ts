import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchResultsPresentational } from './search-results-presentational';

describe('SearchResultsPresentational', () => {
  let component: SearchResultsPresentational;
  let fixture: ComponentFixture<SearchResultsPresentational>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchResultsPresentational]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchResultsPresentational);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
