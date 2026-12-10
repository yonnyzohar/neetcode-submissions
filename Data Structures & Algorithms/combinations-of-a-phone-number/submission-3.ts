class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits: string): string[] {

        let map:Record<string, string> = {
            "2" : "abc",
            "3" : "def",
            "4" : "ghi",
            "5" : "jkl",
            "6" : "mno",
            "7" : "pqrs",
            "8" : "tuv",
            "9" : "wxyz"
        };
        let res:string[] = [];
        function backTrack(i:number, curStr:string){
          if(curStr.length === digits.length)
          {
            if(curStr !== "")
            {
                res.push(curStr);
            }
            
            return;
          }

          for(let j = 0; j < map[digits[i]].length; j++)
          {
            backTrack(i+1, curStr + map[digits[i]][j]);
          }
        }

        backTrack(0, "");

        return res;

        
    }

    
    
}

