import {
  signalStore,
  withState,
  withMethods,
  patchState,
  withComputed,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

import { computed, inject } from '@angular/core';
import { ListingService } from './listing.service';
import { filter, map, tap } from 'rxjs';
import { ListingItem, ListingsState } from './listing.model';

const initialState: ListingsState = {
  totalListings: [],
  favoriteIds: [],
  searchTerm: '',
  sort: { field: '' as keyof ListingItem, order: 'asc' },
  currentPage: 0,
  pageSize: 2,
};

const filterByTerm = (items: ListingItem[], term: string) => {
  const t = term.toLowerCase();
  return items.filter(
    (item) =>
      item.titulo.toLowerCase().includes(t) ||
      item.descripcion.toLowerCase().includes(t)
  );
};

const sortListings = (
  list: ListingItem[],
  sort: { field: keyof ListingItem; order: 'asc' | 'desc' }
) => {
  const direction = sort.order === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    return (Number(a[sort.field]) - Number(b[sort.field])) * direction;
  });
};

export const ListingsStore = signalStore(
  withState(initialState),
  withComputed((store) => {
    const allFavorites = computed(() =>
      store
        .totalListings()
        .filter((item) => store.favoriteIds().includes(item.link))
    );

    const filteredAllFavorites = computed(() =>
      filterByTerm(allFavorites(), store.searchTerm())
    );

    const filteredListings = computed(() =>
      filterByTerm(store.totalListings(), store.searchTerm())
    );

    return {
      filteredAllFavorites,
      filteredListings,
      homeView: computed(() => {
        const list = sortListings(filteredListings(), store.sort());
        const start = store.currentPage() * store.pageSize();
        return list.slice(start, start + store.pageSize());
      }),
      favoritedView: computed(() => {
        const list = sortListings(filteredAllFavorites(), store.sort());
        const start = store.currentPage() * store.pageSize();
        return list.slice(start, start + store.pageSize());
      }),
    };
  }),

  withMethods((store) => {
    const listingService = inject(ListingService);
    const _isFavorited = (id: string) => store.favoriteIds().includes(id);

    return {
      loadListings: rxMethod(() =>
        listingService.getListings().pipe(
          filter((data) => data.status === 'ok'),
          map((data) => Object.values(data.items)),
          tap((items) => {
            patchState(store, { totalListings: items });
          })
        )
      ),

      updateSearch: (searchTerm: string) => {
        patchState(store, { searchTerm, currentPage: 0 });
      },

      toggleFavorite: (id: string) => {
        const isFavorited = _isFavorited(id);
        const updatedFavorites = isFavorited
          ? store.favoriteIds().filter((favId) => favId !== id)
          : [...store.favoriteIds(), id];
        patchState(store, { favoriteIds: updatedFavorites });
        listingService.toggleFavorite(id, !isFavorited).subscribe();
      },

      setSort: (field: keyof ListingItem) => {
        const current = store.sort();
        const isTogglingField = current.field === field;
        const order =
          isTogglingField && current.order === 'asc' ? 'desc' : 'asc';
        const newField = isTogglingField ? field : field;
        patchState(store, { sort: { field: newField, order } });
      },

      resetFilters: () => {
        patchState(store, {
          searchTerm: '',
          sort: { field: '' as keyof ListingItem, order: 'asc' },
        });
      },

      isResetVisible: () => {
        const sort = store.sort();
        const searchTerm = store.searchTerm();
        return sort.field !== initialState.sort.field || searchTerm !== '';
      },

      setPage: (index: number, size: number) => {
        patchState(store, { currentPage: index, pageSize: size });
      },

      isFavorite: (id: string) => _isFavorited(id),
    };
  })
);
