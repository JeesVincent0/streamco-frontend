const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

/** The API always works in paisa (1 rupee = 100 paisa). */
export const formatPaisa = (paisa: number) => inrFormatter.format(paisa / 100);

export const rupeesToPaisa = (rupees: string) =>
  Math.round(Number(rupees) * 100);
