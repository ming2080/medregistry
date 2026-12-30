import { INSPECTION_CONCLUSION_ORDER } from '../data/departmentInspectionConfig';
import type {
  DepartmentCheckRecord,
  InspectionCheckerFilter,
  InspectionConclusionFilter,
  InspectionFilterOptions,
  InspectionRecordSummary,
} from '../types/departmentInspection';

// 筛选选项由当前设备记录去重生成并带条数，结论按配置顺序、只展示实际出现的值
export function buildInspectionFilterOptions(
  records: DepartmentCheckRecord[]
): InspectionFilterOptions {
  const conclusionCounts = new Map<string, number>();
  const checkerCounts = new Map<string, number>();
  records.forEach((rec) => {
    conclusionCounts.set(rec.conclusion, (conclusionCounts.get(rec.conclusion) ?? 0) + 1);
    checkerCounts.set(rec.checker, (checkerCounts.get(rec.checker) ?? 0) + 1);
  });
  return {
    conclusions: INSPECTION_CONCLUSION_ORDER.filter((c) => conclusionCounts.has(c)).map(
      (value) => ({ value, count: conclusionCounts.get(value) ?? 0 })
    ),
    checkers: Array.from(checkerCounts.entries())
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, 'zh-CN')),
  };
}

export function filterInspectionRecords(
  records: DepartmentCheckRecord[],
  conclusion: InspectionConclusionFilter,
  checker: InspectionCheckerFilter
): DepartmentCheckRecord[] {
  return records.filter(
    (rec) =>
      (conclusion === '全部结论' || rec.conclusion === conclusion) &&
      (checker === '全部检查者' || rec.checker === checker)
  );
}

// 汇总由筛选后列表一次遍历推导
export function buildInspectionSummary(
  allRecords: DepartmentCheckRecord[],
  filteredRecords: DepartmentCheckRecord[]
): InspectionRecordSummary {
  const summary: InspectionRecordSummary = {
    total: allRecords.length,
    filtered: filteredRecords.length,
    passCount: 0,
    deviationCount: 0,
    rectifyCount: 0,
    checkerCount: 0,
    itemCount: 0,
    abnormalItemCount: 0,
    latestCheckDate: '',
  };
  const checkers = new Set<string>();
  filteredRecords.forEach((rec) => {
    if (rec.conclusion === '合格' || rec.conclusion === '正常') summary.passCount += 1;
    if (rec.conclusion === '轻微偏差') summary.deviationCount += 1;
    if (rec.conclusion === '需整改') summary.rectifyCount += 1;
    checkers.add(rec.checker);
    summary.itemCount += rec.items.length;
    summary.abnormalItemCount += rec.items.filter(
      (item) => item.result !== '正常' && item.result !== '合格'
    ).length;
    if (rec.checkDate > summary.latestCheckDate) summary.latestCheckDate = rec.checkDate;
  });
  summary.checkerCount = checkers.size;
  return summary;
}
