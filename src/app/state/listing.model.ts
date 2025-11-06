export interface ListingItem {
  titulo: string;
  precio: string;
  link: string;
  descripcion: string;
  habitaciones: number;
  size: number;
  imagenUrl?: string;
}

export interface ListingResponse {
  status: 'ok' | 'failed';
  message: string;
  items: Record<string, ListingItem> | [];
}

export interface ListingsState {
  totalListings: ListingItem[];
  favoriteIds: string[];
  searchTerm: string;
  sort: { field: keyof ListingItem; order: 'asc' | 'desc' };
  currentPage: number;
  pageSize: number;
}
