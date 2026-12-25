// Shared list of currencies the app recognizes. Extend this array to add
// more chains/tokens — every page (search filters, register form, submit
// form) reads from this single source so they never drift out of sync.
const CURRENCIES = [
  { code: "PI", label: "Pi", symbol: "π" },
];

function currencyLabel(code) {
  const c = CURRENCIES.find((c) => c.code === code);
  return c ? `${c.symbol} ${c.label}` : code;
}
