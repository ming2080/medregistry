// 质控规则类型层：Westgard 多规则判定相关的类型定义集中于此，
// 数据文件与规则设置页共用，避免类型散落在数据文件里。

/** 质控规则类型：超差 / 极差 / 趋势 / 同侧偏离 / 多中选 */
export type QcRuleType = 'N-Xs' | 'R_Xs' | 'N_T' | 'N_X' | '(M of N)Xs';

/** 判定级别：警告继续审查，阻断失控严禁发报告 */
export type QcRuleSeverity = '警告' | '阻断失控';

/** 误差归类 */
export type QcRuleErrorType = '随机误差(RE)' | '系统误差(SE)' | '告警审查';

/** 一条质控规则定义 */
export interface QcRuleDefinition {
  id: string;
  code: string;
  name: string;
  ruleType: QcRuleType;
  paramN?: number;
  paramX?: number;
  paramM?: number;
  paramDisplay: string;
  severity: QcRuleSeverity;
  errorType: QcRuleErrorType;
  applicableLevels: string;
  description: string;
  hospitalUnit: string;
  operator: string;
  updateTime: string;
  status: '在用' | '停用';
}

/** 规则类型模板说明：编辑表单切换类型时自动填充默认值，说明卡片共用同一份 */
export interface QcRuleTypeExplanation {
  type: QcRuleType;
  label: string;
  description: string;
  defaultN?: number;
  defaultX?: number;
  defaultM?: number;
  defaultSeverity: QcRuleSeverity;
  defaultErrorType: QcRuleErrorType;
}
