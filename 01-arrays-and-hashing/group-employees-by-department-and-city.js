const employees = [
  { name: "Abhi", department: "IT", city: "Pune" },
  { name: "Rahul", department: "HR", city: "Mumbai" },
  { name: "Amit", department: "IT", city: "Pune" },
  { name: "Priya", department: "IT", city: "Mumbai" },
  { name: "Neha", department: "HR", city: "Mumbai" }
];
let newObj ={}
for(let i =0;i<employees.length;i++){
  if(newObj.hasOwnProperty(employees[i].department+"_"+employees[i].city)){
    
    newObj[employees[i].department+"_"+employees[i].city].push(employees[i])
    
  }
  else{
        newObj[employees[i].department+"_"+employees[i].city]=[]
     newObj[employees[i].department+"_"+employees[i].city].push(employees[i])
    
  }
}
console.log(newObj)
