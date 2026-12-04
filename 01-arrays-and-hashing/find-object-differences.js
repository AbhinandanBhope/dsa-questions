const obj1 = {
  name: "Abhi",
  age: 25,
  city: "Pune"
};

const obj2 = {
  name: "Abhi",
  age: 26,
  city: "Mumbai"
};

let newObj={}
for( key in obj1){
  console.log(key)
  if(obj1[key]!== obj2[key]){
    newObj[key]=[obj1[key],obj2[key]]
  }
}
console.log(newObj)
