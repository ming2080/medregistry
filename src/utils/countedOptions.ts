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

export interface CountedOptionWithDetail extends CountedOption {
  /** 该值下出现过的明细值（按首次出现顺序去重），如该检验单元用过的仪器 */
  details: string[];
}

/**
 * 由数据去重生成带条数、带明细的下拉选项：按首次出现顺序排列；条数为该值
 * 出现的行数；明细为该值下出现过的去重明细值，供选项标签保留原写死标签
 * 里的补充信息（如检验单元选项附带用过的仪器）。
 */
export function countedOptionsWithDetail<T>(
  items: readonly T[],
  getValue: (item: T) => string,
  getDetail: (item: T) => string,
): CountedOptionWithDetail[] {
  const groups = new Map<string, { count: number; details: string[] }>();
  items.forEach((item) => {
    const value = getValue(item);
    const detail = getDetail(item).trim();
    let group = groups.get(value);
    if (!group) {
      group = { count: 0, details: [] };
      groups.set(value, group);
    }
    group.count += 1;
    if (detail && !group.details.includes(detail)) {
      group.details.push(detail);
    }
  });
  return Array.from(groups.entries()).map(([name, group]) => ({
    name,
    count: group.count,
    details: group.details,
  }));
}
