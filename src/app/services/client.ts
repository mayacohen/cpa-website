import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Client {
  private http = inject(HttpClient);
  private endpoint: string = 'YOUR_BACKEND_API_URL';
  postFile(formData: FormData) : Observable<void>
  {
    return this.http.post<void>(this.endpoint,formData);
  }
}
