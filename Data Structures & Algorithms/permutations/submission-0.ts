class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums: number[]): number[][] {
        if(nums.length === 0)
        {
            return [[]];
        }

        let perms = this.permute(nums.slice(1));
        let res = [];
        for(let i = 0; i < perms.length; i++)
        {
            let perm = perms[i];
            for(let j = 0; j < perm.length+1; j++)
            {
                let pCopy = [...perm];
                pCopy.splice(j, 0, nums[0]);
                res.push(pCopy);
            }
        }
        return res;
    }
}
