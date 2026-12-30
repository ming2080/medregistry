export interface InspectionItem {
  id: string;
  itemName: string;
  checkValue: string;
  standard: string;
  result: '正常' | '合格' | '轻微偏差' | '异常';
  unit?: string;
  remarks?: string;
}

export type InspectionConclusion = '合格' | '正常' | '轻微偏差' | '需整改';

export interface DepartmentCheckRecord {
  id: string;
  deviceId: string;
  deviceCode: string;
  deviceName: string;
  taskDate: string; // 任务日期
  checkDate: string; // 检查日期
  checker: string; // 检查者 (真实人名)
  department: string; // 部门
  conclusion: InspectionConclusion;
  notes: string;
  items: InspectionItem[];
}

export interface DepartmentDevice {
  id: string;
  code: string;
  name: string;
  department: string;
  model: string;
  location: string;
  status: '正常运行' | '维护中' | '在控备用';
  totalChecks: number;
}

export type InspectionConclusionFilter = '全部结论' | InspectionConclusion;
export type InspectionCheckerFilter = string;

export interface InspectionFilterOptions {
  conclusions: { value: InspectionConclusion; count: number }[];
  checkers: { value: string; count: number }[];
}

export interface InspectionRecordSummary {
  total: number;
  filtered: number;
  passCount: number;
  deviationCount: number;
  rectifyCount: number;
  checkerCount: number;
  itemCount: number;
  abnormalItemCount: number;
  latestCheckDate: string;
}
