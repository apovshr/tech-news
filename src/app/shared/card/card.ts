import { Component, Input } from '@angular/core';
import {NewsListModel} from '../models/news-list-model/news-list-model';
import {DatePipe, DecimalPipe, TitleCasePipe} from '@angular/common';

@Component({
  imports: [DatePipe, DecimalPipe, TitleCasePipe],
  selector: 'tn-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  @Input({required : true}) news!: NewsListModel;

  onCardClick(): void {
    console.log('you clicked');
  }
}
