import '@testing-library/jest-dom/vitest';

// Node 26 暴露了实验性的全局 localStorage 占位，jsdom 环境可能拿不到浏览器实现。
// 单测只需要稳定的 Storage 语义；在测试环境显式注入内存实现，避免依赖本机参数。
if (typeof window !== 'undefined' && !window.localStorage) {
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => Array.from(store.keys())[index] ?? null,
    removeItem: (key) => {
      store.delete(key);
    },
    setItem: (key, value) => {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(window, 'localStorage', {
    value: memoryStorage,
    configurable: true,
  });
  if (globalThis !== window) {
    Object.defineProperty(globalThis, 'localStorage', {
      value: memoryStorage,
      configurable: true,
    });
  }
}
