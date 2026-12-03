import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewsListModel } from './news-list-model';

describe('NewsListModel', () => {
  let component: NewsListModel;
  let fixture: ComponentFixture<NewsListModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsListModel],
    }).compileComponents();

    fixture = TestBed.createComponent(NewsListModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
