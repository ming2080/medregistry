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

/**
 * 由多值字段去重生成带条数的下拉选项：先把每行的字段值按分隔符拆成原子值
 * （如「呼吸内科、重症医学科(ICU)」拆成两个科室，「痰液/肺泡灌洗液」拆成
 * 两种标本来源），按首次出现顺序排列；条数为字段值包含该原子值的行数，
 * 与按包含匹配的筛选逻辑一致，同一行只计一次。
 */
export function countedSplitOptions<T>(
  items: readonly T[],
  getValue: (item: T) => string,
  separators: RegExp,
): CountedOption[] {
  const names: string[] = [];
  const seen = new Set<string>();
  items.forEach((item) => {
    getValue(item)
      .split(separators)
      .map((part) => part.trim())
      .filter(Boolean)
      .forEach((name) => {
        if (!seen.has(name)) {
          seen.add(name);
          names.push(name);
        }
      });
  });
  return names.map((name) => ({
    name,
    count: items.filter((item) => getValue(item).includes(name)).length,
  }));
}
