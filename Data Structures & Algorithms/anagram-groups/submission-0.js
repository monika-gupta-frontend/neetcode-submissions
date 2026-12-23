class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let group=new Map()
      for(let str of strs){
            const frequency = Array(26).fill(0);
          for(let char of str){
               let index = char.charCodeAt(0) - 97;
               frequency[index]++;
          }
                const key = frequency.join(",");
        

      
      if(!group.has(key)){
          group.set(key,[]) 
      }
      group.get(key).push(str)
     
      }
   return Array.from(group.values())
}
}