import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Notification } from './notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  notification$ = this.notificationSubject.asObservable();

  show(notification: Notification): void {
    this.notificationSubject.next(notification);
  }

  success(message: string): void {
    this.show({ message, type: 'success', duration: 3000 });
  }

  error(message: string): void {
    this.show({ message, type: 'error', duration: 4000 });
  }

  warning(message: string): void {
    this.show({ message, type: 'warning', duration: 3500 });
  }

  info(message: string): void {
    this.show({ message, type: 'info', duration: 3000 });
  }
}