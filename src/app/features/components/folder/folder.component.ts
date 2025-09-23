import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal,
} from '@angular/core';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-folder',
  imports: [ItemComponent],
  templateUrl: './folder.component.html',
  styleUrl: './folder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FolderComponent {
  readonly folderId = input.required<string>();
  readonly folderLabel = input.required<string>();

  protected readonly isFolderExpanded = signal(true);

  onChevronClick() {
    this.isFolderExpanded.update((s) => !s);
  }
}
