import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 1. Add this import

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink], // 2. Add RouterLink to the imports array
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent { }