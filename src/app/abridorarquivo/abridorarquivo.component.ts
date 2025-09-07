import { Component, Sanitizer } from '@angular/core';
import { HttpclientService } from '../httpclient.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-abridorarquivo',
  imports: [FormsModule],
  templateUrl: './abridorarquivo.component.html',
  styleUrl: './abridorarquivo.component.css',
})
export class AbridorarquivoComponent {
  fileUrl?: SafeResourceUrl;
  filename: string = '';
  constructor(
    private httpclientService: HttpclientService,
    private sanitizer: DomSanitizer
  ) {}

  downloadFile(filename: string) {
    this.httpclientService.get(filename).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      this.fileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    });
  }

  showFile(filename: string) {
    this.downloadFile(filename);
  }
}
