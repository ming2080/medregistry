import type {
  CrisisManagementItem,
  CrisisPatientSource,
} from '../types/crisisValue';
import type { CrisisFilterOption } from '../data/crisisManagementData';

/** 患者来源固定顺序：顺序固定，条数由当前数据统计，零条来源仍保留 */
export const CRISIS_SOURCE_ORDER: CrisisPatientSource[] = ['住院', '门诊', '急诊'];

/** 临床科室筛选选项：由当前数据去重生成并带条数，按条数降序、科室名升序 */
export const getCrisisDepartmentOptions = (
  items: CrisisManagementItem[],
): CrisisFilterOption[] => {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    counts.set(item.department, (counts.get(item.department) ?? 0) + 1);
  });
  return [...counts.entries()]
    .map(([department, count]) => ({ value: department, label: department, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-CN'));
};

/** 患者来源筛选选项：按固定顺序排列，条数由当前数据统计 */
export const getCrisisSourceOptions = (
  items: CrisisManagementItem[],
): CrisisFilterOption[] =>
  CRISIS_SOURCE_ORDER.map((source) => ({
    value: source,
    label: source,
    count: items.filter((item) => item.patient.source === source).length,
  }));
