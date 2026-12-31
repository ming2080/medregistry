// 微生物质控项目页筛选、汇总与保存校验：
// 左侧两列计数一次遍历推导，筛选下拉只展示当前类别实际出现的值并带条数，
// 汇总条由筛选后列表推导，保存时校验同类别项目名不重复、固定值完整且默认值唯一。

import {
  QC_CONTROL_RESULTS,
  QC_VALUE_TYPE_ORDER,
} from '../data/microbiologyQcProjectConfig';
import type {
  QcControlResult,
  QcMainType,
  QcProjectItem,
  QcProjectStatusFilter,
  QcValueOption,
  QcValueType,
} from '../types/microbiologyQcProject';
import { countedOptions, type CountedOption } from './countedOptions';

export interface QcProjectCounts {
  /** 每个质控类型下的项目数 */
  byType: Map<QcMainType, number>;
  /** 当前质控类型下每个对象类别的项目数（键为类别名） */
  byCategory: Map<string, number>;
  /** 当前质控类型下每个类别的停用项目数 */
  disabledByCategory: Map<string, number>;
}

/** 一次遍历同时推导左侧质控类型与对象类别两列的计数。 */
export function countQcProjects(
  projects: readonly QcProjectItem[],
  activeQcType: QcMainType,
): QcProjectCounts {
  const byType = new Map<QcMainType, number>();
  const byCategory = new Map<string, number>();
  const disabledByCategory = new Map<string, number>();
  projects.forEach((p) => {
    byType.set(p.qcType, (byType.get(p.qcType) ?? 0) + 1);
    if (p.qcType === activeQcType) {
      byCategory.set(p.category, (byCategory.get(p.category) ?? 0) + 1);
      if (!p.isEnabled) {
        disabledByCategory.set(p.category, (disabledByCategory.get(p.category) ?? 0) + 1);
      }
    }
  });
  return { byType, byCategory, disabledByCategory };
}

export interface QcProjectFilterOptions {
  valueTypes: CountedOption[];
  operators: CountedOption[];
  enabledCount: number;
  disabledCount: number;
}

/**
 * 由当前类别项目生成筛选下拉：值类型按配置顺序、只展示实际出现的值，
 * 维护人按首次出现顺序，均带条数；状态计数供状态下拉标注。
 */
export function buildQcProjectFilterOptions(
  categoryProjects: readonly QcProjectItem[],
): QcProjectFilterOptions {
  const valueTypeCounts = new Map<string, number>();
  let enabledCount = 0;
  categoryProjects.forEach((p) => {
    valueTypeCounts.set(p.valueType, (valueTypeCounts.get(p.valueType) ?? 0) + 1);
    if (p.isEnabled) enabledCount += 1;
  });
  return {
    valueTypes: QC_VALUE_TYPE_ORDER.filter((t) => valueTypeCounts.has(t)).map((t) => ({
      name: t,
      count: valueTypeCounts.get(t) ?? 0,
    })),
    operators: countedOptions(categoryProjects, (p) => p.operator),
    enabledCount,
    disabledCount: categoryProjects.length - enabledCount,
  };
}

export interface QcProjectFilters {
  qcType: QcMainType;
  category: string;
  searchKeyword: string;
  valueType: string; // '全部' 或具体值类型
  status: QcProjectStatusFilter;
  operator: string; // '全部' 或具体维护人
}

