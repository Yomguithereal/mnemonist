/**
 * Mnemonist MultiSet Unit Tests
 * ==============================
 */
var assert = require('assert'),
    MultiSet = require('../multi-set.js'),
    MultiMap = require('../multi-map.js');

describe('MultiSet', function() {

  it('should be possible to add items.', function() {
    var set = new MultiSet();

    set.add('hello');
    set.add('hello');
    set.add('world');

    assert.strictEqual(set.size, 3);
    assert.strictEqual(set.dimension, 2);
  });

  it('adding 0 should be a noop.', function() {
    var set = new MultiSet();

    set.add('hello', 0);

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.has('hello'), false);
  });

  it('adding a negative count will remove items.', function() {
    var set = new MultiSet();

    set.add('hello', 4);
    set.add('hello', -2);

    assert.strictEqual(set.size, 2);
    assert.strictEqual(set.multiplicity('hello'), 2);
  });

  it('should be possible to check whether an item exists in the set.', function() {
    var set = new MultiSet();

    set.add('hello');

    assert.strictEqual(set.has('hello'), true);
    assert.strictEqual(set.has('world'), false);
  });

  it('should be possible to retrieve an item\'s multiplicity.', function() {
    var set = new MultiSet();

    set.add('hello', 3);
    set.add('world');

    assert.strictEqual(set.multiplicity('hello'), 3);
    assert.strictEqual(set.multiplicity('world'), 1);
    assert.strictEqual(set.multiplicity('warum?'), 0);
  });

  it('should be possible to retrieve an item\'s frequency.', function() {
    var set = new MultiSet();

    set.add('apple', 5);
    set.add('pear', 2);
    set.add('melon', 3);

    assert.strictEqual(set.frequency('apple'), 1 / 2);
  });

  it('should be possible to completely clear the set.', function() {
    var set = new MultiSet();

    set.add('hello');
    set.add('hello');
    set.add('world');

    set.clear();

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
  });

  it('should be possible to delete an item from the set.', function() {
    var set = new MultiSet();

    set.add('hello');
    set.add('hello');
    set.add('world');

    assert.strictEqual(set.delete('hello'), true);

    assert.strictEqual(set.size, 1);
    assert.strictEqual(set.dimension, 1);
    assert.strictEqual(set.multiplicity('hello'), 0);

    assert.strictEqual(set.delete('hello'), false);
    assert.strictEqual(set.size, 1);
    assert.strictEqual(set.dimension, 1);

    assert.strictEqual(set.delete('world'), true);
    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
  });

  it('should be possible to remove an arbitrary number of an item from the set.', function() {
    var set = new MultiSet();

    set.add('hello', 5);
    set.remove('hello');

    assert.strictEqual(set.size, 4);
    assert.strictEqual(set.dimension, 1);
    assert.strictEqual(set.multiplicity('hello'), 4);

    set.remove('hello', 16);

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
    assert.strictEqual(set.multiplicity('hello'), 0);
    assert.strictEqual(set.has('hello'), false);
  });

  it('removing 0 items should be a noop.', function() {
    var set = new MultiSet();

    set.add('hello');
    set.remove('hello', 0);

    assert.strictEqual(set.size, 1);
    assert.strictEqual(set.multiplicity('hello'), 1);
  });

  it('removing a negative number should add items.', function() {
    var set = new MultiSet();

    set.remove('hello', -2);

    assert.strictEqual(set.size, 2);
    assert.strictEqual(set.multiplicity('hello'), 2);
  });

  it('should be possible to set the multiplicity of an item in the set.', function() {
    var set = new MultiSet();

    set.set('hello', 4);

    assert.strictEqual(set.size, 4);
    assert.strictEqual(set.dimension, 1);
    assert.strictEqual(set.multiplicity('hello'), 4);

    set.set('hello', 3);

    assert.strictEqual(set.size, 3);
    assert.strictEqual(set.dimension, 1);
    assert.strictEqual(set.multiplicity('hello'), 3);

    set.set('hello', 0);

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
    assert.strictEqual(set.multiplicity('hello'), 0);
    assert.strictEqual(set.has('hello'), false);
  });

  it('setting a negative multiplicity should result in deleting the item from the set.', function() {
    var set = new MultiSet();

    set.set('hello', 4);
    set.set('hello', -34);

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
    assert.strictEqual(set.multiplicity('hello'), 0);
    assert.strictEqual(set.has('hello'), false);
  });

  it('should be possible to edit a key from the set.', function() {
    var set = new MultiSet();

    set.edit('a', 'b');

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
    assert.strictEqual(set.has('a'), false);
    assert.strictEqual(set.has('b'), false);

    set.add('a');
    set.edit('a', 'b');

    assert.deepStrictEqual(Array.from(set.multiplicities()), [['b', 1]]);
    assert.strictEqual(set.dimension, 1);

    set.add('c');
    assert.strictEqual(set.dimension, 2);
    set.edit('b', 'c');

    assert.strictEqual(set.dimension, 1);

    assert.deepStrictEqual(Array.from(set.multiplicities()), [['c', 2]]);

    set.edit('c', 'c');

    assert.deepStrictEqual(Array.from(set.multiplicities()), [['c', 2]]);
    assert.strictEqual(set.size, 2);
    assert.strictEqual(set.dimension, 1);
  });

  it('should be possible to iterate over a set.', function() {
    var set = new MultiSet();

    set.add('hello', 3);

    var i = 0;

    set.forEach(function(value, key) {
      assert.strictEqual(value, 'hello');
      assert.strictEqual(key, 'hello');
      i++;
    });

    assert.strictEqual(i, 3);
  });

  it('should be possible to iterate over a set\'s multiplicities.', function() {
    var set = new MultiSet();

    set.add('hello', 4);
    set.add('world', 3);

    var entries = [];

    set.forEachMultiplicity(function(value, key) {
      entries.push([key, value]);
    });

    assert.deepStrictEqual(entries, [
      ['hello', 4],
      ['world', 3]
    ]);
  });

  it('should be possible to create an iterator over a set\'s values.', function() {
    var set = new MultiSet();

    set.add('hello', 2);

    var iterator = set.values();

    assert.strictEqual(iterator.next().value, 'hello');
    assert.strictEqual(iterator.next().value, 'hello');
    assert.strictEqual(iterator.next().done, true);
  });

  it('should be possible to create an iterator over a set\'s distinct values.', function() {
    var set = new MultiSet();

    set.add('hello', 46);
    set.add('world', 1);
    set.add('test', 0);

    var iterator = set.keys();

    assert.strictEqual(iterator.next().value, 'hello');
    assert.strictEqual(iterator.next().value, 'world');
    assert.strictEqual(iterator.next().done, true);
  });

  it('should be possible to create an iterator over a set\'s multiplicities.', function() {
    var set = new MultiSet();

    set.add('hello', 2);
    set.add('world');

    var iterator = set.multiplicities();

    assert.deepStrictEqual(iterator.next().value, ['hello', 2]);
    assert.deepStrictEqual(iterator.next().value, ['world', 1]);
    assert.strictEqual(iterator.next().done, true);
  });

  it('should be possible to iterate over a set using for...of.', function() {
    var set = new MultiSet();

    set.add('hello', 3);

    var i = 0;

    for (var value of set) {
      assert.strictEqual(value, 'hello');
      i++;
    }

    assert.strictEqual(i, 3);
  });

  it('should be possible to create a set from an arbitrary iterable.', function() {
    var map = new MultiMap();

    map.set('one', 'hello');
    map.set('two', 'hello');

    var set = MultiSet.from(map);

    assert.strictEqual(set.size, 2);
    assert.strictEqual(set.dimension, 1);

    assert.strictEqual(set.multiplicity('hello'), 2);
  });

  it('should throw when passed non-numbers as counts.', function() {
    var set = new MultiSet();

    assert.throws(function() {
      set.add('test', '56');
    }, /number/);

    assert.throws(function() {
      set.set('test', '56');
    }, /number/);

    assert.throws(function() {
      set.remove('test', '56');
    }, /number/);
  });

  it('should be possible to retrieve top items.', function() {
    var set = MultiSet.from('This is a very interesting albeit boring string.');

    var top5 = set.top(5);

    assert.deepStrictEqual(top5, [['i', 7], [' ', 7], ['r', 4], ['e', 4], ['s', 4]]);

    var top = set.top(1);

    assert.deepStrictEqual(top, [['i', 7]]);
  });

  it('should clamp the number of top items to the dimension (issue #177).', function() {
    var set = new MultiSet(),
        count = 4294967296;

    set.add('a', count);
    set.add('b', 2);
    set.add('c');

    assert.deepStrictEqual(set.top(count), [['a', count], ['b', 2], ['c', 1]]);
    assert.strictEqual(set.size, count + 3);
    assert.strictEqual(set.dimension, 3);
  });

  it('should return no top items from an empty set.', function() {
    var set = new MultiSet();

    assert.deepStrictEqual(set.top(1), []);
    assert.deepStrictEqual(set.top(4294967296), []);
  });

  it('should reject invalid top counts.', function() {
    [new MultiSet(), MultiSet.from('a')].forEach(function(set) {
      [undefined, null, '2', 0, -1].forEach(function(count) {
        assert.throws(function() {
          set.top(count);
        }, /n must be a number > 0/);
      });
    });
  });

  it('should retrieve top items after deleting an absent key.', function() {
    var set = MultiSet.from('aaabbc'),
        empty = new MultiSet();

    assert.strictEqual(set.delete('missing'), false);
    assert.strictEqual(empty.delete('missing'), false);

    assert.strictEqual(set.size, 6);
    assert.strictEqual(set.dimension, 3);
    assert.strictEqual(empty.size, 0);
    assert.strictEqual(empty.dimension, 0);

    assert.deepStrictEqual(set.top(3), [['a', 3], ['b', 2], ['c', 1]]);
    assert.deepStrictEqual(empty.top(1), []);
  });

  it('size should remain consistent (issue #197).', function() {
    var set = new MultiSet();

    set.add('one');
    set.add('one');
    set.remove('one');
    set.remove('one');

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);

    set.remove('one');

    assert.strictEqual(set.size, 0);
    assert.strictEqual(set.dimension, 0);
  });

  describe('helpers', function() {

    it('#.isSuperset', function() {
      var letters = MultiSet.from(['a', 'a', 'a', 'b', 'c', 'd', 'd']);
      var lessLetters = MultiSet.from(['a', 'a', 'b', 'c']);
      var otherLetters = MultiSet.from(['z', 'k']);
      var overlappingLetters = MultiSet.from(['a', 'a', 'a', 'a', 'c']);

      assert.strictEqual(MultiSet.isSuperset(letters, lessLetters), true);
      assert.strictEqual(MultiSet.isSuperset(lessLetters, letters), false);
      assert.strictEqual(MultiSet.isSuperset(letters, otherLetters), false);
      assert.strictEqual(MultiSet.isSuperset(otherLetters, letters), false);
      assert.strictEqual(MultiSet.isSuperset(overlappingLetters, letters), false);
      assert.strictEqual(MultiSet.isSuperset(letters, overlappingLetters), false);
    });

    it('#.isSubset', function() {
      var letters = MultiSet.from(['a', 'a', 'a', 'b', 'c', 'd', 'd']);
      var lessLetters = MultiSet.from(['a', 'a', 'b', 'c']);
      var otherLetters = MultiSet.from(['z', 'k']);
      var overlappingLetters = MultiSet.from(['a', 'a', 'a', 'a', 'c']);

      assert.strictEqual(MultiSet.isSubset(letters, lessLetters), false);
      assert.strictEqual(MultiSet.isSubset(lessLetters, letters), true);
      assert.strictEqual(MultiSet.isSubset(letters, otherLetters), false);
      assert.strictEqual(MultiSet.isSubset(otherLetters, letters), false);
      assert.strictEqual(MultiSet.isSubset(overlappingLetters, letters), false);
      assert.strictEqual(MultiSet.isSubset(letters, overlappingLetters), false);
    });
  });
});
