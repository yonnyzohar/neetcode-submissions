class MinNodeHeap {
    private heap: ListNode[] = [];

    get size(): number {
        return this.heap.length;
    }

    push(node: ListNode): void {
        this.heap.push(node);
        this.bubbleUp(this.heap.length - 1);
    }

    pop(): ListNode | undefined {
        if (this.heap.length === 0) return undefined;
        const min = this.heap[0];
        const last = this.heap.pop()!;
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.bubbleDown(0);
        }
        return min;
    }

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[index].val >= this.heap[parentIndex].val) break;
            const temp = this.heap[index];
            this.heap[index] = this.heap[parentIndex];
            this.heap[parentIndex] = temp;
            index = parentIndex;
        }
    }

    private bubbleDown(index: number): void {
        const length = this.heap.length;
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            let smallest = index;

            if (left < length && this.heap[left].val < this.heap[smallest].val) {
                smallest = left;
            }
            if (right < length && this.heap[right].val < this.heap[smallest].val) {
                smallest = right;
            }
            if (smallest === index) break;

            const temp = this.heap[index];
            this.heap[index] = this.heap[smallest];
            this.heap[smallest] = temp;
            index = smallest;
        }
    }
}

class Solution {
    mergeKLists(lists: Array<ListNode | null>): ListNode | null {
        const minHeap = new MinNodeHeap();
        for (const head of lists) {
            if (head !== null) {
                minHeap.push(head);
            }
        }

        const dummy = new ListNode(0);
        let curr = dummy;

        while (minHeap.size > 0) {
            const smallest = minHeap.pop()!;
            curr.next = smallest;
            curr = curr.next;

            if (smallest.next !== null) {
                minHeap.push(smallest.next);
            }
        }

        return dummy.next;
    }
}