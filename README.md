# Linked List Assignment

**Name:** Sudarshan Prasad
**Assignment Title:** Linked List Implementation (Add/Delete from different positions)

## What is a Linked List?

A linked list is a way of storing a list of values where each item (called a **node**) holds two things:

1. **value** – the actual data stored in the node.
2. **next** – a pointer/link to the next node in the list.

Unlike an array, the nodes are not stored next to each other in memory. Instead, they are connected using these `next` links, like a chain. The list only needs to remember where the **first** node is (called the `head`); every other node is found by following `next` one step at a time. The last node's `next` is `null`, which tells us the list has ended.

## Methods Implemented

| Method | What it does |
|---|---|
| `addFirst(value)` | Adds a new node at the beginning of the list |
| `addLast(value)` | Adds a new node at the end of the list |
| `deleteFirst()` | Removes the first node of the list |
| `deleteLast()` | Removes the last node of the list |
| `print()` | Prints the list in the form `10 → 20 → 30 → null` |
| `find(value)` ⭐ Bonus | Returns `true` if the value exists in the list, else `false` |
| `delete(value)` ⭐ Bonus | Deletes the first node that matches the given value |

## Key Concepts (in simple words)

- **head**: `head` is just a variable in the `LinkedList` class that points to the very first node. If `head` is `null`, the list is empty. If we want to reach any node, we always start our search from `head`.

- **next**: `next` is a property inside every `Node`. It stores a reference (link) to the node that comes right after it. If a node is the last one, its `next` is `null`.

- **How `addFirst()` works**: We create a new node, set its `next` to point to the current `head` (so it connects to the rest of the list), and then update `head` to be this new node. This way the new node becomes first, without losing the rest of the list.

- **How `addLast()` works**: If the list is empty, the new node simply becomes the `head`. Otherwise, we start at `head` and keep moving forward (`current = current.next`) until we find the node whose `next` is `null` (the last node). We then set that node's `next` to the new node.

- **How `deleteFirst()` works**: We simply move `head` one step forward: `head = head.next`. The old first node is no longer connected to anything, so it is effectively removed from the list.

- **How `deleteLast()` works**: If there is only one node, we just set `head = null`. Otherwise, we walk through the list until we reach the **second-last** node (the one whose `next.next` is `null`), and then set that node's `next` to `null`, which cuts off the last node.

- **Why we use `current = current.next` when traversing**: Since a linked list has no index like an array, the only way to move from one node to another is by following the `next` link. `current = current.next` moves our "current position" one step forward in the chain, letting us visit every node one at a time until we reach `null` (the end of the list).

## Example Output

```
list.addLast(10);
list.addLast(20);
list.addLast(30);
list.print();
// 10 → 20 → 30 → null

list.addFirst(5);
list.print();
// 5 → 10 → 20 → 30 → null

list.deleteFirst();
list.print();
// 10 → 20 → 30 → null

list.deleteLast();
list.print();
// 10 → 20 → null
```

### Bonus Output

```
list.find(20);   // true
list.find(100);  // false

list.delete(50); // deletes the node with value 50 from the list
```

## How to Run

```
node linkedlist.js
```

This will run all the tests (empty list, one node, multiple nodes, adding/deleting from both ends, and the bonus `find`/`delete` methods) and print the results to the console.
