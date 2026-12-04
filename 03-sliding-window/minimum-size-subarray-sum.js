/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let l =0;
    let min =Infinity;
    let sum =0;
    for(let r =0;r<nums.length;r++){
        sum = sum+nums[r]
        while(sum>=target){
             min=Math.min(r-l+1,min)
            sum=sum-nums[l]
            l=l+1;
           
        }
    }
    console.log(min)
if(min==Infinity){
    return 0

}
else{
    return min
}
};
