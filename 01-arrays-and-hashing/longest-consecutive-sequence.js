/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let  myMap = new Set(nums);
    

    let max =0;
    if(nums.length==0){
        return 0
    }
   
    for (let num of myMap){

        if(!myMap.has(num-1)){
            count =1;
            while(myMap.has(num+count)){
              

                if(count>max){
                    max =count;
                }
  count =count+1;

            }
        

        }
       
    }

    return max+1;
    
};