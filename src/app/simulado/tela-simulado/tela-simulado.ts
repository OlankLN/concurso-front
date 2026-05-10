import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  SimuladoQuestaoResponse,
  SimuladoResponse,
  SimuladoService,
} from '../../services/simulado';

@Component({
  selector: 'app-tela-simulado',
  imports: [RouterLink],
  templateUrl: './tela-simulado.html',
  styleUrl: './tela-simulado.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TelaSimulado implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly simuladoService = inject(SimuladoService);

  protected readonly simulado = signal<SimuladoResponse | null>(null);
  protected readonly indiceAtual = signal(0);
  protected readonly respostas = signal<Record<number, number>>({});
  protected readonly carregando = signal(false);
  protected readonly enviando = signal(false);
  protected readonly finalizando = signal(false);
  protected readonly erro = signal<string | null>(null);

  protected readonly questaoAtual = computed<SimuladoQuestaoResponse | null>(() => {
    const s = this.simulado();
    if (!s) return null;
    return s.questoes[this.indiceAtual()] ?? null;
  });

  protected readonly total = computed(() => this.simulado()?.questoes.length ?? 0);
  protected readonly respondidas = computed(() => Object.keys(this.respostas()).length);

  protected readonly alternativaSelecionada = computed(() => {
    const q = this.questaoAtual();
    if (!q) return null;
    return this.respostas()[q.id] ?? null;
  });

  protected readonly podeFinalizar = computed(
    () => this.respondidas() === this.total() && this.total() > 0,
  );

  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('id');
    const id = Number(param);
    if (!param || Number.isNaN(id)) {
      this.router.navigate(['/cargos']);
      return;
    }
    this.carregar(id);
  }

  private carregar(id: number): void {
    this.carregando.set(true);
    this.simuladoService.buscarPorId(id).subscribe({
      next: (data) => {
        this.simulado.set(data);
        this.carregando.set(false);
        if (data.finalizado) {
          this.router.navigate(['/desempenho']);
        }
      },
      error: () => {
        this.erro.set('Não foi possível carregar o simulado.');
        this.carregando.set(false);
      },
    });
  }

  protected selecionar(alternativaId: number): void {
    const q = this.questaoAtual();
    if (!q || this.enviando()) return;
    this.enviando.set(true);
    this.erro.set(null);
    this.simuladoService
      .responder({ simuladoQuestaoId: q.id, alternativaId })
      .subscribe({
        next: () => {
          this.respostas.update((atual) => ({ ...atual, [q.id]: alternativaId }));
          this.enviando.set(false);
        },
        error: () => {
          this.erro.set('Não foi possível registrar a resposta.');
          this.enviando.set(false);
        },
      });
  }

  protected anterior(): void {
    if (this.indiceAtual() > 0) this.indiceAtual.update((i) => i - 1);
  }

  protected proxima(): void {
    if (this.indiceAtual() < this.total() - 1) this.indiceAtual.update((i) => i + 1);
  }

  protected finalizar(): void {
    const s = this.simulado();
    if (!s || this.finalizando()) return;
    this.finalizando.set(true);
    this.erro.set(null);
    this.simuladoService.finalizar(s.id).subscribe({
      next: () => this.router.navigate(['/desempenho']),
      error: () => {
        this.erro.set('Não foi possível finalizar o simulado.');
        this.finalizando.set(false);
      },
    });
  }

  protected sair(): void {
    this.router.navigate(['/cargos']);
  }
}