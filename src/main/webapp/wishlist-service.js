/* Wishlist service for NexusShop.
 * Persists product IDs in browser storage and exposes a small reusable API.
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "nexusshop-wishlist";

  function readIds() {
    try {
      const value = JSON.parse(global.localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value.map(Number).filter(Number.isFinite) : [];
    } catch (error) {
      return [];
    }
  }

  function writeIds(ids) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(ids)]));
      return true;
    } catch (error) {
      return false;
    }
  }

  global.WishlistService = Object.freeze({
    getAll: function () {
      return readIds();
    },
    add: function (productId) {
      const id = Number(productId);
      if (!Number.isFinite(id)) return false;
      const ids = readIds();
      if (!ids.includes(id)) ids.push(id);
      return writeIds(ids);
    },
    remove: function (productId) {
      const id = Number(productId);
      return writeIds(readIds().filter(function (savedId) {
        return savedId !== id;
      }));
    },
    toggle: function (productId) {
      const id = Number(productId);
      const ids = readIds();
      if (ids.includes(id)) {
        writeIds(ids.filter(function (savedId) { return savedId !== id; }));
        return false;
      }
      ids.push(id);
      writeIds(ids);
      return true;
    },
    clear: function () {
      return writeIds([]);
    }
  });
})(window);
