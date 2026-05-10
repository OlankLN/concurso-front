import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CargoResponse, CargoService } from '../../services/cargo';
import { SimuladoService } from '../../services/simulado';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-iniciar-simulado',
  imports: [CommonModule],
  templateUrl: './iniciar-simulado.html',
  styleUrl: './iniciar-simulado.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IniciarSimulado implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cargoService = inject(CargoService);
  private readonly simuladoService = inject(SimuladoService);

  protected readonly cargo = signal<CargoResponse | null>(null);
  protected readonly carregando = signal(false);
  protected readonly enviando = signal(false);
  protected readonly erro = signal<string | null>(null);

  private cargoId = 0;

  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('cargoId');
    const id = Number(param);

    if (!param || Number.isNaN(id)) {
      this.router.navigate(['/cargos']);
      return;
    }

    this.cargoId = id;
    this.carregarCargo();
  }

  private carregarCargo(): void {
    this.carregando.set(true);
    this.cargoService.buscarPorId(this.cargoId).subscribe({
      next: (data) => {
        this.cargo.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar o cargo selecionado.');
        this.carregando.set(false);
      },
    });
  }

  protected iniciar(): void {
    if (this.enviando()) return;

    this.enviando.set(true);
    this.erro.set(null);

    this.simuladoService
      .iniciar({ cargoId: this.cargoId })
      .subscribe({
        next: (simulado) => this.router.navigate(['/simulado', simulado.id]),
        error: () => {
          this.erro.set('Não foi possível iniciar o simulado. Tente novamente.');
          this.enviando.set(false);
        },
      });
  }

  protected voltar(): void {
    this.router.navigate(['/cargos']);
  }
}