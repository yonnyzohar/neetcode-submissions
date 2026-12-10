interface MyNode{
    letter:string;
    isEndOfWord: boolean;
    children:Map<string, MyNode>;
}

class PrefixTree {

    children:Map<string, MyNode> = new Map();

    constructor() {

    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {

        this.drill(0, word, this.children)
    }

    private drill(index:number, word:string, map:Map<string, MyNode>):void
    {
        if (index >= word.length) {
            return;
        }

        const char = word[index];
        let node = map.get(char);

        if(!node)
        {
            map.set(char, {letter:char, children:new Map(), isEndOfWord: false});
        }

        node = map.get(word[index]);

        if (index === word.length - 1) {
            node.isEndOfWord = true;
        }
 
        
        this.drill(index+1,word , node.children);
    }

    search(word: string): boolean {
        const lastNode = this.findNode(word);
        return lastNode !== undefined && lastNode.isEndOfWord;
    }

    private findNode(str: string): MyNode | undefined {
        let map = this.children;
        let currentNode: MyNode | undefined;

        for (let i = 0; i < str.length; i++) {
            currentNode = map.get(str[i]);
            if (!currentNode) {
                return undefined;
            }
            map = currentNode.children;
        }

        return currentNode;
    }

    startsWith(prefix: string): boolean {
        return this.findNode(prefix) !== undefined;
    }
}
