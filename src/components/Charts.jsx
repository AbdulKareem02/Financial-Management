const STORAGE_KEY = "finwise_transactions";

export const loadData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  return null;
};

export const saveData = (transactions) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export const clearData = () => {
  localStorage.removeItem(STORAGE_KEY);
};
