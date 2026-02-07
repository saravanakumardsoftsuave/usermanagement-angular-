import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserRevokeComponent } from './user-revoke.component';

describe('UserRevokeComponent', () => {
  let component: UserRevokeComponent;
  let fixture: ComponentFixture<UserRevokeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserRevokeComponent]
    });
    fixture = TestBed.createComponent(UserRevokeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
