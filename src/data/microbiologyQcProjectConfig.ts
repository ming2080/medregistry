// 微生物质控项目管理页配置：机构、质控类型与对象类别、值类型与对照结果选项、
// 页头文案与新建项目默认固定值，页面只读配置渲染，不再写死在组件里。

import type {
  QcControlResult,
  QcMainType,
  QcProjectStatusFilter,
  QcValueOption,
  QcValueType,
} from '../types/microbiologyQcProject';

export const QC_PROJECT_PAGE_CONFIG = {
  title: '微生物质控项目管理',
  standardBadge: 'ISO 15189 准则',
  controlledDate: '2026-10-30',
  director: '郭彩霞主任医师',
  criterion: 'CNAS CL02',
  defaultOperator: '李晓红主管检验师',
  saveOperateTime: '2026-10-30 11:35:00',
  defaultQcType: '试剂仪器质控' as QcMainType,
  defaultCategory: '培养基',
  defaultSelectedProjectId: 'qcp-10', // 菌落情况
  defaultValueType: '固定值' as QcValueType,
} as const;

export interface HospitalUnitOption {
  value: string;
  label: string;
}

export const HOSPITAL_UNIT_OPTIONS: HospitalUnitOption[] = [
  { value: '中心医院', label: '中心医院 (微生物核心实验室)' },
  { value: '东城第一分院', label: '东城第一分院 (综合质控组)' },
  { value: '滨海妇女儿童院区', label: '滨海妇女儿童院区 (妇儿质控中心)' },
];

export const QC_MAIN_TYPES: QcMainType[] = ['试剂仪器质控', '鉴定药敏质控'];

// 质控类型与对象类别对应关系
export const QC_CATEGORY_MAPPINGS: Record<QcMainType, string[]> = {
  试剂仪器质控: ['培养基', '染色剂', '诊断试剂', 'API试剂', '高压灭菌锅'],
  鉴定药敏质控: ['MALDI-TOF质谱仪', 'VITEK 2测试卡', 'KB药敏纸片', '微量肉汤稀释板', 'E-test药敏条'],
};

export interface QcValueTypeOption {
  value: QcValueType;
  label: string;
}

export const QC_VALUE_TYPE_OPTIONS: QcValueTypeOption[] = [
  { value: '固定值', label: '固定值 (选项列表判定)' },
  { value: '数值型', label: '数值型 (范围区间判断)' },
  { value: '文本描述', label: '文本描述 (手工自由录入)' },
];

/** 值类型展示顺序：筛选下拉只展示当前类别数据中实际出现的值，并按此顺序排列。 */
export const QC_VALUE_TYPE_ORDER: QcValueType[] = QC_VALUE_TYPE_OPTIONS.map((o) => o.value);

export const QC_CONTROL_RESULTS: QcControlResult[] = ['在控', '失控', '警告'];

export const QC_PROJECT_STATUS_FILTERS: QcProjectStatusFilter[] = ['全部', '启用', '停用'];

/** 新建项目时预置的固定值：一项在控默认、一项失控，保存前可改。 */
export function createDefaultValueOptions(seed: number): QcValueOption[] {
  return [
    { id: `vo-${seed}-1`, itemValue: '正常在控', controlResult: '在控', isDefault: true },
    { id: `vo-${seed}-2`, itemValue: '异常失控', controlResult: '失控', isDefault: false },
  ];
}
