const scores = {
  Abhi: 85,
  Rahul: 92,
  Amit: 78,
  Priya: 96,
  Neha: 88
  
};

let newObj ={};
let maxKey =-Infinity;
let maxKey2 ='';
for(newEle in scores){
  console.log(newEle)
  console.log(scores[newEle])
  if(maxKey<scores[newEle]){
    maxKey=scores[newEle];
 maxKey2 =newEle;
    
  }
  
}
newObj[maxKey2]=scores[ maxKey2]
console.log(newObj)
