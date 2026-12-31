// 微生物质控项目管理类型：质控类型、项目与固定值选项。

export type QcMainType = '试剂仪器质控' | '鉴定药敏质控';

export type QcValueType = '固定值' | '数值型' | '文本描述';

export type QcControlResult = '在控' | '失控' | '警告';

export interface QcValueOption {
  id: string;
  itemValue: string; // 如「无细菌生长」「有细菌生长」「生长不良」
  controlResult: QcControlResult;
  isDefault: boolean;
}

export interface QcProjectItem {
  id: string;
  qcType: QcMainType;
  category: string; // 如「培养基」「染色剂」「诊断试剂」「API试剂」「高压灭菌锅」
  projectName: string; // 如「制备日期」「失效日期」「颜色」「透明度」「PH」「菌落情况」
  valueType: QcValueType;
  projectDescription: string;
  isEnabled: boolean;
  operator: string;
  operateTime: string;
  valueOptions: QcValueOption[];
}

export interface QcCategoryConfig {
  qcType: QcMainType;
  categories: string[];
}

/** 项目列表状态筛选：全部 / 仅启用 / 仅停用。 */
export type QcProjectStatusFilter = '全部' | '启用' | '停用';
