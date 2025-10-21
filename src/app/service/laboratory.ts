import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Laboratory } from '@app/model/laboratory';

@Injectable({
  providedIn: 'root'
})
export class LaboratoryService {
  
  private url: string = 'http://localhost:9090/api/laboratories';

  constructor(private http: HttpClient) { }

  findAll(): Observable<Laboratory[]> {
    return this.http.get<Laboratory[]>(this.url);
  }
}