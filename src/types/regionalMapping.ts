// 区域检验对照页的类型：对照分类、状态筛选与汇总口径集中在此，
// 页面、配置与工具函数共用，避免各处各写一份字符串联合类型。

/** 对照分类：申请项目 / 标本类型 */
export type RegionalMappingType = 'apply_item' | 'specimen_type';

/** 对照状态（申请项目含待审核，标本类型只有已对照 / 未对照） */
export type RegionalMappingStatus = 'matched' | 'unmatched' | 'review_required';

/** 状态筛选：全部或某一种对照状态 */
export type RegionalMappingStatusFilter = 'all' | RegionalMappingStatus;

/** 某个送检机构在某一对照分类下的汇总（一次遍历推导） */
export interface RegionalMappingStats {
  total: number;
  matched: number;
  unmatched: number;
  /** 待审核条数单列，不再并入未对照 */
  reviewRequired: number;
  /** 已对照占比（%），保留一位小数；无数据时为 '0' */
  rate: string;
}

/** 带条数的状态筛选选项 */
export interface RegionalMappingStatusOption {
  value: RegionalMappingStatusFilter;
  label: string;
  count: number;
}
