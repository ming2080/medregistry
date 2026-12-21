// 质控规则设置页筛选下拉选项：由当前规则数据去重生成并带条数，
// 规则增删、启停或改判定级别后条数随之更新，不再写死选项。

import { QcRuleDefinition } from '../types/qualityControl';
import { countedOptions, CountedOption } from './countedOptions';

export interface QcRuleFilterOptions {
  /** 规则类型选项（按首次出现顺序） */
  types: CountedOption[];
  /** 判定级别选项 */
  severities: CountedOption[];
  /** 状态选项 */
  statuses: CountedOption[];
  /** 各单位规则条数，供顶部单位下拉标注 */
  unitCounts: Map<string, number>;
}

export function qcRuleFilterOptions(rules: readonly QcRuleDefinition[]): QcRuleFilterOptions {
  const unitCounts = new Map<string, number>();
  rules.forEach((r) => {
    unitCounts.set(r.hospitalUnit, (unitCounts.get(r.hospitalUnit) ?? 0) + 1);
  });
  return {
    types: countedOptions(rules, (r) => r.ruleType),
    severities: countedOptions(rules, (r) => r.severity),
    statuses: countedOptions(rules, (r) => r.status),
    unitCounts,
  };
}
