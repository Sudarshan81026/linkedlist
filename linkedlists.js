
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
class LinkedList {
  constructor() {
    this.head = null; 
  }
  addFirst(value) {
    const newNode = new Node(value);
    newNode.next = this.head; 
    this.head = newNode;      
  }
  addLast(value) {
    const newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode; 
  }
  deleteFirst() {
    if (this.head === null) {
      console.log("List is already empty. Nothing to delete.");
      return;
    }
    this.head = this.head.next; 
  }
  deleteLast() {
    if (this.head === null) {
      console.log("List is already empty. Nothing to delete.");
      return;
    }
    if (this.head.next === null) {
      this.head = null;
      return;
    }
    let current = this.head;
    while (current.next.next !== null) {
      current = current.next;
    }
    current.next = null; 
  }
  print() {
    let current = this.head;
    let result = "";
    while (current !== null) {
      result += current.value + " → ";
      current = current.next;
    }
    result += "null";
    console.log(result);
  }
  find(value) {
    let current = this.head;
    while (current !== null) {
      if (current.value === value) {
        return true;
      }
      current = current.next;
    }
    return false;
  }
  delete(value) {
    if (this.head === null) {
      return; 
    }
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next !== null) {
      if (current.next.value === value) {
        current.next = current.next.next; 
        return;
      }
      current = current.next;
    }
  }
}
console.log("test: 1");
const emptyList = new LinkedList();
emptyList.print();          
emptyList.deleteFirst();    
emptyList.deleteLast();   

console.log("test: 2");
const oneNode = new LinkedList();
oneNode.addLast(100);
oneNode.print();            
oneNode.deleteLast();
oneNode.print();           

console.log("test: 3");
const list = new LinkedList();
list.addLast(10);
list.addLast(20);
list.addLast(30);
list.print(); 

console.log("test: 4");
list.addFirst(5);
list.print(); 

console.log("test: 5");
list.deleteFirst();
list.print(); 

console.log("test: 6");
list.deleteLast();
list.print(); 

console.log("test: 7");
console.log(list.find(20));  
console.log(list.find(100)); 

console.log("test: 8");
list.addLast(50);
list.addLast(60);
list.print();       
list.delete(50);
list.print();       
list.delete(999);   
list.print();       
