import { Component, inject, signal } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ListingsStore } from '../../state/listing.store';
import { ListingGridComponent } from '../shared/listing-grid.component';
import { PaginationService } from '../../pagination.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-favorited',
  standalone: true,
  imports: [ListingGridComponent, MatIconModule],
  templateUrl: './favorited.component.html',
  styleUrl: './favorited.component.scss',
})
export class FavoritedComponent {
  private readonly store = inject(ListingsStore);
  private readonly paginationService = inject(PaginationService);
  currentPage = this.store.currentPage;
  pageSize = this.store.pageSize;
  favoritedView = this.store.favoritedView;
  allFavorited = this.store.filteredAllFavorites;

  constructor() {
    const page = this.paginationService.getCurrentPage();
    this.store.setPage(page, this.store.pageSize());
  }

  toggleFavourite(itemId: string): void {
    this.store.toggleFavorite(itemId);
  }

  isItemFavourite = (itemId: string): boolean => {
    return this.store.isFavorite(itemId);
  };

  onPageChange(event: PageEvent) {
    this.store.setPage(event.pageIndex, event.pageSize);
    this.paginationService.updateUrl(event.pageIndex);
  }
}
