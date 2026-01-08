export default function validateNumber_fn(value) {
  const regex = /^[0-9]+(\.[0-9]+)?$/;
  const match = value.match(regex);

  if (match) {
    const number = parseFloat(match[0]);

    // Remove leading zeros if the number is an integer.
    if (Number.isInteger(number) && number > 0) {
      return parseFloat(number.toString().replace(/^0+/, ""));
    } else {
      return number;
    }
  } else {
    return 0;
  }
}


