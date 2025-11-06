import { Component, inject, signal, computed } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ListingsStore } from '../../state/listing.store';
import { ListingGridComponent } from '../shared/listing-grid.component';
import { PaginationService } from '../../pagination.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ListingGridComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly store = inject(ListingsStore);
  private readonly paginationService = inject(PaginationService);
  currentPage = this.store.currentPage;
  pageSize = this.store.pageSize;
  homeView = this.store.homeView;
  totalListings = this.store.filteredListings;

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
