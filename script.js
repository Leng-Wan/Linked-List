class Node 
{
  constructor(value)
  {
    this.value = value;
    this.nextNode = null;
  }
  
}

class LinkedList 
{
  constructor()
  {
    this.head = null;
  }
  
  append(value)
  {
    let newNode = new Node(value)
    
    //if the first node is null
    if(this.head === null)
    {
      this.head = newNode
      return this.head
    }
    
    //if we have the list of nodes
    let current = this.head
    while(current.nextNode !== null)
    {
      current = current.nextNode;
     
    }
    current.nextNode = newNode;
    return this
  }
  
  prepend(value)
  {
    let newNode = new Node(value)
    //if the first node is null
    if(this.head === null)
    {
      this.head = newNode
      return this.head
    }
    
    //if the first node is not null
    newNode.nextNode = this.head
    this.head = newNode
    return this
  }
  
  size()
  {
    let count = 0;
    let current = this.head
    //if the list is empty
    if(this.head === null) return count;
    
    //if not...
    while(current !== null)
    {
      count++;
      current = current.nextNode
    }
    return count;
  }
  
  getHead()
  {
    return this.head
  }
  
  tail()
  {
    // if the list is empty
    if(this.head === null) return null
    
    //if it is not empty
    let current = this.head
    while(current.nextNode !== null)
    {
      current = current.nextNode
    }
    return current;
  }
  
  at(index)
  {
    //if the index is less than 0
    if(index < 0) return null
    
    //if empty list
    if(this.head === null) return null;
    
    let position = 0;
    let current = this.head
    
    while(current !== null)
    {
      if(position === index) return current
      
      current = current.nextNode
      position++
    }
    
    return null
  }
  
  pop()
  {
    
    //if the list is empty
    if(this.head === null) return null;
    
    
    //if only one node
    if(this.head.nextNode === null)
    {
      let lastnode = this.head
      this.head = null
      return lastnode
    }
    //if not 
    let current = this.head
    let previous = null;
    
    while(current.nextNode !== null)
    {
      previous = current
      current = current.nextNode
    }
    previous.nextNode = null
    return current
    
  }
  
  contains(data)
  {
    let current = this.head 
    
    //if empty node 
    if(this.head === null) return null
    
    while(current !== null)
    {
      if(current.value === data) return true;
      
      current = current.nextNode
    }
    return false;
  }
  
  find(data)
  {
    //if empty node
    if(this.head === null) return null
    
    let current = this.head;
    let position = 0;
    
    while(current !== null)
    {
      if(current.value === data) return position;
      
      current = current.nextNode
      position++
    }
    return -1;
  }

  toString()
  {
    //if empty node
    if(this.head === null) return null;

    let current = this.head;
    let result ="";

    while(current !== null)
    {
      result += `(${current.value}) -> `
      current = current.nextNode
    }
    result += "null"
    return result
  }
  
  insertAt(num, index)
  {
    //if index is less than 0 
    if(index < 0) return null;
    
    let newNode = new Node(num)
    
    //if linked list is empty 
    if(this.head === null) 
    {
      if(index <= 0) 
      {
        this.prepend(num)
        return this
      } 
      else {
          return null
  }
}
    
   let position =0;
    let previous = null;
    let current = this.head 
    //if index is 0 but not empty list
    if(index === 0)
      {
        newNode.nextNode = current;
        this.head = newNode
        return this
      }
      
    
    while(current !== null )
    {
      //if index is not 0 
      if(position === index)
      {
        previous.nextNode = newNode
        newNode.nextNode = current
        return this
      }
      previous = current;
      current = current.nextNode
      position++;
    }
    //inserting at the end 
    if(position === index)
    {
      previous.nextNode = newNode
      return this
    }
    return null;
  }
  
  removeAt(index)
  {
    //if empty list
    if(this.head === null)
    {
    return null
    }
    
    //if only one node 
    if(this.head.nextNode === null )
    {
      if(index === 0) 
      {
        this.head = null
        return this
      }
      else 
      {
        return null
      }
    }
     let previous = null
    let current = this.head
    let position = 0 
    //if remove index 0 
     //if index is 0
      if(index === 0)
      {
        this.head = current.nextNode
        return this
      }
    
   
    
    while(current !== null)
    {
     if(position === index)
     {
       previous.nextNode = current.nextNode
       return this
     }
      previous = current
      current = current.nextNode
      position++
    }
    return null
    
  }
}

let test = new LinkedList()
console.log(test.append(5))
console.log(test.append(6))
console.log(test.prepend(4))
console.log(test.toString())
console.log(test.insertAt(7,3))
console.log(test.toString())
console.log(test.removeAt(3))
console.log(test.toString())


