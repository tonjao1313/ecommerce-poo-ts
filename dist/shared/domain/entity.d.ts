declare abstract class Entity<T> {
    private _id;
    get id(): string;
    private set id(value);
    constructor(id?: string);
    equals(object?: Entity<T>): boolean;
    static validUUID(UUID: string): boolean;
}
export { Entity };
//# sourceMappingURL=entity.d.ts.map