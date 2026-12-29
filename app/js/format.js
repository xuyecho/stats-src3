// format.js — number and text formatting for PetaAngka.
// One job: turn raw figures into the exact strings the pages display,
// always in the en-US grouping style the site uses everywhere.

const intFmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export function fmtInt(n) {
  return intFmt.format(Math.round(n));
}

// One decimal place, e.g. 5.03 -> "5.0", 281.6 -> "281.6".
export function fmt1(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

// Two decimals trimmed of a trailing zero run, e.g. 5.03 -> "5.03", 4.90 -> "4.9".
export function fmtPct(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
}

// Signed change with an explicit + or -, e.g. 0.83 -> "+0.83", -2.07 -> "-2.07".
export function fmtSigned(n) {
  const s = fmtPct(Math.abs(n));
  return (n < 0 ? '-' : '+') + s;
}

// Population stored in thousands -> "49,935,000" style full count.
export function fmtThousands(k) {
  return fmtInt(k * 1000);
}

// Share of a total as a one-decimal percent string, e.g. share(50054, 281604) -> "17.8%".
export function fmtShare(part, total) {
  return fmt1((part / total) * 100) + '%';
}
