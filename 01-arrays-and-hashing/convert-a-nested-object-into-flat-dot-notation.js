const obj = {
  user: {
    name: "Abhi",
    address: {
      city: "Pune",
      state: "Maharashtra"
    }
  },
  age: 25
};
let result ={}
function faltern(obj ,newKey=""){
  for(let ele in obj){
    let newKry2 = newKey ? newKey + "."+ ele :ele;

    if(typeof obj[ele]=='object' && !Array.isArray(obj[ele]) && obj[ele] !== null ){
    faltern(obj[ele],newKry2)
    }
    else{
      
      result[newKry2] = obj[ele];
    }

    
  }
  
}
faltern(obj);
console.log(result);
