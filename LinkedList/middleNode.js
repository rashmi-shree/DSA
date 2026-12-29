const LinkedList = require('./1dlinkedlist')
const ll = new LinkedList()
ll.addFirst(5)
ll.addFirst(4)
ll.addFirst(3)
ll.addFirst(2)
ll.addFirst(1)
// console.log(ll.print());

function middleNode(ll){
    let slow = ll.head;
    let fast = ll.head;

    while(fast && fast.next){
        slow =slow.next
        fast = fast.next.next
    }
    return slow
}
middleNode(ll)

console.log(middleNode(ll));
