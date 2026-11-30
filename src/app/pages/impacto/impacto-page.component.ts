import { Component, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { PlantioService } from "../../services/plantio.service";
import { IconComponent } from "../../components/icon/icon.component";

@Component({
  selector: "app-impacto-page",
  standalone: true,
  imports: [FormsModule, RouterLink, IconComponent],
  templateUrl: "./impacto-page.component.html",
})
export class ImpactoPageComponent {
  readonly service = inject(PlantioService);
  readonly mensagem = signal("");
  readonly erro = signal("");
  meta = this.service.meta();

  salvarMeta(form: NgForm): void {
    this.mensagem.set("");
    this.erro.set("");
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    try {
      this.service.definirMeta(this.meta);
      this.mensagem.set("Meta atualizada. Cada árvore conta!");
    } catch (erro) {
      this.erro.set(erro instanceof Error ? erro.message : "Confira sua meta.");
    }
  }
}
