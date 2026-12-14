// This legacy value exists in persisted demo/test posts. Keep it filterable
// without migrating rows or translating unknown user-entered labels.
export function postCategoryLabel(value: string): string {
  return value === "other" ? "Khác" : value;
}
