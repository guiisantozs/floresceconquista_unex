import { Component, input } from "@angular/core";

@Component({
  selector: "app-icon",
  standalone: true,
  template: `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <use [attr.href]="'assets/ui-icons.svg#' + name()" />
  </svg>`,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 1.25em;
        height: 1.25em;
        flex: none;
      }
      svg {
        width: 100%;
        height: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.7;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    `,
  ],
})
export class IconComponent {
  readonly name = input.required<string>();
}
