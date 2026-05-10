import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { QuestaoService } from '../../services/questao';

interface AlternativaForm {
  texto: FormControl<string>;
  correta: FormControl<boolean>;
  ordem: FormControl<number>;
}

@Component({
  selector: 'app-cadastro-questao',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-questao.html',
  styleUrl: './cadastro-questao.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CadastroQuestao {
  private readonly fb = inject(FormBuilder);
  private readonly questaoService = inject(QuestaoService);
  private readonly router = inject(Router);

  protected readonly enviando = signal(false);
  protected readonly erro = signal<string | null>(null);
  protected readonly sucesso = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    enunciado: ['', [Validators.required, Validators.minLength(10)]],
    imagemEnunciado: [''],
    disciplinaId: [1, [Validators.required, Validators.min(1)]],
    alternativas: this.fb.array<FormGroup<AlternativaForm>>(
      [
        this.criarAlternativa(1, true),
        this.criarAlternativa(2, false),
        this.criarAlternativa(3, false),
        this.criarAlternativa(4, false),
      ],
      [Validators.minLength(2)],
    ),
  });

  protected get alternativas(): FormArray<FormGroup<AlternativaForm>> {
    return this.form.controls.alternativas;
  }

  private criarAlternativa(ordem: number, correta = false): FormGroup<AlternativaForm> {
    return this.fb.nonNullable.group<AlternativaForm>({
      texto: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(1)]),
      correta: this.fb.nonNullable.control(correta),
      ordem: this.fb.nonNullable.control(ordem),
    });
  }

  protected adicionarAlternativa(): void {
    this.alternativas.push(this.criarAlternativa(this.alternativas.length + 1));
  }

  protected removerAlternativa(index: number): void {
    if (this.alternativas.length <= 2) return;
    this.alternativas.removeAt(index);
    this.alternativas.controls.forEach((ctrl, i) => ctrl.controls.ordem.setValue(i + 1));
  }

  protected marcarComoCorreta(index: number): void {
    this.alternativas.controls.forEach((ctrl, i) => {
      ctrl.controls.correta.setValue(i === index);
    });
  }

  protected salvar(): void {
    const temCorreta = this.alternativas.controls.some((c) => c.controls.correta.value);

    if (this.form.invalid || !temCorreta || this.enviando()) {
      this.form.markAllAsTouched();
      if (!temCorreta) {
        this.erro.set('Selecione uma alternativa correta.');
      }
      return;
    }

    this.enviando.set(true);
    this.erro.set(null);
    this.sucesso.set(false);

    this.questaoService.criar(this.form.getRawValue()).subscribe({
      next: () => {
        this.sucesso.set(true);
        this.enviando.set(false);
        this.form.reset({
          enunciado: '',
          imagemEnunciado: '',
          disciplinaId: 1,
        });
        this.alternativas.clear();
        [1, 2, 3, 4].forEach((ordem, i) =>
          this.alternativas.push(this.criarAlternativa(ordem, i === 0)),
        );
      },
      error: () => {
        this.erro.set('Não foi possível cadastrar a questão.');
        this.enviando.set(false);
      },
    });
  }

  protected voltar(): void {
    this.router.navigate(['/cargos']);
  }
}
