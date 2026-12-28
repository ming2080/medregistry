// 微生物标准菌株筛选：质控分类 / 状态下拉由当前盒菌株数据去重生成并带条数，
// 只展示数据中实际出现的值；搜索扩到分类、状态、批号、传代代数与存放人员。

import { STANDARD_STRAIN_ALL, STRAIN_STATUS_ORDER } from '../data/standardStrainConfig';
import type { StandardStrainItem } from '../types/standardStrain';
import { countedOptions, type CountedOption } from './countedOptions';

export interface StandardStrainFilter {
  keyword: string;
  category: string;
  status: string;
}

/** 质控分类筛选选项（按首次出现顺序，带株数） */
export function standardStrainCategoryOptions(
  strains: readonly StandardStrainItem[],
): CountedOption[] {
  return countedOptions(strains, (s) => s.strainCategory);
}

/** 状态筛选选项（按配置的状态顺序排列，数据里没有的状态不展示，带株数） */
export function standardStrainStatusOptions(
  strains: readonly StandardStrainItem[],
): CountedOption[] {
  const counts = new Map<string, number>();
  strains.forEach((s) => counts.set(s.status, (counts.get(s.status) ?? 0) + 1));
  return STRAIN_STATUS_ORDER.filter((status) => counts.has(status)).map((status) => ({
    name: status,
    count: counts.get(status) ?? 0,
  }));
}

/** 是否有任一筛选生效（决定孔位网格是否高亮命中孔位） */
export function hasStandardStrainFilter(filter: StandardStrainFilter): boolean {
  return (
    filter.keyword.trim() !== '' ||
    filter.category !== STANDARD_STRAIN_ALL ||
    filter.status !== STANDARD_STRAIN_ALL
  );
}

/** 按关键词 + 质控分类 + 状态过滤菌株；分类/状态为「全部」时不限制。 */
export function filterStandardStrains(
  strains: readonly StandardStrainItem[],
  filter: StandardStrainFilter,
): StandardStrainItem[] {
  const q = filter.keyword.trim().toLowerCase();
  return strains.filter((s) => {
    if (filter.category !== STANDARD_STRAIN_ALL && s.strainCategory !== filter.category) {
      return false;
    }
    if (filter.status !== STANDARD_STRAIN_ALL && s.status !== filter.status) return false;
    if (!q) return true;
    return (
      s.atccNo.toLowerCase().includes(q) ||
      s.strainBarcode.toLowerCase().includes(q) ||
      s.chineseName.toLowerCase().includes(q) ||
      s.latinName.toLowerCase().includes(q) ||
      s.wellCode.toLowerCase().includes(q) ||
      s.sourceOrg.toLowerCase().includes(q) ||
      s.strainCategory.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q) ||
      s.lotNo.toLowerCase().includes(q) ||
      s.passage.toLowerCase().includes(q) ||
      s.storagePerson.toLowerCase().includes(q)
    );
  });
}
