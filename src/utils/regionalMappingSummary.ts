// 区域检验对照页的筛选、汇总与智能匹配工具：
// 状态选项与条数、匹配率、机构条数都由当前对照数据推导，
// 数据增删或状态变更后随之更新，不再写死。

import {
  REGIONAL_AUTO_MATCH_MIN_OVERLAP,
  REGIONAL_MAPPING_STATUS_LABELS,
  REGIONAL_MAPPING_STATUS_ORDER,
} from '../data/regionalMappingConfig';
import {
  RegionalMappingStats,
  RegionalMappingStatus,
  RegionalMappingStatusFilter,
  RegionalMappingStatusOption,
} from '../types/regionalMapping';

interface HasPartnerAndStatus {
  partnerId: string;
  status: RegionalMappingStatus;
}

/** 某个送检机构在某一对照分类下的汇总，待审核单列、不并入未对照。 */
export function regionalMappingStats<T extends HasPartnerAndStatus>(
  items: readonly T[],
  partnerId: string,
): RegionalMappingStats {
  let total = 0;
  let matched = 0;
  let unmatched = 0;
  let reviewRequired = 0;
  items.forEach((item) => {
    if (item.partnerId !== partnerId) return;
    total += 1;
    if (item.status === 'matched') matched += 1;
    else if (item.status === 'unmatched') unmatched += 1;
    else reviewRequired += 1;
  });
  return {
    total,
    matched,
    unmatched,
    reviewRequired,
    rate: total > 0 ? ((matched / total) * 100).toFixed(1) : '0',
  };
}

/**
 * 状态筛选选项：全部 + 当前机构当前分类数据里实际出现的状态，
 * 每项带条数；当前选中但数据里已不存在的状态也保留（条数为 0），
 * 避免下拉选了却看不到自己选的是什么。
 */
export function regionalMappingStatusOptions<T extends HasPartnerAndStatus>(
  items: readonly T[],
  partnerId: string,
  selected: RegionalMappingStatusFilter,
): RegionalMappingStatusOption[] {
  const stats = regionalMappingStats(items, partnerId);
  const countOf: Record<RegionalMappingStatus, number> = {
    matched: stats.matched,
    unmatched: stats.unmatched,
    review_required: stats.reviewRequired,
  };
  const options: RegionalMappingStatusOption[] = [
    { value: 'all', label: '全部', count: stats.total },
  ];
  REGIONAL_MAPPING_STATUS_ORDER.forEach((status) => {
    if (countOf[status] > 0 || selected === status) {
      options.push({
        value: status,
        label: REGIONAL_MAPPING_STATUS_LABELS[status],
        count: countOf[status],
      });
    }
  });
  return options;
}

/** 每个送检机构的对照条数，供送检医院下拉标注。 */
export function regionalPartnerCounts<T extends { partnerId: string }>(
  items: readonly T[],
): Map<string, number> {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    counts.set(item.partnerId, (counts.get(item.partnerId) ?? 0) + 1);
  });
  return counts;
}

/** 按机构、状态与关键字过滤对照列表；关键字匹配任一可搜索字段。 */
export function filterRegionalMappings<T extends HasPartnerAndStatus>(
  items: readonly T[],
  partnerId: string,
  statusFilter: RegionalMappingStatusFilter,
  searchQuery: string,
  searchFields: (item: T) => string[],
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (item.partnerId !== partnerId) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (q && !searchFields(item).some((field) => field.toLowerCase().includes(q))) {
      return false;
    }
    return true;
  });
}

/** 两个名称的最长公共子串长度（智能匹配的相似度口径）。 */
function longestCommonSubstringLength(a: string, b: string): number {
  let best = 0;
  const dp = new Array<number>(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = 0;
    for (let j = 1; j <= b.length; j += 1) {
      const saved = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev + 1 : 0;
      if (dp[j] > best) best = dp[j];
      prev = saved;
    }
  }
  return best;
}

/**
 * 为未对照名称在中心标准库里找最相近的一项：最长公共子串达到阈值才算命中，
 * 找不到返回 undefined（保持未对照，不硬配一个不相干的中心项目）。
 */
export function findRegionalAutoMatch<C>(
  partnerName: string,
  centerItems: readonly C[],
  centerName: (item: C) => string,
): C | undefined {
  let bestItem: C | undefined;
  let bestScore = 0;
  centerItems.forEach((item) => {
    const score = longestCommonSubstringLength(partnerName, centerName(item));
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  });
  return bestScore >= REGIONAL_AUTO_MATCH_MIN_OVERLAP ? bestItem : undefined;
}
