// 微生物标准菌株汇总：一次遍历推导筛选后列表的总数、状态构成、分类构成与最近有效期，
// 汇总条与筛选结果共用同一口径，存入/取用/销毁后随数据自动更新。

import { STRAIN_STATUS_ORDER } from '../data/standardStrainConfig';
import type { StandardStrainItem, StrainStatus } from '../types/standardStrain';

export interface StandardStrainSummary {
  /** 筛选后菌株总数 */
  total: number;
  /** 各状态株数（仅含数据中出现的状态，按配置顺序） */
  byStatus: { status: StrainStatus; count: number }[];
  /** 各质控分类株数（按首次出现顺序） */
  byCategory: { category: string; count: number }[];
  /** 筛选后菌株中最近的有效期（无菌株时为 null） */
  nearestExpiry: string | null;
}

export function summarizeStandardStrains(
  strains: readonly StandardStrainItem[],
): StandardStrainSummary {
  const statusCounts = new Map<StrainStatus, number>();
  const categoryCounts = new Map<string, number>();
  let nearestExpiry: string | null = null;

  strains.forEach((s) => {
    statusCounts.set(s.status, (statusCounts.get(s.status) ?? 0) + 1);
    categoryCounts.set(s.strainCategory, (categoryCounts.get(s.strainCategory) ?? 0) + 1);
    if (s.expiryDate && (nearestExpiry === null || s.expiryDate < nearestExpiry)) {
      nearestExpiry = s.expiryDate;
    }
  });

  return {
    total: strains.length,
    byStatus: STRAIN_STATUS_ORDER.filter((status) => statusCounts.has(status)).map((status) => ({
      status,
      count: statusCounts.get(status) ?? 0,
    })),
    byCategory: Array.from(categoryCounts.entries()).map(([category, count]) => ({
      category,
      count,
    })),
    nearestExpiry,
  };
}
