import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ItemComponent } from '../item/item.component';
import { FolderComponent } from '../folder/folder.component';

@Component({
  selector: 'app-item-selector',
  imports: [ItemComponent, FolderComponent],
  templateUrl: './item-selector.component.html',
  styleUrl: './item-selector.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemSelectorComponent {}
