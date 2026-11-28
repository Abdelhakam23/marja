const arabic = '٠١٢٣٤٥٦٧٨٩'

export function toArabic(n: number | string) {
  return String(n).replace(/\d/g, (d) => arabic[Number(d)])
}
