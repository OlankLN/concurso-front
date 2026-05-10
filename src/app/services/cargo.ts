import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CargoResponse {
  id: number;
  nome: string;
  descricao: string;
  ativo: boolean;
}

export interface CargoRequest {
  nome: string;
  descricao: string;
}

@Injectable({
  providedIn: 'root'
})
export class CargoService {

  private apiUrl = 'http://localhost:8080/api/cargos';

  constructor(private http: HttpClient) {}

  listar(): Observable<CargoResponse[]> {
    return this.http.get<CargoResponse[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<CargoResponse> {
    return this.http.get<CargoResponse>(`${this.apiUrl}/${id}`);
  }

  criar(cargo: CargoRequest): Observable<CargoResponse> {
    return this.http.post<CargoResponse>(this.apiUrl, cargo);
  }

  atualizar(id: number, cargo: CargoRequest): Observable<CargoResponse> {
    return this.http.put<CargoResponse>(`${this.apiUrl}/${id}`, cargo);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}