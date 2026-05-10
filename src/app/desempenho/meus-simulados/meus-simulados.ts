import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SimuladoResponse, SimuladoService } from '../../services/simulado';

@Component({
  selector: 'app-meus-simulados',
  imports: [RouterLink],
  templateUrl: './meus-simulados.html',
  styleUrl: './meus-simulados.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeusSimulados implements OnInit {
  private readonly simuladoService = inject(SimuladoService);
  private readonly router = inject(Router);

  protected readonly simulados = signal<SimuladoResponse[]>([]);
  protected readonly carregando = signal(false);
  protected readonly erro = signal<string | null>(null);
  protected readonly deletando = signal<number | null>(null);

  protected readonly mediaPontuacao = computed(() => {
    const finalizados = this.simulados().filter((s) => s.finalizado);
    if (finalizados.length === 0) return 0;
    const soma = finalizados.reduce((acc, s) => acc + s.pontuacao, 0);
    return Math.round(soma / finalizados.length);
  });

  ngOnInit(): void {
    this.carregar();
  }

  private carregar(): void {
    this.carregando.set(true);
    this.simuladoService.meusSimulados().subscribe({
      next: (data) => {
        this.simulados.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar seus simulados.');
        this.carregando.set(false);
      },
    });
  }

  protected continuar(id: number): void {
    this.router.navigate(['/simulado', id]);
  }

  protected deletar(id: number): void {
    if (this.deletando() !== null) return;
    if (!confirm('Tem certeza que deseja excluir este simulado?')) return;

    this.deletando.set(id);
    this.erro.set(null);

    this.simuladoService.deletar(id).subscribe({
      next: () => {
        this.simulados.update((lista) => lista.filter((s) => s.id !== id));
        this.deletando.set(null);
      },
      error: () => {
        this.erro.set('Não foi possível excluir o simulado.');
        this.deletando.set(null);
      },
    });
  }
}