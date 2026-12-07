class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {
        let map:Map<number, boolean> = new Map();
        for(let i = 0; i < nums.length; i++)
        {
            if(map.has(nums[i])){
                return nums[i];
            }   
            map.set(nums[i], true)
        }
    }
}
