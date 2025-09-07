import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpclientService {
  private apiUrl = 'http://localhost:8080/api/upload/files';

  constructor(private httpclient: HttpClient) {}

  get(filename: string) {
    return this.httpclient.get(`${this.apiUrl}/${filename}`, {
      responseType: 'blob',
    });
  }
}
