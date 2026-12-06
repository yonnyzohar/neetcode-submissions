
class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    search(nums: number[], target:number): number {
        let l = 0;
        let r = nums.length-1;
        let minVal = Infinity;
        let cutIndex = 0;

        while(l <= r){
            let m = Math.floor((r-l)/2)+l;

            if(nums[m] < minVal)
            {
                minVal = nums[m];
                cutIndex = m;
            }
            
            //if the middle number is bigger than the left, we need to set the left to the middle + 1 and search the right
            if(nums[m] > nums[r]){
                l = m+1;
            }
            else{
                r = m-1;
            }
        }   

        if (target >= nums[cutIndex] && target <= nums[nums.length - 1]) {
            l = cutIndex;
            r = nums.length-1;
        }
        else{
            l = 0;
            r = cutIndex-1;
        }

        while(l <= r){
            let m = Math.floor((r-l)/2)+l;

            if(nums[m] === target)
            {
                return m;
            }
            
            //if the middle number is bigger than the left, we need to set the left to the middle + 1 and search the right
            if (nums[m] < target) {
                l = m+1;
            }
            else{
                r = m-1;
            }
        } 


        return -1;
    }
}
