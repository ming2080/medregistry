// 库房分组：按存放位置 / 库房名称中的关键字归组，供试剂库存查询、试剂盘点、
// 试剂入库等页面的「当前库房」筛选下拉共用；选项由在库数据去重生成并带条数，
// 不再写死库房列表，避免出现数据里没有的库房、或选了库房却筛不出结果。

/** 库房分组在下拉中的固定展示顺序，只展示数据中实际存在的分组。 */
export const WAREHOUSE_GROUP_ORDER = [
  '生化库',
  '免疫库',
  '血液库',
  '临检库',
  '质控专用库',
  '急诊专库',
  '微生物库',
  '输血科库',
  '检验科总库',
  '其他库房',
] as const;

/** 按货位 / 库房名称归组：命中关键字即归入对应库房，都不命中归入「其他库房」。 */
export function warehouseGroupOf(location: string): string {
  if (location.includes('生化')) return '生化库';
  if (location.includes('免疫')) return '免疫库';
  if (location.includes('血液')) return '血液库';
  if (location.includes('临检')) return '临检库';
  if (location.includes('质控')) return '质控专用库';
  if (location.includes('急诊')) return '急诊专库';
  if (location.includes('微生物')) return '微生物库';
  if (location.includes('输血')) return '输血科库';
  if (location.includes('总库')) return '检验科总库';
  return '其他库房';
}

export interface WarehouseOption {
  /** 库房分组名，如「生化库」 */
  name: string;
  /** 该分组下的数据条数 */
  count: number;
}

/** 由数据去重生成库房下拉选项（带条数），按固定顺序排列。 */
export function warehouseOptions<T>(
  items: readonly T[],
  getLocation: (item: T) => string,
): WarehouseOption[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    const group = warehouseGroupOf(getLocation(item));
    counts.set(group, (counts.get(group) ?? 0) + 1);
  });
  return WAREHOUSE_GROUP_ORDER.filter((name) => counts.has(name)).map((name) => ({
    name,
    count: counts.get(name) ?? 0,
  }));
}

/**
 * 由多处库房字段去重生成库房下拉选项（带条数），按固定顺序排列。
 * 如调拨单同时有调出/调入库房，同一单据的两个库房各计一次，
 * 选项条数为该分组在全部字段中出现的次数。
 */
export function warehouseOptionsMany<T>(
  items: readonly T[],
  getLocations: (item: T) => string[],
): WarehouseOption[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    getLocations(item).forEach((location) => {
      const group = warehouseGroupOf(location);
      counts.set(group, (counts.get(group) ?? 0) + 1);
    });
  });
  return WAREHOUSE_GROUP_ORDER.filter((name) => counts.has(name)).map((name) => ({
    name,
    count: counts.get(name) ?? 0,
  }));
}
