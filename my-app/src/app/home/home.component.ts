import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  username = '';
  showConfirmModal = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || '';
  }

  logout() {
    this.showConfirmModal = true;
  }

  confirmLogout() {
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }

  cancelLogout() {
    this.showConfirmModal = false;
  }

  goToGame() {
    this.router.navigate(['/game']);
  }
}
