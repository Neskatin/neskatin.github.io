import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

export interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly http = inject(HttpClient);

  /** Most recently pushed public, non-fork repositories. Fails soft to an empty list. */
  latestRepos(user: string, limit = 6): Observable<GithubRepo[]> {
    return this.http
      .get<GithubRepo[]>(`https://api.github.com/users/${user}/repos`, {
        params: { sort: 'pushed', per_page: 30 },
      })
      .pipe(
        map((repos) => repos.filter((r) => !r.fork && !r.archived).slice(0, limit)),
        catchError(() => of([])),
      );
  }
}
