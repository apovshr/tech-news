import { Component, Input } from '@angular/core';
import { NewsListModel, typeOfContent } from '../models/news-list-model/news-list-model';
import {DatePipe, DecimalPipe, TitleCasePipe} from '@angular/common';

@Component({
  imports: [DatePipe, DecimalPipe, TitleCasePipe],
  selector: 'tn-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  @Input({required : true}) news!: NewsListModel;
  @Input({required : true}) contentType!: typeOfContent;
  @Input({required : true}) likesPerHour!: number;

  ct = typeOfContent;


  onCardClick(): void {
    console.log('you clicked');
  }
}
