// 通用带条数下拉选项：由数据去重生成，供各页面的筛选下拉共用；
// 只展示数据中实际出现的值，避免出现数据里没有的选项、或选了却筛不出结果。

export interface CountedOption {
  /** 选项值，如入库类型「外购入库」、状态「审核」 */
  name: string;
  /** 该值在数据中出现的条数 */
  count: number;
}

/** 由数据去重生成带条数的下拉选项，按首次出现顺序排列。 */
export function countedOptions<T>(
  items: readonly T[],
  getValue: (item: T) => string,
): CountedOption[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    const value = getValue(item);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}
