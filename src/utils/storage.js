// localStorage is handled directly in App.js for simplicity
// This file shows the pattern but not used
export const saveToLocal = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const loadFromLocal = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};
