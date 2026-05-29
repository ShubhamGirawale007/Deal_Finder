export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(value || 0));

export const formatDate = (value) =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short'
  }).format(new Date(value));

export const getProductId = (product) => product?._id || product?.id;

export const getProductGroup = (product) => product?.groupKey || product?.title || getProductId(product);

export const normalizeSpecEntries = (specifications = {}) => {
  if (specifications instanceof Map) {
    return Array.from(specifications.entries());
  }

  return Object.entries(specifications);
};
