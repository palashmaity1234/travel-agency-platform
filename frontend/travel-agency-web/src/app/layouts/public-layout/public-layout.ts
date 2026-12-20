import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BackendStatus } from '../../core/components/backend-status/backend-status';

@Component({
  selector: 'app-public-layout',
  imports: [RouterLink, RouterOutlet, BackendStatus],
  template: `<header class="site-header"><a class="brand" routerLink="/" aria-label="Travel Agency home">Travel<span>Agency</span></a><nav aria-label="Main navigation"><a routerLink="/">Home</a><a routerLink="/admin">Admin</a></nav></header><main><router-outlet /></main><footer class="site-footer"><span>Travel Agency</span><app-backend-status /></footer>`,
  styleUrl: './public-layout.scss',
})
export class PublicLayout {}
