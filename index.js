'use strict';

/**
 * Module dependenices
 */

const clone = require('shallow-clone');
const typeOf = require('kind-of');
const { isPlainObject } = require('is-plain-object');

const typedArrayTypes = new Set([
  'float32array',
  'float64array',
  'int16array',
  'int32array',
  'int8array',
  'uint16array',
  'uint32array',
  'uint8clampedarray',
  'uint8array',
  'bigint64array',
  'biguint64array'
]);

function cloneDeep(val, instanceClone) {
  const type = typeOf(val);

  switch (type) {
    case 'object':
      return cloneObjectDeep(val, instanceClone);
    case 'array':
      return cloneArrayDeep(val, instanceClone);
    default: {
      if (typedArrayTypes.has(type)) {
        return cloneTypedArrayDeep(val);
      }
      return clone(val);
    }
  }
}

function cloneTypedArrayDeep(val) {
  // shallow-clone reuses the underlying ArrayBuffer; deep clone must copy it.
  return new val.constructor(val.buffer.slice(val.byteOffset, val.byteOffset + val.byteLength));
}

function cloneObjectDeep(val, instanceClone) {
  if (typeof instanceClone === 'function') {
    return instanceClone(val);
  }
  if (instanceClone || isPlainObject(val)) {
    const res = (val.constructor !== undefined) ? new val.constructor() : Object.create(null);
    for (let key in val) {
      res[key] = cloneDeep(val[key], instanceClone);
    }
    return res;
  }
  return val;
}

function cloneArrayDeep(val, instanceClone) {
  const res = new val.constructor(val.length);
  for (let i = 0; i < val.length; i++) {
    res[i] = cloneDeep(val[i], instanceClone);
  }
  return res;
}

/**
 * Expose `cloneDeep`
 */

module.exports = cloneDeep;
