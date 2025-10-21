import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Family } from '@app/model/family';

@Injectable({
  providedIn: 'root'
})
export class FamilyService {
  
  private url: string = 'http://localhost:9090/api/families';

  constructor(private http: HttpClient) { }

  findAll(): Observable<Family[]> {
    return this.http.get<Family[]>(this.url);
  }
}
