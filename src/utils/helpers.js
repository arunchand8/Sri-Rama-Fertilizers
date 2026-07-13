export const BUSINESS_NUMBER = "918106620096";

export const getStockBadgeClass = (stock) => {
  switch (stock) {
    case "In Stock":
      return "bg-success-subtle text-success border border-success-subtle";
    case "Limited Stock":
      return "bg-warning-subtle text-warning-emphasis border border-warning-subtle";
    case "Out of Stock":
      return "bg-danger-subtle text-danger border border-danger-subtle";
    default:
      return "bg-secondary-subtle text-secondary";
  }
};