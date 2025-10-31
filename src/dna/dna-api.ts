// src/app/dna-api.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Necesario para la API
import { Observable } from 'rxjs'; // Necesario para el retorno asíncrono

@Injectable({
  providedIn: 'root'
})
export class DnaApi {

  // URL base local de tu backend de Laravel
  private apiUrl = 'http://127.0.0.1:8080'; 

  // Inyección del HttpClient en el constructor
  constructor(private http: HttpClient) { }

  // 1. GET /stats
  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  // 2. GET /list
  getList(): Observable<any> {
    return this.http.get(`${this.apiUrl}/list`);
  }

  // 3. POST /mutation
  hasMutation(dnaSequence: string[]): Observable<any> {
    const payload = {
      dna: dnaSequence 
    };
    return this.http.post(`${this.apiUrl}/mutation`, payload, { observe: 'response' });
  }
}