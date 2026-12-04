const users = [
  { id: 1, name: "A", department: "IT" },
  { id: 2, name: "B", department: "HR" },
  { id: 3, name: "C", department: "IT" },
  { id: 4, name: "D", department: "HR" },
  { id: 5, name: "E", department: "Finance" }
];
let newMap ={}
for(let i =0;i<users.length;i++){
  if(newMap.hasOwnProperty(users[i].department)){
    newMap[users[i].department].push(users[i])
  }
  else{
     newMap[users[i].department]=[];
     newMap[users[i].department].push(users[i])
  }
}
console.log(newMap)
