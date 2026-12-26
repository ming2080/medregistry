// 检验单元筛选与汇总：选项带条数、搜索扩围、汇总一次遍历推导，
// 保证筛选下拉、汇总条与列表始终同源。
import type { TestUnitItem } from '../types/testUnit';
import { countedOptions, type CountedOption } from './countedOptions';

export interface TestUnitFilters {
  group: string;
  operator: string;
  keyword: string;
  disabledOnly: boolean;
}

export interface TestUnitSummary {
  total: number;
  active: number;
  disabled: number;
  applyOrders: number;
  linkedItems: number;
  authorizedTechs: number;
  withoutApplyOrders: number;
}

export function testUnitGroupOptions(units: readonly TestUnitItem[]): CountedOption[] {
  return countedOptions(units, (u) => u.group);
}

export function testUnitOperatorOptions(units: readonly TestUnitItem[]): CountedOption[] {
  return countedOptions(units, (u) => u.operator);
}

function matchesKeyword(unit: TestUnitItem, keyword: string): boolean {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return true;
  const fields = [
    unit.code,
    unit.name,
    unit.group,
    unit.status,
    unit.instrumentName,
    unit.operator,
    unit.notes ?? '',
    ...unit.applyOrders.flatMap((o) => [
      o.applyCode,
      o.applyName,
      ...o.items.flatMap((i) => [i.itemCode, i.itemName, i.englishName, i.testMethod]),
    ]),
    ...unit.authorizedTechs.flatMap((t) => [t.staffId, t.name, t.title, t.shift]),
  ];
  return fields.some((f) => f.toLowerCase().includes(kw));
}

export function filterTestUnits(
  units: readonly TestUnitItem[],
  filters: TestUnitFilters,
): TestUnitItem[] {
  return units.filter((unit) => {
    if (filters.group !== 'all' && unit.group !== filters.group) return false;
    if (filters.operator !== 'all' && unit.operator !== filters.operator) return false;
    if (filters.disabledOnly && unit.status !== '停用') return false;
    return matchesKeyword(unit, filters.keyword);
  });
}

export function summarizeTestUnits(units: readonly TestUnitItem[]): TestUnitSummary {
  const summary: TestUnitSummary = {
    total: units.length,
    active: 0,
    disabled: 0,
    applyOrders: 0,
    linkedItems: 0,
    authorizedTechs: 0,
    withoutApplyOrders: 0,
  };
  const techIds = new Set<string>();
  units.forEach((unit) => {
    if (unit.status === '在用') summary.active += 1;
    else summary.disabled += 1;
    summary.applyOrders += unit.applyOrders.length;
    summary.linkedItems += unit.applyOrders.reduce((n, o) => n + o.items.length, 0);
    if (unit.applyOrders.length === 0) summary.withoutApplyOrders += 1;
    unit.authorizedTechs.forEach((t) => {
      if (t.isAuthorized) techIds.add(t.staffId || t.id);
    });
  });
  summary.authorizedTechs = techIds.size;
  return summary;
}
