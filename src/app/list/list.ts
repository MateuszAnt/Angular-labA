import { Component, signal } from '@angular/core';
import {FormsModule} from '@angular/forms';


@Component({
  selector: 'app-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {

  newItem = signal('');

  items = signal<string[]>([]);

  addItem() {
    const text = this.newItem().trim();

    if (text.length > 0) {
      this.items.update(list => [...list, text]);
      this.newItem.set('');
    }
  }

  removeItem(index: number) {
    this.items.update(list => list.filter((_, i) => i !== index));
  }
}
