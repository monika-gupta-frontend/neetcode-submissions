class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
         let freq={}
        for(let value of nums){
           freq[value]=(freq[value] || 0) +1 
        }
        let keys=Object.keys(freq)
        let sortedValue=keys.sort((a,b)=>freq[b]-freq[a])
       let array=[]
        for(let i=0;i<k;i++){
            array.push(Number(sortedValue[i]));
        }
       return array
    }
}
