class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board: string[][], word: string): boolean {
        for(let row = 0; row < board.length; row++)
        {
            for(let col = 0; col < board[row].length; col++)
            {
                let res = this.drill(board, row, col, word, 0, new Map<string, boolean>());
                if(res)
                {
                    return true;
                }
                

            }
        }
        return false;
    }

    private drill(board: string[][], row:number, col:number, word:string,pos:number, map:Map<string, boolean> ):boolean
    {
        if(row < 0 || col < 0 || row >= board.length || col >= board[row].length)
        {
            return false;
        }
        if(board[row][col] === word[pos])
        {
            let key = row + "_" + col;
            if(map.get(key))
            {
                return false;
            }

            map.set(key, true);

            if(pos === word.length-1)
            {
                return true;
            }

            const found =
                this.drill(board, row - 1, col, word, pos + 1, map) ||
                this.drill(board, row, col - 1, word, pos + 1, map) ||
                this.drill(board, row, col + 1, word, pos + 1, map) ||
                this.drill(board, row + 1, col, word, pos + 1, map);
                map.delete(key); // backtrack

            return found;
        }
        else{
            return false;
        }
    }
}
