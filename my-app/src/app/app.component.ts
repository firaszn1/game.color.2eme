import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet], // ✅ uniquement ce qui est utilisé dans le template
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] // ✅ 'styleUrls' avec un "s"
})
export class AppComponent {
  title = 'my-app';
}
