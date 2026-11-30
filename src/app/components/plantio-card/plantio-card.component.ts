import { DatePipe } from "@angular/common";
import { Component, computed, input, output } from "@angular/core";
import { especiePorId } from "../../models/especie.model";
import { Plantio } from "../../models/plantio.model";
import { IconComponent } from "../icon/icon.component";

@Component({
  selector: "app-plantio-card",
  standalone: true,
  imports: [DatePipe, IconComponent],
  templateUrl: "./plantio-card.component.html",
})
export class PlantioCardComponent {
  readonly plantio = input.required<Plantio>();
  readonly concluir = output<string>();
  readonly remover = output<string>();
  readonly especie = computed(() => especiePorId(this.plantio().especieId));
}
