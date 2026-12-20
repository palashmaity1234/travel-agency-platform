import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink],
  template: `<section class="admin-placeholder"><p class="eyebrow">Management portal</p><h1>Admin workspace</h1><p>The administrative application shell is ready for approved feature work.</p><a routerLink="/">Return to public shell</a></section>`,
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {}
