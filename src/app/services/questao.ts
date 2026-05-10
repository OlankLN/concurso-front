import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AlternativaRequest {
  texto: string;
  correta: boolean;
  ordem: number;
}

export interface QuestaoRequest {
  enunciado: string;
  imagemEnunciado: string;
  disciplinaId: number;
  alternativas: AlternativaRequest[];
}

export interface QuestaoResponse {
  id: number;
  enunciado: string;
  imagemEnunciado: string;
  disciplinaId: number;
  alternativas: {
    id: number;
    texto: string;
    ordem: number;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class QuestaoService {

  private apiUrl = 'http://localhost:8080/api/questoes';

  constructor(private http: HttpClient) {}

  criar(questao: QuestaoRequest): Observable<QuestaoResponse> {
    return this.http.post<QuestaoResponse>(this.apiUrl, questao);
  }

  listarPorDisciplina(disciplinaId: number): Observable<QuestaoResponse[]> {
    return this.http.get<QuestaoResponse[]>(`${this.apiUrl}/disciplina/${disciplinaId}`);
  }
}