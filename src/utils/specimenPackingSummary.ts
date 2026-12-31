// 标本打包页筛选与汇总逻辑：包列表真实过滤（时间范围/状态/打包人/目的
// 科室/关键字）与筛选后汇总、当前包明细构成推导，供页面与汇总条共用。
import { PACK_STATUS_ORDER, PACK_STATUS_TAB_CLASS } from '../data/specimenPackingConfig';
import type { PackageBatchItem, PackageDetailItem, PackingFilters } from '../types/specimenPacking';

/** 状态页签：由包批次数据去重生成并带条数，按配置顺序只展示实际出现的状态。 */
export function buildPackStatusTabs(packages: readonly PackageBatchItem[]) {
  const counts = new Map<string, number>();
  packages.forEach((pkg) => counts.set(pkg.status, (counts.get(pkg.status) ?? 0) + 1));
  return [
    { value: 'all', label: '全部批次', count: packages.length, activeClass: 'text-slate-900' },
    ...PACK_STATUS_ORDER.filter((status) => counts.has(status)).map((status) => ({
      value: status as string,
      label: status,
      count: counts.get(status) ?? 0,
      activeClass: PACK_STATUS_TAB_CLASS[status],
    })),
  ];
}

/** 打包时间范围真实过滤：起止为「YYYY-MM-DD HH:mm」文本，结束分钟内含秒。 */
function withinPackTime(packTime: string, startDate: string, endDate: string): boolean {
  const start = startDate.trim();
  const end = endDate.trim();
  if (start && packTime < start) return false;
  if (end && packTime > (end.length === 16 ? `${end}:59` : end)) return false;
  return true;
}

export function filterPackages(
  packages: readonly PackageBatchItem[],
  filters: PackingFilters,
): PackageBatchItem[] {
  const kw = filters.keyword.trim().toLowerCase();
  return packages.filter((pkg) => {
    if (!withinPackTime(pkg.packTime, filters.startDate, filters.endDate)) return false;
    if (filters.status !== 'all' && pkg.status !== filters.status) return false;
    if (filters.packer !== 'all' && pkg.packer !== filters.packer) return false;
    if (filters.destination !== 'all' && pkg.destinationDept !== filters.destination) return false;
    if (kw) {
      const haystack = [
        pkg.packageBarcode,
        pkg.packer,
        pkg.fromDept,
        pkg.destinationDept,
        pkg.transferBoxNo ?? '',
        pkg.status,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(kw)) return false;
    }
    return true;
  });
}

export interface FilteredPackSummary {
  total: number;
  /** 按配置顺序、只含实际出现状态的构成，如「已打包 3 批 · 已送检 1 批」。 */
  statusParts: { status: string; count: number }[];
  tubeCount: number;
  packerCount: number;
  destinationCount: number;
}

/** 筛选后汇总：一次遍历推导状态构成，管数按筛选后包条码关联明细统计。 */
export function summarizeFilteredPackages(
  filtered: readonly PackageBatchItem[],
  details: readonly PackageDetailItem[],
): FilteredPackSummary {
  const statusCounts = new Map<string, number>();
  const packers = new Set<string>();
  const destinations = new Set<string>();
  const barcodes = new Set<string>();
  filtered.forEach((pkg) => {
    statusCounts.set(pkg.status, (statusCounts.get(pkg.status) ?? 0) + 1);
    packers.add(pkg.packer);
    destinations.add(pkg.destinationDept);
    barcodes.add(pkg.packageBarcode);
  });
  return {
    total: filtered.length,
    statusParts: PACK_STATUS_ORDER.filter((s) => statusCounts.has(s)).map((s) => ({
      status: s,
      count: statusCounts.get(s) ?? 0,
    })),
    tubeCount: details.filter((d) => barcodes.has(d.packageBarcode)).length,
    packerCount: packers.size,
    destinationCount: destinations.size,
  };
}

export interface PackDetailSummary {
  total: number;
  emergencyCount: number;
  patientTypeParts: { name: string; count: number }[];
  sampleTypeParts: { name: string; count: number }[];
  deptCount: number;
}

/** 当前包明细构成：患者类别、样本类型去重带条数，急诊单列，申请科室去重计数。 */
export function summarizePackDetails(
  details: readonly PackageDetailItem[],
): PackDetailSummary {
  const patientTypes = new Map<string, number>();
  const sampleTypes = new Map<string, number>();
  const depts = new Set<string>();
  let emergencyCount = 0;
  details.forEach((d) => {
    patientTypes.set(d.patientType, (patientTypes.get(d.patientType) ?? 0) + 1);
    sampleTypes.set(d.sampleType, (sampleTypes.get(d.sampleType) ?? 0) + 1);
    depts.add(d.applyDept);
    if (d.patientType === '急诊') emergencyCount += 1;
  });
  const toParts = (m: Map<string, number>) =>
    Array.from(m.entries()).map(([name, count]) => ({ name, count }));
  return {
    total: details.length,
    emergencyCount,
    patientTypeParts: toParts(patientTypes),
    sampleTypeParts: toParts(sampleTypes),
    deptCount: depts.size,
  };
}
