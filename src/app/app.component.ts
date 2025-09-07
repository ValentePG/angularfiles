import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AbridorarquivoComponent } from './abridorarquivo/abridorarquivo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AbridorarquivoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'abridordearquivo';
}
