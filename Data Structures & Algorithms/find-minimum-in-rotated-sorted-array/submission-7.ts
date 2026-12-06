class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let l = 0;
        let r = nums.length-1;
        let minVal = Infinity;

        while(l <= r){
            let m = Math.floor((r-l)/2)+l;
            minVal = Math.min(nums[m], minVal);
            //if the middle number is bigger than the left, we need to set the left to the middle + 1 and search the right
            if(nums[m] > nums[r]){
                l = m+1;
            }
            else{
                r = m-1;
            }
        }   

        return minVal;
        
    }
}
