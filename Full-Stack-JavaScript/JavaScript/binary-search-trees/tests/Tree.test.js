import { test } from "node:test";
import assert from "node:assert/strict";
import Tree from "../src/Tree.js";
import Node from "../src/Node.js";

test("in-order traversal is sorted", () => {
    const tree = new Tree([7, 4, 9, 1, 6]);

    assert.deepEqual(
        tree.inOrderForEach(),
        [1, 4, 6, 7, 9]
    );
});

test('creates an empty tree', () => {
    const tree = new Tree([])

    assert.equal(tree.root, null)
});

test("builds a balanced BST from an unsorted array with duplicates", () => {
    const tree = new Tree([7, 4, 9, 1, 6, 4, 7]);

    assert.deepEqual(
        tree.inOrderForEach(),
        [1, 4, 6, 7, 9]
    );

    assert.equal(tree.isBalanced(), true);
});

test("inserts a value into an empty tree", () => {
    const tree = new Tree([]);

    tree.insert(10);

    assert.equal(tree.root.data, 10);
});

test("inserts a value into an existing tree", () => {
    const tree = new Tree([5, 3, 7]);

    tree.insert(4);

    assert.deepEqual(tree.inOrderForEach(), [3, 4, 5, 7]);
});

test("does not insert duplicate values", () => {
    const tree = new Tree([5, 3, 7]);

    tree.insert(5);

    assert.deepEqual(tree.inOrderForEach(), [3, 5, 7]);
});

test("returns true if a value exists", () => {
    const tree = new Tree([5, 3, 7]);

    assert.equal(tree.includes(3), true);
});

test("returns false if a value does not exist", () => {
    const tree = new Tree([5, 3, 7]);

    assert.equal(tree.includes(10), false);
});

test("deletes a leaf node", () => {
    const tree = new Tree([5, 3, 7]);

    tree.deleteItem(3);

    assert.deepEqual(tree.inOrderForEach(), [5, 7]);
    assert.equal(tree.includes(3), false);
});

test("deletes a node with one child", () => {
    const tree = new Tree([5, 3, 1]);

    tree.deleteItem(3);

    assert.deepEqual(tree.inOrderForEach(), [1, 5]);
    assert.equal(tree.includes(3), false);
});

test("deletes a node with two children", () => {
    const tree = new Tree([5, 3, 7]);

    tree.deleteItem(5);

    assert.deepEqual(tree.inOrderForEach(), [3, 7]);
    assert.equal(tree.includes(5), false);
});

test("deletes the root with one child", () => {
    const tree = new Tree([5]);
    tree.insert(3);

    tree.deleteItem(5);

    assert.equal(tree.root.data, 3);
    assert.deepEqual(tree.inOrderForEach(), [3]);
});

test("deletes the only node in the tree", () => {
    const tree = new Tree([5]);

    tree.deleteItem(5);

    assert.equal(tree.root, null);
    assert.deepEqual(tree.inOrderForEach(), []);
});

test("does nothing when value is not found", () => {
    const tree = new Tree([5, 3, 7]);

    tree.deleteItem(10);

    assert.deepEqual(tree.inOrderForEach(), [3, 5, 7]);
});

test("returns values in level order", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.deepEqual(
        tree.levelOrderForEach(),
        [5, 3, 7, 1, 4, 6, 8]
    );
});

test("calls callback for each node", () => {
    const tree = new Tree([5, 3, 7]);
    const values = [];

    tree.levelOrderForEach((node) => {
        values.push(node.data);
    });

    assert.deepEqual(values, [5, 3, 7]);
});

test("returns empty array for an empty tree", () => {
    const tree = new Tree([]);

    assert.deepEqual(tree.levelOrderForEach(), []);
});

test("returns values in in-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.deepEqual(
        tree.inOrderForEach(),
        [1, 3, 4, 5, 6, 7, 8]
    );
});

test("calls callback for each node in in-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4]);
    const values = [];

    tree.inOrderForEach((node) => {
        values.push(node.data);
    });

    assert.deepEqual(values, [1, 3, 4, 5, 7]);
});

test("returns empty array for an empty tree", () => {
    const tree = new Tree([]);

    assert.deepEqual(tree.inOrderForEach(), []);
});

test("returns values in pre-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.deepEqual(
        tree.preOrderForEach(),
        [5, 3, 1, 4, 7, 6, 8]
    );
});

test("calls callback for each node in pre-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4]);
    const values = [];



    tree.preOrderForEach((node) => {
        values.push(node.data);
    });

    assert.deepEqual(values, [4, 3, 1, 7, 5]);
});

test("returns empty array for an empty tree", () => {
    const tree = new Tree([]);

    assert.deepEqual(tree.preOrderForEach(), []);
});

test("returns values in post-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.deepEqual(
        tree.postOrderForEach(),
        [1, 4, 3, 6, 8, 7, 5]
    );
});

test("calls callback for each node in post-order sequence", () => {
    const tree = new Tree([5, 3, 7, 1, 4]);
    const values = [];

    tree.postOrderForEach((node) => {
        values.push(node.data);
    });

    assert.deepEqual(values, [1, 3, 5, 7, 4]);
});

test("returns empty array for an empty tree", () => {
    const tree = new Tree([]);

    assert.deepEqual(tree.postOrderForEach(), []);
});

test("returns the height of the root node", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.equal(tree.height(tree.root), 2);
});

test("returns the height of a leaf node", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.equal(tree.height(tree.root.left.left), 0);
});

test("returns depth 0 for the root node", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.equal(tree.depth(tree.root), 0);
});

test("returns the correct depth for a child node", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.equal(tree.depth(tree.root.left.left), 2);
});

test("returns null when node is not found", () => {
    const tree = new Tree([5, 3, 7]);
    const node = new Node(10);

    assert.equal(tree.depth(node), null);
});

test("returns true for a balanced tree", () => {
    const tree = new Tree([5, 3, 7, 1, 4, 6, 8]);

    assert.equal(tree.isBalanced(), true);
});

test("returns false for an unbalanced tree", () => {
    const tree = new Tree([5, 3, 7]);

    tree.insert(8);
    tree.insert(9);
    tree.insert(10);

    assert.equal(tree.isBalanced(), false);
});

test("rebalances an unbalanced tree", () => {
    const tree = new Tree([5, 3, 7]);

    tree.insert(8);
    tree.insert(9);
    tree.insert(10);

    tree.rebalance();

    assert.equal(tree.isBalanced(), true);
});

test("preserves all values after rebalancing", () => {
    const tree = new Tree([5, 3, 7]);

    tree.insert(8);
    tree.insert(9);
    tree.insert(10);

    tree.rebalance();

    assert.deepEqual(
        tree.inOrderForEach(),
        [3, 5, 7, 8, 9, 10]
    );
});

