import { Component } from '@angular/core';
import {NewsListModel} from '../../shared/models/news-list-model/news-list-model';
import {MockData} from '../../shared/mock-data';
import {Card} from '../../shared/card/card';
import {newsStatus} from '../../shared/models/news-list-model/news-list-model';

@Component({
  imports: [Card],
  selector: 'tn-news-list',
  styleUrl: './news-list.css',
  templateUrl: './news-list.html',
})
export class NewsList {
  newsList: NewsListModel[] = [];

  ngOnInit(): void {
    this.filterPublishedNews();
  }

  filterPublishedNews(): void {
    this.newsList = MockData.filter((item) => item.status === newsStatus.Published);
  }
}
