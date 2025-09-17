function formatNumber(
  value: unknown,
  thousandSeparator: string = ",",
  decimalSeparator: string = "."
): string {
  if (value === null || value === undefined) return "0";

  let num: number;

  if (typeof value === "string") {
    num = parseFloat(value);
  } else if (typeof value === "number") {
    num = value;
  } else {
    return "0";
  }

  if (isNaN(num)) return "0";

  const [integerPart, decimalPart] = num.toString().split(".");

  const formattedInt = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    thousandSeparator
  );

  return decimalPart !== undefined
    ? `${formattedInt}${decimalSeparator}${decimalPart}`
    : formattedInt;
}

function formatNumberTwoDecimal(
  value: unknown,
  thousandSeparator: string = ",",
  decimalSeparator: string = ".",
  fractionDigits: number = 2
): string {
  if (value === null || value === undefined) return "0";

  let num: number;

  if (typeof value === "string") {
    num = parseFloat(value);
  } else if (typeof value === "number") {
    num = value;
  } else {
    return "0";
  }

  if (isNaN(num)) return "0";

  const fixed = num.toFixed(fractionDigits);
  const [integerPart, decimalPart] = fixed.split(".");

  const formattedInt = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    thousandSeparator
  );

  return decimalPart !== undefined
    ? `${formattedInt}${decimalSeparator}${decimalPart}`
    : formattedInt;
}

function randomString(length = 10): string {
  let result = "";
  const characters =
    "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/\\";
  const charactersLength = characters.length;
  for (let i = 0; i < length; i += 1) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

const isNotNumber = (value: number | string) => {
  const num = Number(value);

  if (isNaN(num)) return isNaN(num);

  // if (num < 0) return true

  if (num == Infinity) return true;

  return false;
};

const safeNumber = (
  val: string | number | null | undefined | unknown,
  fallback = 0
): number => {
  const num = Number(val);
  return isNaN(num) || num === 0 ? fallback : num;
};

const setStatusColor = (status: string | null | undefined) => {
  switch (status?.toLocaleLowerCase()) {
    case "in progress":
      return "bg-yellow-500 dark:bg-yellow-400";
    case "approved":
      return "bg-green-500 dark:bg-green-400";
    case "on hold":
      return "bg-zinc-500 dark:bg-zinc-400";
    case "cancelled":
      return "bg-red-500 dark:bg-red-400";
    case "invoice":
      return "bg-blue-500 dark:bg-blue-400";
    case "waiting":
      return "bg-gray-500 dark:bg-gray-400";
    case "unscheduled":
      return "bg-gray-500 dark:bg-gray-400";
    default:
      return "bg-blue-500 dark:bg-blue-400";
  }
};

export {
  formatNumber,
  randomString,
  isNotNumber,
  setStatusColor,
  safeNumber,
  formatNumberTwoDecimal,
};
