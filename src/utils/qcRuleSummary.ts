// 质控规则汇总：一次遍历算出总数、在用、阻断与警告条数，
// 规则列表头徽章（全部规则）与表尾合计（筛选后规则）共用同一口径。

import { QcRuleDefinition } from '../types/qualityControl';

export interface QcRuleSummary {
  total: number;
  /** 在用规则条数 */
  active: number;
  /** 在用且判定级别为阻断失控的条数 */
  blocking: number;
  /** 在用且判定级别为警告的条数 */
  warning: number;
}

export function summarizeQcRules(rules: readonly QcRuleDefinition[]): QcRuleSummary {
  const summary: QcRuleSummary = { total: rules.length, active: 0, blocking: 0, warning: 0 };
  rules.forEach((r) => {
    if (r.status !== '在用') return;
    summary.active += 1;
    if (r.severity === '阻断失控') summary.blocking += 1;
    else if (r.severity === '警告') summary.warning += 1;
  });
  return summary;
}
