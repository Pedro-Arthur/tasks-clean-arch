export interface UseCase<S, T> {
  execute(params: S): Promise<T>;
}

export interface UseCaseNoParams<T> {
  execute(): Promise<T>;
}
