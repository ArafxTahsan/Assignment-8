export function compactNumber(value) {
  if (value >= 1000000) {
    return `${Number((value / 1000000).toFixed(1))}M`;
  }

  if (value >= 1000) {
    return `${Number((value / 1000).toFixed(1))}K`;
  }

  return String(value);
}

export function fullNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}
