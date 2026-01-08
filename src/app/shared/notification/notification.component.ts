import { Component, OnInit } from '@angular/core';
import { NotificationService } from './notification.service';
import { Notification } from './notification.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  template: `
    <div *ngIf="notification"
         class="toast"
         [ngClass]="notification.type">
      {{ notification.message }}
    </div>
  `,
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {
  notification: Notification | null = null;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.notification$.subscribe(n => {
      this.notification = n;

      if (n.duration) {
        setTimeout(() => (this.notification = null), n.duration);
      }
    });
  }
}