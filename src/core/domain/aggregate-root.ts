export interface IDomainEvent {
  topic: string;
}

export abstract class AggregateRoot {
  private _domainEvents: IDomainEvent[] = []; 

  protected addDomainEvent(event: IDomainEvent): void {
    this._domainEvents.push(event);
  }

  public clearDomainEvents(): IDomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
}
