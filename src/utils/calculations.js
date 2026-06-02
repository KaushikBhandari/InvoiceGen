export const calculateItemAmount = (
  quantity,
  unitPrice,
  taxPercent,
  discountPercent,
) => {
  const basePrice = quantity * unitPrice;
  const discountAmount = basePrice * (discountPercent / 100);
  const priceAfterDiscount = basePrice - discountAmount;
  const taxAmount = priceAfterDiscount * (taxPercent / 100);
  return priceAfterDiscount + taxAmount;
};

export const calculateInvoiceTotals = (items) => {
  let subtotal = 0;
  let totalTax = 0;
  let totalDiscount = 0;

  items.forEach((item) => {
    const basePrice = item.quantity * item.unitPrice;
    subtotal += basePrice;

    const discountAmount = basePrice * (item.discountPercent / 100);
    totalDiscount += discountAmount;

    const priceAfterDiscount = basePrice - discountAmount;
    const taxAmount = priceAfterDiscount * (item.taxPercent / 100);
    totalTax += taxAmount;
  });

  const grandTotal = subtotal - totalDiscount + totalTax;

  // Assuming IGST for default inter-state, or divided into CGST/SGST
  // This logic can be refined based on state-code matching in the future.
  const cgst = totalTax / 2;
  const sgst = totalTax / 2;
  const igst = totalTax;

  return {
    subtotal,
    totalTax,
    totalDiscount,
    cgst,
    sgst,
    igst,
    grandTotal,
  };
};

export const formatCurrency = (amount, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
