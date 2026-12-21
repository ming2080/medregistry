// 质控规则设置页配置：规则类型模板、单位与表单下拉选项集中于此，
// 页面只读配置渲染，不再把选项写死在 JSX 里。

import {
  QcRuleErrorType,
  QcRuleSeverity,
  QcRuleTypeExplanation,
} from '../types/qualityControl';

/** 五类 Westgard 规则模板：说明、默认参数与默认判定级别/误差归类 */
export const QC_RULE_TYPE_EXPLANATIONS: QcRuleTypeExplanation[] = [
  {
    type: 'N-Xs',
    label: 'N-Xs (超差规则)',
    description: 'N个连续的质控测定结果同时超过(平均数)±(X倍标准差)时判定为违背此规则',
    defaultN: 1,
    defaultX: 2.0,
    defaultSeverity: '警告',
    defaultErrorType: '告警审查',
  },
  {
    type: 'R_Xs',
    label: 'R_Xs (极差规则)',
    description: '同批两个质控测定结果之差超过(X倍标准差)时判定为违背此规则',
    defaultX: 4.0,
    defaultSeverity: '阻断失控',
    defaultErrorType: '随机误差(RE)',
  },
  {
    type: 'N_T',
    label: 'N_T (趋势规则)',
    description: 'N个连续的质控结果呈向上或向下的趋势时判定为违背此规则',
    defaultN: 7,
    defaultSeverity: '警告',
    defaultErrorType: '系统误差(SE)',
  },
  {
    type: 'N_X',
    label: 'N_X (同侧偏离规则)',
    description: 'N个连续的质控测定结果连续落在均值同一侧时判定为违背此规则',
    defaultN: 10,
    defaultSeverity: '阻断失控',
    defaultErrorType: '系统误差(SE)',
  },
  {
    type: '(M of N)Xs',
    label: '(M of N)Xs (多中选规则)',
    description: 'N个连续的质控测定结果中，有M个质控测定结果超过(平均数)±(X倍标准差)控制限时判定为违背此规则',
    defaultN: 3,
    defaultM: 2,
    defaultX: 2.0,
    defaultSeverity: '阻断失控',
    defaultErrorType: '系统误差(SE)',
  },
];

/** 顶部单位名称下拉：value 与规则的 hospitalUnit 对应，label 为展示文案 */
export const QC_HOSPITAL_UNITS: { value: string; label: string }[] = [
  { value: '中心医院', label: '中心医院 (总院检验医学中心)' },
  { value: '东院区急诊化验室', label: '东院区急诊化验室' },
  { value: '滨江分院检验中心', label: '滨江分院检验中心' },
];

/** 编辑表单判定级别下拉 */
export const QC_SEVERITY_OPTIONS: { value: QcRuleSeverity; label: string }[] = [
  { value: '警告', label: '警告 (继续质控审查)' },
  { value: '阻断失控', label: '阻断失控 (严禁发报告)' },
];

/** 编辑表单误差归类下拉 */
export const QC_ERROR_TYPE_OPTIONS: { value: QcRuleErrorType; label: string }[] = [
  { value: '告警审查', label: '告警审查' },
  { value: '随机误差(RE)', label: '随机误差 (RE)' },
  { value: '系统误差(SE)', label: '系统误差 (SE)' },
];

/** 编辑表单适用水平下拉 */
export const QC_APPLICABLE_LEVEL_OPTIONS: { value: string; label: string }[] = [
  { value: '多水平通用', label: '多水平通用' },
  { value: '双水平(高/低)', label: '双水平 (高/低)' },
  { value: '三水平', label: '三水平' },
];
