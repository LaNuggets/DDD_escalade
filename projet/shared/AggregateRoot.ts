import type { DomainEvent } from "./DomainEvent";

export abstract class AggregateRoot {
    private readonly recordedEvents: DomainEvent[] = [];

    protected record(event: DomainEvent): void {
        this.recordedEvents.push(event);
    }

    public events(): readonly DomainEvent[] {
        return [...this.recordedEvents];
    }

    public pullEvents(): DomainEvent[] {
        const events = [...this.recordedEvents];
        this.recordedEvents.length = 0;
        return events;
    }
}