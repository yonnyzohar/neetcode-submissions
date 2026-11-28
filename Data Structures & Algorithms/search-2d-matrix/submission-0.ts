class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        for(let row = 0; row < matrix.length; row++){
            let entry = matrix[row];
            let start = entry[0];
            let end = entry[entry.length-1];
            if(start <= target && end >= target){
                let l = 0;
                let r = entry.length - 1;

                while (l <= r) {
                    const mid = l + Math.floor((r - l) / 2);

                    if (entry[mid] === target) {
                        return true;
                    } else if (target > entry[mid]) {
                        l = mid + 1;
                    } else {
                        r = mid - 1;
                    }
                }
            }
        }
        return false;
    }
}
