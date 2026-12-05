class LRUCache {
    private capacity: number;
    private map = new Map<number, number>();
   
    constructor(capacity: number) {
        this.capacity = capacity;
    }

    get(key: number): number {
        if (!this.map.has(key)) return -1;
        const val = this.map.get(key)!;
        this.map.delete(key);
        this.map.set(key, val);
        return val;
    }

    put(key: number, val: number): void {
        this.map.delete(key);
        this.map.set(key, val);

        if (this.map.size > this.capacity) {
            const oldest = this.map.keys().next().value!;
            this.map.delete(oldest);
        }

    }
}