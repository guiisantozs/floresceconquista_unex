import {
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { ESPECIES } from "../../models/especie.model";
import { hojeLocal, NovoPlantio } from "../../models/plantio.model";
import { PlantioService } from "../../services/plantio.service";
import { PlantioCardComponent } from "../../components/plantio-card/plantio-card.component";
import { IconComponent } from "../../components/icon/icon.component";

@Component({
  selector: "app-plantios-page",
  standalone: true,
  imports: [FormsModule, RouterLink, PlantioCardComponent, IconComponent],
  templateUrl: "./plantios-page.component.html",
})
export class PlantiosPageComponent {
  readonly service = inject(PlantioService);
  readonly especies = ESPECIES;
  readonly formulario = viewChild<ElementRef<HTMLDialogElement>>("formulario");
  readonly filtro = signal("todos");
  readonly mensagem = signal("");
  readonly erro = signal("");
  readonly registrosFiltrados = computed(() =>
    this.service
      .plantios()
      .filter(
        (plantio) =>
          this.filtro() === "todos" || plantio.status === this.filtro(),
      ),
  );
  novo = this.novoRegistro();

  get hoje(): string {
    return hojeLocal();
  }

  abrirFormulario(): void {
    this.erro.set("");
    this.formulario()?.nativeElement.showModal();
  }

  fecharFormulario(): void {
    this.formulario()?.nativeElement.close();
  }

  conterFoco(evento: KeyboardEvent): void {
    if (evento.key !== "Tab") return;
    const elementos =
      this.formulario()?.nativeElement.querySelectorAll<HTMLElement>(
        "button, input, select, textarea",
      );
    if (!elementos?.length) return;
    const primeiro = elementos[0];
    const ultimo = elementos[elementos.length - 1];
    if (evento.shiftKey && evento.target === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && evento.target === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  adicionar(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    try {
      this.service.adicionar(this.novo);
      this.filtro.set("todos");
      this.mensagem.set(
        "Plantio registrado. Seu caderno ganhou uma nova história.",
      );
      this.novo = this.novoRegistro();
      form.resetForm(this.novo);
      this.fecharFormulario();
    } catch (erro) {
      this.erro.set(
        erro instanceof Error
          ? erro.message
          : "Não foi possível cadastrar o plantio.",
      );
    }
  }

  concluir(id: string): void {
    this.service.concluir(id);
    this.mensagem.set(
      "Plantio concluído! A data de realização foi registrada como hoje.",
    );
  }

  remover(id: string): void {
    this.service.remover(id);
    this.mensagem.set("Registro removido do seu caderno.");
  }

  private novoRegistro(): NovoPlantio {
    return {
      especieId: "",
      localizacao: "",
      data: hojeLocal(),
      observacao: "",
      status: "planejado",
    };
  }
}
