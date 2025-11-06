import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class PaginationService {
  constructor(private router: Router, private route: ActivatedRoute) {}

  updateUrl(page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page + 1 },
      queryParamsHandling: 'merge',
    });
  }

  getCurrentPage(): number {
    const page = this.route.snapshot.queryParamMap.get('page');
    return page ? +page - 1 : 0;
  }
}