/** 按质控类型、类别、值类型、状态、维护人与关键字过滤；关键字扩到固定值与对照结果。 */
export function filterQcProjects(
  projects: readonly QcProjectItem[],
  filters: QcProjectFilters,
): QcProjectItem[] {
  const q = filters.searchKeyword.trim().toLowerCase();
  return projects.filter((p) => {
    if (p.qcType !== filters.qcType || p.category !== filters.category) return false;
    if (filters.valueType !== '全部' && p.valueType !== (filters.valueType as QcValueType)) {
      return false;
    }
    if (filters.status === '启用' && !p.isEnabled) return false;
    if (filters.status === '停用' && p.isEnabled) return false;
    if (filters.operator !== '全部' && p.operator !== filters.operator) return false;
    if (!q) return true;
    const haystack = [
      p.projectName,
      p.projectDescription,
      p.valueType,
      p.operator,
      p.category,
      p.qcType,
      p.isEnabled ? '启用' : '停用',
      ...p.valueOptions.flatMap((o) => [o.itemValue, o.controlResult]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export interface QcProjectSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  valueTypeParts: CountedOption[];
  operatorCount: number;
  /** 筛选后项目固定值总数 */
  valueOptionCount: number;
  /** 筛选后固定值按对照结果构成（按配置顺序，只列实际出现的） */
  controlResultParts: { result: QcControlResult; count: number }[];
  /** 固定值项目中未设默认值的个数（保存校验会拦截，存量数据在此单列提醒） */
  missingDefaultCount: number;
}

/** 一次遍历推导筛选后汇总：启停构成、值类型构成、维护人数与固定值对照结果构成。 */
export function summarizeFilteredQcProjects(
  filtered: readonly QcProjectItem[],
): QcProjectSummary {
  const valueTypeCounts = new Map<string, number>();
  const controlResultCounts = new Map<QcControlResult, number>();
  const operators = new Set<string>();
  let enabledCount = 0;
  let valueOptionCount = 0;
  let missingDefaultCount = 0;
  filtered.forEach((p) => {
    if (p.isEnabled) enabledCount += 1;
    valueTypeCounts.set(p.valueType, (valueTypeCounts.get(p.valueType) ?? 0) + 1);
    operators.add(p.operator);
    valueOptionCount += p.valueOptions.length;
    p.valueOptions.forEach((o) => {
      controlResultCounts.set(o.controlResult, (controlResultCounts.get(o.controlResult) ?? 0) + 1);
    });
    if (p.valueType === '固定值' && !p.valueOptions.some((o) => o.isDefault)) {
      missingDefaultCount += 1;
    }
  });
  return {
    total: filtered.length,
    enabledCount,
    disabledCount: filtered.length - enabledCount,
    valueTypeParts: QC_VALUE_TYPE_ORDER.filter((t) => valueTypeCounts.has(t)).map((t) => ({
      name: t,
      count: valueTypeCounts.get(t) ?? 0,
    })),
    operatorCount: operators.size,
    valueOptionCount,
    controlResultParts: QC_CONTROL_RESULTS.filter((r) => controlResultCounts.has(r)).map((r) => ({
      result: r,
      count: controlResultCounts.get(r) ?? 0,
    })),
    missingDefaultCount,
  };
}

/** 保存前清理固定值：去掉空白行并修剪项目值文本。 */
export function cleanValueOptions(options: readonly QcValueOption[]): QcValueOption[] {
  return options
    .map((o) => ({ ...o, itemValue: o.itemValue.trim() }))
    .filter((o) => o.itemValue.length > 0);
}

export interface QcProjectSaveInput {
  projects: readonly QcProjectItem[];
  editingProjectId: string | null;
  qcType: QcMainType;
  category: string;
  projectName: string;
  valueType: QcValueType;
  valueOptions: readonly QcValueOption[];
}

/**
 * 保存校验，返回第一条不通过的原因，全部通过返回 null：
 * 同质控类型同类别下项目名不重复；固定值项目至少一项、项目值不重复、恰有一项默认。
 */
export function validateQcProjectSave(input: QcProjectSaveInput): string | null {
  const name = input.projectName.trim();
  if (!name) return '请填写质控项目名称！';
  const duplicated = input.projects.some(
    (p) =>
      p.id !== input.editingProjectId &&
      p.qcType === input.qcType &&
      p.category === input.category &&
      p.projectName.trim() === name,
  );
  if (duplicated) return `【${input.category}】下已存在同名质控项目「${name}」，请改名后再保存！`;
  if (input.valueType === '固定值') {
    const cleaned = cleanValueOptions(input.valueOptions);
    if (cleaned.length === 0) return '固定值项目至少需要一项项目值，请在右下方添加后再保存！';
    const seen = new Set<string>();
    for (const option of cleaned) {
      if (seen.has(option.itemValue)) return `项目值「${option.itemValue}」重复，请合并后再保存！`;
      seen.add(option.itemValue);
    }
    const defaultCount = cleaned.filter((o) => o.isDefault).length;
    if (defaultCount === 0) return '固定值项目须指定一项默认值，请勾选后再保存！';
    if (defaultCount > 1) return '固定值项目只能有一项默认值，请只勾选一项后再保存！';
  }
  return null;
}
