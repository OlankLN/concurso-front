import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CargoResponse, CargoService } from '../../services/cargo';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-lista-cargos',
  imports: [RouterLink],
  templateUrl: './lista-cargos.html',
  styleUrl: './lista-cargos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaCargos implements OnInit {
  private readonly cargoService = inject(CargoService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly cargos = signal<CargoResponse[]>([]);
  protected readonly carregando = signal(false);
  protected readonly isMaster = signal(false);

  ngOnInit(): void {
    this.isMaster.set(this.authService.getRole() === 'MASTER');
    this.carregarCargos();
  }

  private carregarCargos(): void {
    this.carregando.set(true);
    this.cargoService.listar().subscribe({
      next: (data) => {
        this.cargos.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.carregando.set(false);
        this.authService.logout();
        this.router.navigate(['/login']);
      },
    });
  }

  protected iniciarSimulado(cargoId: number): void {
    this.router.navigate(['/simulado/iniciar', cargoId]);
  }

  protected sair(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
