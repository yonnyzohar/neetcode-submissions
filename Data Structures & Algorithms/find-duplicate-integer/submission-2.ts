class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {

        let slow1:number = 0;
        let fast:number = 0;

        while(true)
        {
            slow1 = nums[slow1];
            fast = nums[fast];
            fast = nums[fast];

            if(slow1 === fast)
            {
                break;
            }
        }

        let slow2:number = 0;
        while(true)
        {
            slow1 = nums[slow1];
            slow2 = nums[slow2];

            if(slow1 === slow2)
            {
                break;
            }
        }

        return slow1;

        /*
        let map:Map<number, boolean> = new Map();
        for(let i = 0; i < nums.length; i++)
        {
            if(map.has(nums[i])){
                return nums[i];
            }   
            map.set(nums[i], true)
        }
        */
    }
}
