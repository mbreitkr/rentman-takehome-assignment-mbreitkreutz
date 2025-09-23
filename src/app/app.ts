import { Component } from '@angular/core';
import { ItemSelectorComponent } from './features/components/item-selector/item-selector.component';

@Component({
  selector: 'app-root',
  imports: [ItemSelectorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
