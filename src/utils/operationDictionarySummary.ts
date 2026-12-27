// 操作字典筛选与汇总：分类计数、操作人选项、搜索扩围、汇总一次遍历推导，
// 保证左侧菜单角标、筛选下拉、汇总条与列表始终同源。
import type {
  OperationDictCategory,
  OperationDictItem,
} from '../types/operationDictionary';
import { OPERATION_DICT_CODE_PAD_LENGTH } from '../data/operationDictionaryConfig';
import { countedOptions, type CountedOption } from './countedOptions';

export interface OperationDictFilters {
  category: OperationDictCategory;
  /** 'all' 表示全部操作人 */
  operator: string;
  keyword: string;
  disabledOnly: boolean;
}

export interface OperationDictCategoryCount {
  total: number;
  disabled: number;
}

export interface OperationDictSummary {
  total: number;
  active: number;
  disabled: number;
  /** 筛选后条目涉及的操作人数（去重） */
  operators: number;
  /** 未填写说明的条目数 */
  withoutExplanation: number;
}

/** 各字典类型的条目总数与停用数，一次遍历推导，供左侧菜单角标使用。 */
export function operationDictCategoryCounts(
  items: readonly OperationDictItem[],
): Map<OperationDictCategory, OperationDictCategoryCount> {
  const counts = new Map<OperationDictCategory, OperationDictCategoryCount>();
  items.forEach((item) => {
    let count = counts.get(item.category);
    if (!count) {
      count = { total: 0, disabled: 0 };
      counts.set(item.category, count);
    }
    count.total += 1;
    if (item.status === '停用') count.disabled += 1;
  });
  return counts;
}

/** 当前字典类型下出现过的操作人选项，带条数；增删改后随之更新。 */
export function operationDictOperatorOptions(
  items: readonly OperationDictItem[],
  category: OperationDictCategory,
): CountedOption[] {
  return countedOptions(
    items.filter((item) => item.category === category),
    (item) => item.operator,
  );
}

function matchesKeyword(item: OperationDictItem, keyword: string): boolean {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return true;
  const fields = [
    item.code,
    item.name,
    item.explanation,
    item.category,
    item.status,
    item.operator,
  ];
  return fields.some((field) => field.toLowerCase().includes(kw));
}

export function filterOperationDictItems(
  items: readonly OperationDictItem[],
  filters: OperationDictFilters,
): OperationDictItem[] {
  return items.filter((item) => {
    if (item.category !== filters.category) return false;
    if (filters.operator !== 'all' && item.operator !== filters.operator) return false;
    if (filters.disabledOnly && item.status !== '停用') return false;
    return matchesKeyword(item, filters.keyword);
  });
}

export function summarizeOperationDictItems(
  items: readonly OperationDictItem[],
): OperationDictSummary {
  const summary: OperationDictSummary = {
    total: items.length,
    active: 0,
    disabled: 0,
    operators: 0,
    withoutExplanation: 0,
  };
  const operators = new Set<string>();
  items.forEach((item) => {
    if (item.status === '启用') summary.active += 1;
    else summary.disabled += 1;
    if (item.operator.trim()) operators.add(item.operator);
    if (!item.explanation.trim()) summary.withoutExplanation += 1;
  });
  summary.operators = operators.size;
  return summary;
}

/** 同一字典类型下编码是否已被其他条目占用（编辑时排除自身）。 */
export function hasDuplicateOperationDictCode(
  items: readonly OperationDictItem[],
  category: OperationDictCategory,
  code: string,
  excludeId?: string,
): boolean {
  const normalized = code.trim();
  return items.some(
    (item) =>
      item.category === category &&
      item.code.trim() === normalized &&
      item.id !== excludeId,
  );
}

/** 新增条目的自动编码：同类型现有最大数字编码加一并补零，无数字编码时从 001 起。 */
export function nextOperationDictCode(
  items: readonly OperationDictItem[],
  category: OperationDictCategory,
): string {
  const existingCodes = items
    .filter((item) => item.category === category)
    .map((item) => parseInt(item.code, 10))
    .filter((num) => !Number.isNaN(num));
  const nextCodeNum = existingCodes.length > 0 ? Math.max(...existingCodes) + 1 : 1;
  return String(nextCodeNum).padStart(OPERATION_DICT_CODE_PAD_LENGTH, '0');
}
