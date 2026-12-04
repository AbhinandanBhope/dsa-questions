const users = [
  { id: 1, name: "Abhi" },
  { id: 2, name: "Rahul" },
  { id: 1, name: "Abhi" },
  { id: 3, name: "Amit" },
  { id: 2, name: "Rahul" }
];
let set = new Set();
let newArray =[];
for(let i =0;i<users.length;i++){
  console.log(set.has(users[i].id))
  if(!set.has(users[i].id)){
    newArray.push(users[i])
    console.log(users[i].id)
    set.add(users[i].id)
    
  }
}
console.log(newArray)
