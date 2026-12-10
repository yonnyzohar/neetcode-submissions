interface Pos{
    row:number;
    col:number;
}

export class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n: number): string[][] {

        let results:string[][] = [];
        let board:string[][] = [];
        for(let row:number = 0; row < n; row++)
        {
            board.push([]);
            for(let col:number = 0; col < n; col++)
            {
                board[row].push(".");
            }
        }

        let currQueen = 0;
        let currQueenPos:Pos = {row:0, col:0};
        let positions:Pos[] = [];
        while(true)
        {
            let queenPositioned = false;
            currQueenPos = positions[currQueen];
            if(!currQueenPos)
            {
                currQueenPos = {row:currQueen, col:0};
                positions[currQueen] = currQueenPos;
            }
            //check up
            let validPosition = getValidPos(currQueenPos,-1,0);
            if(validPosition)
            {
                //check down
                validPosition = getValidPos(currQueenPos,1,0);
                if(validPosition)
                {
                    //check diagonally top right
                    validPosition = getValidPos(currQueenPos,-1,1);

                    if(validPosition)
                    {
                        //check diagonally top left
                        validPosition = getValidPos(currQueenPos,-1,-1);

                        if(validPosition)
                        {
                            //check diagonally bottom right
                            validPosition = getValidPos(currQueenPos,1,1);

                            if(validPosition)
                            {
                                //check diaginally bottom left
                                validPosition = getValidPos(currQueenPos,1,-1);

                                 if(validPosition)
                                 {
                                    board[currQueenPos.row][currQueenPos.col] = "Q";
                                    queenPositioned = true;
                                    
                                 }
                            }
                        }
                    }
                }
            }
            //if queen is positioned
            if(queenPositioned)
            {
                //move to the next queen
                currQueen++;
                //if this is the last queen we are done!
                if(currQueen === n)
                {
                    // Save current board as array of strings
                    let snapshot: string[] = [];
                    for (let r = 0; r < n; r++) {
                        snapshot.push(board[r].join(""));
                    }
                    results.push(snapshot);

                    // Undo the last queen and advance its column to keep searching
                    currQueen--;
                    currQueenPos = positions[currQueen];
                    board[currQueenPos.row][currQueenPos.col] = ".";

                    while (currQueenPos.col === n - 1) {
                        positions.pop();
                        currQueen--;
                        if (currQueen < 0) {
                            return results;
                        }
                        currQueenPos = positions[currQueen];
                        board[currQueenPos.row][currQueenPos.col] = ".";
                    }
                    currQueenPos.col++;

                    //break;
                }
            }
            else{

                //queen was not positioned
                while(currQueenPos.col === n-1)
                {
                    positions.pop();
                    currQueen--;
                    if (currQueen < 0) return results;
                    currQueenPos = positions[currQueen];//this is the previous queen which was positioned
                    board[currQueenPos.row][currQueenPos.col] = ".";//undo adding
                }

                currQueenPos.col++;
            }
        }


        function getValidPos( _currQueenPos:Pos, rowDir:number, colDir:number):boolean
        {
            let row = _currQueenPos.row;
            let col = _currQueenPos.col;

            while(true)
            {
                if(row < 0 || row == n || col < 0 || col == n)
                {
                    return true;
                }

                if(board[row][col] === "Q")
                {
                    return false;
                }

                row += rowDir;
                col += colDir;
            }
        }

        

        return results;
    }
}
