import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-color-game',
  standalone: true,
  templateUrl: './color-game.component.html',
  styleUrls: ['./color-game.component.css'],
  imports: [CommonModule, FormsModule]
})
export class ColorGameComponent implements OnInit {
  username: string = 'Guest'; // Initialisé de manière sûre
  updates: { updateText: string; updateTime: Date }[] = [];
  grid: string[][] = [];

  rows: number = 0;
  cols: number = 0;

  showModal: boolean = false;
  currentRow: number = -1;
  currentCol: number = -1;
  tempColor: string = '#ffffff';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // ✔️ Vérifie si on est dans un navigateur (pas SSR)
    if (typeof window !== 'undefined' && localStorage.getItem('username')) {
      this.username = localStorage.getItem('username')!;
    }

    this.createGrid();
  }

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    this.router.navigate(['/login']);
  }

  createGrid() {
    this.grid = Array.from({ length: this.rows }, () =>
      Array.from({ length: this.cols }, () => '#ffffff')
    );

    if (this.rows > 0 && this.cols > 0) {
      this.updates.push({
        updateText: `Grille redimensionnée : ${this.rows} ligne(s), ${this.cols} colonne(s)`,
        updateTime: new Date()
      });
    }
  }

  openColorModal(i: number, j: number) {
    this.currentRow = i;
    this.currentCol = j;
    this.tempColor = this.grid[i][j];
    this.showModal = true;
  }

  cancelChange() {
    this.showModal = false;
  }

  confirmChange() {
    if (this.currentRow >= 0 && this.currentCol >= 0) {
      this.grid[this.currentRow][this.currentCol] = this.tempColor;
      this.updates.push({
        updateText: `Couleur changée à (${this.currentRow + 1}, ${this.currentCol + 1}) → ${this.tempColor}`,
        updateTime: new Date()
      });
    }
    this.showModal = false;
  }
}
