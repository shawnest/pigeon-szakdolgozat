import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Pigeon } from '../../shared/models/pigeon.model';

@Injectable({
  providedIn: 'root'
})
export class PigeonService {
  private apiUrl = `${environment.apiUrl}/pigeons`;

  constructor(private http: HttpClient) { }

  getMyPigeons(): Observable<Pigeon[]> {
    return this.http.get<Pigeon[]>(`${this.apiUrl}/my-pigeons`);
  }
}
