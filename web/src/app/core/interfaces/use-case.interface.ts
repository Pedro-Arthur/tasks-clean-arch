import { Observable } from 'rxjs';

export interface UseCase<S, T> {
  execute(params: S): Observable<T>;
}

export interface UseCaseNoParams<T> {
  execute(): Observable<T>;
}
