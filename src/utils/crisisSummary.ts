import type {
  CrisisManagementItem,
  CrisisPatientSource,
  CrisisStatus,
} from '../types/crisisValue';

export interface CrisisSummary {
  total: number;
  byStatus: Record<CrisisStatus, number>;
  bySource: Record<CrisisPatientSource, number>;
  departmentCount: number;
}

/** 危急值汇总：一次遍历推导各状态、患者来源条数与涉及科室数，供汇总条随筛选联动 */
export const summarizeCrisisItems = (
  items: CrisisManagementItem[],
): CrisisSummary => {
  const summary: CrisisSummary = {
    total: items.length,
    byStatus: { 待处理: 0, 已通知: 0, 已反馈: 0, 已忽略: 0 },
    bySource: { 住院: 0, 门诊: 0, 急诊: 0 },
    departmentCount: 0,
  };
  const departments = new Set<string>();
  items.forEach((item) => {
    summary.byStatus[item.status] += 1;
    summary.bySource[item.patient.source] += 1;
    departments.add(item.department);
  });
  summary.departmentCount = departments.size;
  return summary;
};

/** 查询时间范围匹配：按危急值产生日期（createdAt 前 10 位）真实过滤，起止为空表示不限 */
export const isCrisisInDateRange = (
  item: CrisisManagementItem,
  dateStart: string,
  dateEnd: string,
): boolean => {
  const createdDate = item.createdAt.slice(0, 10);
  if (dateStart && createdDate < dateStart) return false;
  if (dateEnd && createdDate > dateEnd) return false;
  return true;
};
