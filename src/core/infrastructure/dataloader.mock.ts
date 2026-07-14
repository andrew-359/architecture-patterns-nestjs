export class DataLoaderMock<K, V> {
  constructor(private batchLoadFn: (keys: readonly K[]) => Promise<V[]>) {}
  async load(key: K): Promise<V> { 
    return (await this.batchLoadFn([key]))[0]; 
  }
}
