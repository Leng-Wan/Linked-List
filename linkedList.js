import {Node} from './nodes.js';
export class LinkedList 
{
  constructor()
  {
    this.head = null;
    this.length = 0;
  }
  
  append(value)
  {
    const newNode = new Node(value)
    
    //if the first node is null
    if(!this.head)
    {
      this.head = newNode
      return this
    }
    else
    {
        //if we have the list of nodes
        let current = this.head
        while(current.nextNode) current = current.nextNode;
        current.nextNode = newNode;
    }
    this.length++
    return this
  }
  
//   prepend(value)
//   {
//     const newNode = new Node(value)
//     //if the first node is null
//     if(!this.head)
//     {
//       this.head = newNode
//       return this.head
//     }
    
//     //if the first node is not null
//     newNode.nextNode = this.head
//     this.head = newNode
//     return this
//   }
    prepend(value)
    {
        const newNode = new Node(value, this.head)
        this.head = newNode
        this.length++
        return this
    }
  
  size()
  {
    return this.length;
  }
  
  getHead()
  {
    return this.head
  }
  
  getTail()
  {
    // if the list is empty
    if(!this.head) return null
    
    //if it is not empty
    let current = this.head
    while(current.nextNode)
    {
      current = current.nextNode
    }
    return current;
  }
  
  at(index)
  {
    //if the index is less than 0
    if(index < 0 || index >= this.length) return null
    
    let position = 0;
    let current = this.head
    
    while(current)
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
    if(!this.head) return null;
    
    
    //if only one node
    if(!this.head.nextNode)
    {
      const lastNode = this.head
      this.head = null
      this.length--
      return lastNode
    }
    //if not 
    let current = this.head
    let previous = null;
    
    while(current.nextNode)
    {
      previous = current
      current = current.nextNode
    }
    previous.nextNode = null
    this.length--
    return current
    
  }
  
  contains(data)
  {
    let current = this.head 
    
    while(current)
    {
      if(current.value === data) return true;
      
      current = current.nextNode
    }
    return false;
  }
  
  find(data)
  {    
    let current = this.head;
    let position = 0;
    
    while(current)
    {
      if(current.value === data) return position;
      
      current = current.nextNode
      position++
    }
    return -1;
  }

  toString()
  {
    let current = this.head;
    let result ="";

    while(current)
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
    if(index < 0 || index > this.length) return null;
    if(index === 0)
    {
        this.prepend(num)
        return this;
    }
    
    const prev = this.at(index -1)
    //if prev is null, meaning index is out of bounds
    if(!prev) return null

    //inserting in between nodes 
    const newNode = new Node(num, prev.nextNode)
    prev.nextNode = newNode
    this.length++
    return this
  }

  removeAt(index)
  {
    //if index is less than 0
    if(index < 0 || !this.head) return null;

    //if only one node 
    if(index === 0)
    {
        this.head = this.head.nextNode;
        this.length--
        return this
    }

    const prev = this.at(index - 1)
    if(!prev || !prev.nextNode) return null;
    prev.nextNode = prev.nextNode.nextNode
    this.length--
    return this
  }
  isEmpty()
  {
    return this.length === 0
  }
  clear()
  {
    this.head = null;
    this.length =0;
    return this
  }
    
}
    






