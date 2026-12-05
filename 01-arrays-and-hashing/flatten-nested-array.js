// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

console.log("Try clicking the Run button.");
let arr = [1, 3, 4, [2, 4, 5, [6]]];
let newArray = []
function flat(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flat(arr[i])
    }
    else {
      newArray.push(arr[i])
    }
  }
  return newArray;
}
console.log(flat(arr))