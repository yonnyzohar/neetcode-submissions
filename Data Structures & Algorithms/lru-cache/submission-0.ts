class ListNode {
    public key: number | null = null;
    public value: number | null = null;
    public prev: ListNode | null = null;
    public next: ListNode | null = null;
    constructor(key: number, value: number) {
        this.key = key;
        this.value = value;
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    private capacity: number;
    private map = new Map<number, ListNode>();
    private head: ListNode; // Dummy head (most recent side)
    private tail: ListNode; // Dummy tail (least recent side)

    constructor(capacity: number) {

        this.capacity = capacity;
        this.head = new ListNode(null, null);
        this.tail = new ListNode(null, null);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    get(key: number): number {
        const node = this.map.get(key);
        if (!node) return -1;

        this.moveToFront(node);
        return node.value;
    }

    put(key: number, value: number): void {
        const existing = this.map.get(key);
        if (existing) {
            existing.value = value;
            this.moveToFront(existing);
            return;
        }

        if (this.map.size >= this.capacity) {
            const oldest = this.tail.prev!;
            this.removeNode(oldest);
            this.map.delete(oldest.key);
        }

        const newNode = new ListNode(key, value);
        this.addToFront(newNode);
        this.map.set(key, newNode);
    }

    private moveToFront(node: ListNode): void {
        this.removeNode(node);
        this.addToFront(node);
    }

    private removeNode(node: ListNode): void {
        node.prev!.next = node.next;
        node.next!.prev = node.prev;
    }

    private addToFront(node: ListNode): void {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next!.prev = node;
        this.head.next = node;
    }
}