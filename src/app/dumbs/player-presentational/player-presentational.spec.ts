import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerPresentational } from './player-presentational';

describe('PlayerPresentational', () => {
  let component: PlayerPresentational;
  let fixture: ComponentFixture<PlayerPresentational>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerPresentational]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerPresentational);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
