/** 报告模板管理页配置：单位、业务小组展示顺序与分页等写死项抽离于此。 */

/** 单位名称下拉（页面顶部筛选，当前数据未按单位拆分，仅作查询口径） */
export const REPORT_TEMPLATE_HOSPITAL_UNITS = ['中心医院', '第一分院', '东院区'] as const;

/** 业务小组展示顺序：下拉与汇总构成均按此顺序，只展示数据中实际出现的小组 */
export const REPORT_TEMPLATE_SUB_GROUP_ORDER = [
  '生化组',
  '临检组',
  '免疫组',
  '微生物组',
  '分子生物组',
] as const;

/** 业务小组筛选「全部」的取值 */
export const REPORT_TEMPLATE_ALL_SUB_GROUPS = '全部';

/** 页面默认选中的业务小组（与原页面默认一致） */
export const REPORT_TEMPLATE_DEFAULT_SUB_GROUP = '生化组';

/** 每页条数（原页面固定 10 条/页） */
export const REPORT_TEMPLATE_PAGE_SIZE = 10;
