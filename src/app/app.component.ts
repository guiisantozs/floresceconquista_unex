import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { PlantioService } from "./services/plantio.service";
import { IconComponent } from "./components/icon/icon.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, IconComponent],
  template: `
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <header class="site-header">
      <a
        class="brand"
        routerLink="/plantios"
        aria-label="Floresce Conquista — início"
      >
        <span class="logo-frame"
          ><img src="assets/logo-floresce.png" alt="" width="64" height="64"
        /></span>
        <span>floresce<span class="brand-small">CONQUISTA</span></span>
      </a>
      <nav aria-label="Navegação principal">
        <a
          routerLink="/plantios"
          routerLinkActive="active"
          ariaCurrentWhenActive="page"
          ><app-icon name="tree" /> Meus plantios</a
        >
        <a
          routerLink="/impacto"
          routerLinkActive="active"
          ariaCurrentWhenActive="page"
          ><app-icon name="leaf" /> Impacto ambiental</a
        >
      </nav>
      <span class="edition"
        ><span class="edition-dot"></span> Edição acadêmica</span
      >
    </header>
    <main id="conteudo" tabindex="-1">
      @if (service.avisoPersistencia()) {
        <div class="storage-warning" role="alert">
          {{ service.avisoPersistencia() }}
        </div>
      }
      <router-outlet />
    </main>
    <footer class="site-footer">
      <span
        >Floresce Conquista <span class="footer-dot">·</span> Pequenas ações,
        uma cidade mais verde.</span
      >
      <span>Vitória da Conquista — BA</span>
    </footer>
  `,
})
export class AppComponent {
  readonly service = inject(PlantioService);
}
