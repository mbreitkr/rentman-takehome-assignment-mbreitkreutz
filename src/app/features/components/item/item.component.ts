import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.component.html',
  styleUrl: './item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemComponent {
  readonly itemId = input.required<string>();
  readonly itemLabel = input.required<string>();
  readonly isLabelBold = input(false);
}
