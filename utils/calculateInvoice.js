export const calculateInvoice = (data) => {
  let qty = parseFloat(data.qty) || 0;
  let price = parseFloat(data.price) || 0;
  let discountPercent = parseFloat(data.discountPercent) || 0;
  let taxPercent = parseFloat(data.taxPercent) || 0;

  let base = qty * price;

  let discount = base * (discountPercent / 100);

  let taxable = base - discount;

  let tax = taxable * (taxPercent / 100);

  let total = taxable + tax;

  return {
    ...data,
    discount: discount.toFixed(2),
    tax: tax.toFixed(2),
    total: total.toFixed(2)
  };
};