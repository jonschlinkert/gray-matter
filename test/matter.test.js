/*!
 * gray-matter <https://github.com/jonschlinkert/gray-matter>
 *
 * Copyright (c) 2014-2017, Jon Schlinkert.
 * Released under the MIT License.
 */

'use strict';

var assert = require('assert');
var matter = require('..');

describe('.test', function() {
  it('should reject longer runs of the opening delimiter like the parser', function() {
    var rule = '----\nHeading\n----';
    assert.equal(matter(rule).content, rule);
    assert.equal(matter.test(rule), false);
    assert.equal(matter.test('~~~~\ncode\n~~~~', {delims: '~~~'}), false);
    assert.equal(matter.test('---yaml\nabc: xyz\n---'), true);
  });

  it('should return `true` if the string has front-matter:', function() {
    assert(matter.test('---\nabc: xyz\n---'));
    assert(!matter.test('---\nabc: xyz\n---', {delims: '~~~'}));
    assert(matter.test('~~~\nabc: xyz\n~~~', {delims: '~~~'}));
    assert(!matter.test('\nabc: xyz\n---'));
  });
});
