class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let map:Map<number, number> = new Map();
        for(let i = 0; i < nums.length; i++)
        {
            let val = 0;
            if(!map.has(nums[i]))
            {
                map.set(nums[i],1);
            }
            else{
                val = map.get(nums[i]);
                map.set(nums[i],val+1);
            }
        }
        const sortedEntries = [...map.entries()].sort((a, b) => b[1] - a[1]);
        let res = [];
        for(let i = 0; i < k; i++)
        {
            res.push(sortedEntries[i][0]);
        }
        return res;
    }
}

