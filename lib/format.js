const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatPrice = (value) => rupees.format(value);
export const formatDuration = (minutes) => (minutes ? `${minutes} min` : "");
