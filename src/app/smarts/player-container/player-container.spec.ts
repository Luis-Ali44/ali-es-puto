import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerContainer } from './player-container';

describe('PlayerContainer', () => {
  let component: PlayerContainer;
  let fixture: ComponentFixture<PlayerContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
