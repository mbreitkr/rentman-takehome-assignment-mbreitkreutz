import { Component, input } from '@angular/core';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-folder',
  imports: [ItemComponent],
  templateUrl: './folder.component.html',
  styleUrl: './folder.component.scss',
})
export class FolderComponent {
  readonly folderId = input.required<string>();
  readonly folderLabel = input.required<string>();
}
