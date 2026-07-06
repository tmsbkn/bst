import Node from "./node.js";

function compareNumbers(a, b) {
  return a - b;
}

export default class Tree {
  constructor(rawArray) {
    this.array = this.sortArray(rawArray);
    this.root = this.buildTree(this.array, 0, this.array.length - 1);
  }
  sortArray(arr) {
    let set = new Set(arr);
    set = [...set].sort(compareNumbers);
    return set;
  }

  buildTree(array, start, end) {
    if (start > end) return null;
    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(array[mid]);

    root.left = this.buildTree(array, start, mid - 1);
    root.right = this.buildTree(array, mid + 1, end);

    return root;
  }
  
  prettyPrint(node, prefix = "", isLeft = true) {
    if (node === null || node === undefined) {
      return;
    }

    this.prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
}
