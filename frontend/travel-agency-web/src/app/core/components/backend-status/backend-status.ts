import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiHealthService } from '../../services/api-health.service';

@Component({
  selector: 'app-backend-status',
  template: `<span class="status" [class.status--online]="online()" role="status"><span class="status__dot" aria-hidden="true"></span>{{ online() ? 'Service connected' : 'Service unavailable' }}</span>`,
  styles: `.status{display:inline-flex;align-items:center;gap:.5rem;color:#667085;font-size:.85rem}.status__dot{width:.55rem;height:.55rem;border-radius:50%;background:#b42318}.status--online .status__dot{background:#16834a}`,
})
export class BackendStatus implements OnInit {
  private readonly health = inject(ApiHealthService);
  readonly online = signal(false);
  ngOnInit(): void {
    this.health.check().subscribe({
      next: (response) => this.online.set(response.status.toLowerCase() === 'healthy'),
      error: () => this.online.set(false),
    });
  }
}
