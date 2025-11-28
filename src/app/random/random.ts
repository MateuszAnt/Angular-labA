import {Component, Input, signal} from '@angular/core';
import {RandomService} from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {

  @Input() max: number = 10;

  value = signal(0);
  comment = signal('');
  color = signal('');

  constructor(private randomService: RandomService) {
  }

  generate(): void {
    const number = this.randomService.getRandom(this.max);
    this.value.set(number);

    if (number <= this.max / 2) {
      this.comment.set("Liczba jest w dolnej połowie zakresu");
      this.color.set("green");
    } else {
      this.comment.set("Liczba jest w górnej połowie zakresu");
      this.color.set("red");
    }

  }
}
