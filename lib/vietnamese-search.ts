// Keep this transform in sync with migration 0013. Fold only Vietnamese marks.
export function foldVietnameseSearch(value: string): string {
  return value.normalize("NFD")
    .replace(/[\u0300\u0301\u0302\u0303\u0306\u0309\u031b\u0323]/g, "")
    .replace(/Đ/g, "D")
    .replace(/đ/g, "d")
    .replace(/[A-Z]/g, part => part.toLowerCase());
}
