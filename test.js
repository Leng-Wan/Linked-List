import { LinkedList } from "./linkedList.js";

let test = new LinkedList()
console.log(test.append(5))
console.log(test.append(6))
console.log(test.prepend(4))
console.log(test.toString())
console.log(test.insertAt(7,3))
console.log(test.toString())
console.log(test.removeAt(3))
console.log(test.toString())