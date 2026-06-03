import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NavbarComponent } from '../navbar/navbar.component';
import { MemberRegistrationForm } from '../member-registration-form/member-registration-form';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, MatCardModule, NavbarComponent, MemberRegistrationForm],
  templateUrl: './members.component.html',
  styleUrl: './members.component.scss',
})
export class MembersComponent {}
