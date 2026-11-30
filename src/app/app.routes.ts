import { Routes } from "@angular/router";
import { PlantiosPageComponent } from "./pages/plantios/plantios-page.component";
import { ImpactoPageComponent } from "./pages/impacto/impacto-page.component";

export const routes: Routes = [
  { path: "", redirectTo: "plantios", pathMatch: "full" },
  {
    path: "plantios",
    component: PlantiosPageComponent,
    title: "Meus plantios · Floresce Conquista",
  },
  {
    path: "impacto",
    component: ImpactoPageComponent,
    title: "Impacto ambiental · Floresce Conquista",
  },
  { path: "**", redirectTo: "plantios" },
];
