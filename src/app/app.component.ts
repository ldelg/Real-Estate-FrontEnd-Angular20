import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { ListingsStore } from './state/listing.store';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ListingItem } from './state/listing.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [ListingsStore],
})
export class AppComponent {
  private readonly store = inject(ListingsStore);
  sortOrder = signal<'asc' | 'desc'>('asc');
  searchTerm = this.store.searchTerm();

  onSearchInput(event: Event): void {
    const inputValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.store.updateSearch(inputValue);
  }

  getSortIndicator(field: string): string {
    const sort = this.store.sort();
    return sort.field === field ? (sort.order === 'asc' ? ' ↑' : ' ↓') : '';
  }

  changeSorting(sortCategory: keyof ListingItem): void {
    this.store.setSort(sortCategory);
  }

  resetFilers(): void {
    this.store.resetFilters();
    (document.querySelector('.search') as HTMLInputElement).value = '';
  }

  isResetVisible(): boolean {
    return this.store.isResetVisible();
  }
}
