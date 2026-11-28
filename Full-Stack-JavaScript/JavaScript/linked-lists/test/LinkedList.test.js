import { test } from "node:test";
import assert from "node:assert/strict";
import LinkedList from "../src/LinkedList.js";

test("at() returns the node at a valid index", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.at(0).value, "A");
    assert.equal(list.at(1).value, "B");
    assert.equal(list.at(2).value, "C");
});

test("at() returns null for invalid indexes", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");

    assert.equal(list.at(-1), null);
    assert.equal(list.at(1.5), null);
    assert.equal(list.at("1"), null);
    assert.equal(list.at(2), null);
});

test("at() returns null for an empty list", () => {
    const list = new LinkedList();

    assert.equal(list.at(0), null);
});

test("contains() returns true when the value exists", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.contains("B"), true);
});


test("append() adds elements to the end of the list", () => {
    const list = new LinkedList();

    list.append("A");

    assert.equal(list.head.value, "A");
    assert.equal(list.tail().value, "A");

    list.append("B");
    list.append("C");

    assert.equal(list.head.value, "A");
    assert.equal(list.tail().value, "C");
    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("prepend() adds an element to the beginning of the list", () => {
    const list = new LinkedList();

    list.append("B");
    list.append("C");
    list.prepend("A");

    assert.equal(list.head.value, "A");
    assert.equal(list.tail().value, "C");
    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("find() returns the index of an existing value", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.find("B"), 1);
});

test("find() returns null when the value does not exist", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.find("X"), null);
});

test("toString() returns the list as a string", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("toString() returns null for an empty list", () => {
    const list = new LinkedList();

    assert.equal(list.toString(), "null");
});

test("insertAt() adds an element at the beginning", () => {
    const list = new LinkedList();

    list.append("B");
    list.append("C");

    list.insertAt(0, "A");

    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("insertAt() adds an element in the middle", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("C");

    list.insertAt(1, "B");

    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("insertAt() adds an element at the end", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");

    list.insertAt(2, "C");

    assert.equal(list.toString(), "(A) -> (B) -> (C) -> null");
});

test("removeAt() removes the first element", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    list.removeAt(0);

    assert.equal(list.toString(), "(B) -> (C) -> null");
});

test("removeAt() removes an element from the middle", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    list.removeAt(1);

    assert.equal(list.toString(), "(A) -> (C) -> null");
});

test("removeAt() removes the last element", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    list.removeAt(2);

    assert.equal(list.toString(), "(A) -> (B) -> null");
});

test("pop() removes the last element", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    list.pop();

    assert.equal(list.toString(), "(A) -> (B) -> null");
});

test("pop() removes the only element", () => {
    const list = new LinkedList();

    list.append("A");
    list.pop();

    assert.equal(list.toString(), "null");
    assert.equal(list.size(), 0);
});

test("pop() does nothing when the list is empty", () => {
    const list = new LinkedList();

    list.pop();

    assert.equal(list.toString(), "null");
    assert.equal(list.size(), 0);
});

test("contains() returns false when the value does not exist", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");
    list.append("C");

    assert.equal(list.contains("X"), false);
});


test("append() adds the first element to an empty list", () => {
    const list = new LinkedList();

    list.append("A");

    assert.equal(list.toString(), "(A) -> null");
    assert.equal(list.head.value, "A");
    assert.equal(list.tail().value, "A");
});

test("insertAt() adds an element to an empty list", () => {
    const list = new LinkedList();

    list.insertAt(0, "A");

    assert.equal(list.toString(), "(A) -> null");
    assert.equal(list.size(), 1);
});

test("removeAt() does nothing when the list is empty", () => {
    const list = new LinkedList();

    list.removeAt(0);

    assert.equal(list.toString(), "null");
    assert.equal(list.size(), 0);
});

test("insertAt() does nothing with a negative index", () => {
    const list = new LinkedList();

    list.append("A");
    list.append("B");

    list.insertAt(-1, "X");

    assert.equal(list.toString(), "(A) -> (B) -> null");
});