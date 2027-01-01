'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveInput } = require('../src/main/navigation');

test('empty input resolves to null', () => {
  assert.equal(resolveInput(''), null);
  assert.equal(resolveInput('   '), null);
  assert.equal(resolveInput(null), null);
});

test('bare domains are upgraded to HTTPS', () => {
  assert.equal(resolveInput('example.com'), 'https://example.com');
  assert.equal(resolveInput('example.com/docs/page'), 'https://example.com/docs/page');
});

test('localhost and IP addresses get HTTPS', () => {
  assert.equal(resolveInput('localhost:3000'), 'https://localhost:3000');
  assert.equal(resolveInput('127.0.0.1:8080/app'), 'https://127.0.0.1:8080/app');
});

test('full URLs with allowed schemes are kept as-is', () => {
  assert.equal(resolveInput('https://example.com/a?b=1'), 'https://example.com/a?b=1');
  assert.equal(resolveInput('http://example.com'), 'http://example.com/');
});

test('astra:// internal URLs pass through lowercased', () => {
  assert.equal(resolveInput('astra://settings'), 'astra://settings');
  assert.equal(resolveInput('ASTRA://History'), 'astra://history');
});

test('prefix shortcuts expand to search URLs', () => {
  assert.equal(resolveInput('gh: electron'), 'https://github.com/search?q=electron');
  assert.equal(resolveInput('so: node test'), 'https://stackoverflow.com/search?q=node%20test');
  assert.equal(resolveInput('yt: lofi beats'), 'https://www.youtube.com/results?search_query=lofi%20beats');
});

test('plain text falls back to search', () => {
  assert.equal(resolveInput('hello world'), 'https://www.google.com/search?q=hello%20world');
  assert.equal(
    resolveInput('hello world', 'duckduckgo'),
    'https://duckduckgo.com/?q=hello%20world',
  );
});
