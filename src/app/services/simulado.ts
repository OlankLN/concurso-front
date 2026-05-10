import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SimuladoIniciarRequest {
  cargoId: number;
}

export interface ResponderQuestaoRequest {
  simuladoQuestaoId: number;
  alternativaId: number;
}

export interface AlternativaResponse {
  id: number;
  texto: string;
  ordem: number;
}

export interface QuestaoResponse {
  id: number;
  enunciado: string;
  imagemEnunciado: string;
  disciplinaId: number;
  alternativas: AlternativaResponse[];
}

export interface SimuladoQuestaoResponse {
  id: number;
  questao: QuestaoResponse;
  acertou: boolean;
}

export interface SimuladoResponse {
  id: number;
  cargoId: number;
  quantidadeQuestoes: number;
  finalizado: boolean;
  pontuacao: number;
  questoes: SimuladoQuestaoResponse[];
}

@Injectable({
  providedIn: 'root'
})
export class SimuladoService {

  private apiUrl = 'http://localhost:8080/api/simulados';

  constructor(private http: HttpClient) {}

  iniciar(request: SimuladoIniciarRequest): Observable<SimuladoResponse> {
    return this.http.post<SimuladoResponse>(`${this.apiUrl}/iniciar`, request);
  }

  buscarPorId(id: number): Observable<SimuladoResponse> {
    return this.http.get<SimuladoResponse>(`${this.apiUrl}/${id}`);
  }

  responder(request: ResponderQuestaoRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/responder`, request);
  }

  finalizar(id: number): Observable<SimuladoResponse> {
    return this.http.post<SimuladoResponse>(`${this.apiUrl}/${id}/finalizar`, {});
  }

  meusSimulados(): Observable<SimuladoResponse[]> {
    return this.http.get<SimuladoResponse[]>(`${this.apiUrl}/meus`);
  }
  deletar(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
}