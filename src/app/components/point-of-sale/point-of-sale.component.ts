import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-point-of-sale',
  standalone: true,
  imports: [CommonModule, MatCardModule, NavbarComponent],
  templateUrl: './point-of-sale.component.html',
  styleUrl: './point-of-sale.component.scss',
})
export class PointOfSaleComponent {}
