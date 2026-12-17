import { inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

export abstract class BaseService {
  protected baseUrl = environment.baseUrl;
  protected http = inject(HttpClient);

  refreshHttpOptions(needToken: boolean = false): { headers: HttpHeaders } {
    const headers: Record<string, string> = {
      'X-Requested-With': 'XMLHttpRequest',
      'Content-Type': 'application/json',
    };

    if (needToken) {
      headers['Authorization'] = `Bearer ${localStorage.getItem('token')}`;
    } else {
      if (localStorage.getItem('token')) {
        headers['Authorization'] = `Bearer ${localStorage.getItem('token')}`;
      } else {
        headers['X-API-KEY'] = environment.apiKey;
      }
    }

    return {
      headers: new HttpHeaders(headers),
    };
  }
}
