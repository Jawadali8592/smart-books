import getSymbolFromCurrency from "currency-symbol-map";

function getCurrencySymbol(currencyCode) {
  // const formatter = new Intl.NumberFormat(undefined, {
  //   style: "currency",
  //   currency: currencyCode,
  // });
  // const formattedNumber = formatter.format(1);
  // const format_num = formattedNumber.replace(/\d+/, ""); // Remove digits to get the symbol
  // const currencySymbol = format_num;
  // const symbol = currencySymbol.replace(/\.00$/, "");
  const symbol = getSymbolFromCurrency(currencyCode);
  return symbol;
}

export default getCurrencySymbol;
