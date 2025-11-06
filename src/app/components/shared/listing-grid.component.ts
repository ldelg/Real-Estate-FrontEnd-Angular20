import { CommonModule } from '@angular/common';
import { Component, input, Output, EventEmitter } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ListingItem } from '../../state/listing.model';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-listing-grid',
  standalone: true,
  imports: [CommonModule, MatPaginatorModule, MatIconModule],
  templateUrl: './listing-grid.component.html',
  styleUrl: './listing-grid.component.scss',
})
export class ListingGridComponent {
  items = input.required<ListingItem[]>();
  total = input.required<number>();
  pageSize = input.required<number>();
  pageIndex = input.required<number>();
  isFavourite = input.required<(id: string) => boolean>();

  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() onFavorite = new EventEmitter<string>();

  openLink(url: string) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
