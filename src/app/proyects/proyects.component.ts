import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CardComponent } from '../card/card.component';
import { Cards, Card } from '../types/interfaces';

@Component({
  selector: 'app-proyects',
  imports: [CardComponent],
  templateUrl: './proyects.component.html',
  styleUrl: './proyects.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProyectsComponent {
  readonly featured: Card | undefined = Cards.find(c => c.featured);
  readonly others: Card[] = Cards.filter(c => !c.featured);
}
