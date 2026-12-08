// 骨髓工作站筛选下拉：选项由标本数据去重生成并带条数，不再写死选项列表，
// 避免出现数据里没有的选项、或数据里有却选不到的科室/状态。
import type { BoneMarrowItem } from '../data/boneMarrowData';
import { BONE_MARROW_STATUS_ORDER } from '../data/boneMarrowData';

export interface FilterOption {
  /** 选项值，如「血液内科」「未镜检」 */
  name: string;
  /** 该选项下的数据条数 */
  count: number;
}

/** 由标本数据去重生成镜检状态下拉选项（带条数），按状态固定顺序排列，只展示数据中实际存在的状态。 */
export function boneMarrowStatusOptions(
  items: readonly BoneMarrowItem[],
): FilterOption[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    counts.set(item.status, (counts.get(item.status) ?? 0) + 1);
  });
  return BONE_MARROW_STATUS_ORDER.filter((name) => counts.has(name)).map(
    (name) => ({ name, count: counts.get(name) ?? 0 }),
  );
}

/** 由标本数据去重生成送检科室下拉选项（带条数），按科室在数据中首次出现的顺序排列。 */
export function boneMarrowDepartmentOptions(
  items: readonly BoneMarrowItem[],
): FilterOption[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    counts.set(item.department, (counts.get(item.department) ?? 0) + 1);
  });
  return Array.from(counts.entries()).map(([name, count]) => ({
    name,
    count,
  }));
}
