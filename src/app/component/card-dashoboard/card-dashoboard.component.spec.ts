import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDashoboardComponent } from './card-dashoboard.component';

describe('CardDashoboardComponent', () => {
  let component: CardDashoboardComponent;
  let fixture: ComponentFixture<CardDashoboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardDashoboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardDashoboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
