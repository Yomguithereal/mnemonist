/* eslint no-new: 0 */
/**
 * Mnemonist FibonacciHeap Unit Tests
 * ===================================
 */
var assert = require('assert'),
    FibonacciHeap = require('../fibonacci-heap.js'),
    MaxFibonacciHeap = FibonacciHeap.MaxFibonacciHeap;

describe('FibonacciHeap', function() {

  it('should be possible to add items to the heap.', function() {
    var heap = new FibonacciHeap();

    heap.push('hello');
    heap.push('world');

    assert.strictEqual(heap.size, 2);
  });

  it('should be possible to peek the heap.', function() {
    var heap = new FibonacciHeap();

    assert.strictEqual(heap.peek(), undefined);

    heap.push(3);
    heap.push(24);

    assert.strictEqual(heap.peek(), 3);

    heap.push(1);

    assert.strictEqual(heap.peek(), 1);
  });

  it('should be possible to pop the heap.', function() {
    var heap = new FibonacciHeap();

    heap.push(3);
    heap.push(34);
    heap.push(1);
    heap.push(2);

    assert.strictEqual(heap.size, 4);

    assert.strictEqual(heap.pop(), 1);
    assert.strictEqual(heap.size, 3);
    assert.strictEqual(heap.pop(), 2);
    assert.strictEqual(heap.size, 2);
    assert.strictEqual(heap.pop(), 3);
    assert.strictEqual(heap.size, 1);
    assert.strictEqual(heap.pop(), 34);
    assert.strictEqual(heap.size, 0);
    assert.strictEqual(heap.pop(), undefined);
    assert.strictEqual(heap.size, 0);
  });

  it('should drain a larger heap in priority order after consolidation.', function() {
    var heap = new FibonacciHeap(),
        values = [],
        i;

    for (i = 0; i < 2048; i++) {
      var value = (i * 7919) % 4093;
      heap.push(value);
      values.push(value);
    }

    values.sort(function(a, b) { return a - b; });

    for (i = 0; i < values.length; i++)
      assert.strictEqual(heap.pop(), values[i]);

    assert.strictEqual(heap.size, 0);
  });

  it('should be possible to create a max heap.', function() {
    var heap = new MaxFibonacciHeap();

    heap.push(3);
    heap.push(34);
    heap.push(1);
    heap.push(2);

    assert.strictEqual(heap.size, 4);

    assert.strictEqual(heap.pop(), 34);
    assert.strictEqual(heap.size, 3);
    assert.strictEqual(heap.pop(), 3);
    assert.strictEqual(heap.size, 2);
    assert.strictEqual(heap.pop(), 2);
    assert.strictEqual(heap.size, 1);
    assert.strictEqual(heap.pop(), 1);
    assert.strictEqual(heap.size, 0);
  });

  it('should be possible to pass a custom comparator.', function() {

    assert.throws(function() {
      new FibonacciHeap('test');
    }, /function/);

    var comparator = function(a, b) {
      if (a.value < b.value)
        return -1;
      if (a.value > b.value)
        return 1;
      return 0;
    };

    var heap = new FibonacciHeap(comparator);

    heap.push({value: 34});
    heap.push({value: 2});

    assert.deepStrictEqual(heap.peek(), {value: 2});

    var maxHeap = new MaxFibonacciHeap(comparator);

    maxHeap.push({value: 34});
    maxHeap.push({value: 2});

    assert.deepStrictEqual(maxHeap.peek(), {value: 34});
  });

  it('should be possible to create a heap from an iterable.', function() {
    var set = new Set([45, 56, 23]);

    var heap = FibonacciHeap.from(set);

    assert.strictEqual(heap.size, 3);
    assert.strictEqual(heap.peek(), 23);
  });
});
