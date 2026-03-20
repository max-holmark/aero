import { Directive, input } from '@angular/core';

@Directive({
  selector: 'button[aeroButton]',
  host: {
    'class': 'aero-button',
    '[class.aero-button--primary]': 'variant() === "primary"',
    '[class.aero-button--secondary]': 'variant() === "secondary"',
    '[class.aero-button--ghost]': 'variant() === "ghost"',
    '[disabled]': 'disabled()',
  },
})
export class Button {
  variant = input<'primary' | 'secondary' | 'ghost'>('primary');
  disabled = input<boolean>(false);
}
