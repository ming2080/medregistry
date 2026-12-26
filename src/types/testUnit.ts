// 检验单元相关类型：从数据文件抽离，供数据、配置、汇总工具与视图共用。

export type TestUnitGroup = '临检' | '生化' | '免疫' | '凝血' | '微生物';
export type TestUnitStatus = '在用' | '停用';

export interface AuthorizedTech {
  id: string;
  staffId: string;
  name: string;
  title: string;
  phone: string;
  shift: string;
  isAuthorized: boolean;
}

export interface UnitLinkedItem {
  itemCode: string;
  itemName: string;
  englishName: string;
  decimalPlaces: number;
  unit: string;
  testMethod: string;
}

export interface UnitApplyOrder {
  id: string;
  applyCode: string;
  applyName: string;
  items: UnitLinkedItem[];
}

export interface TestUnitItem {
  id: string;
  code: string;
  name: string;
  group: TestUnitGroup;
  status: TestUnitStatus;
  instrumentName: string;
  updateTime: string;
  operator: string;
  notes?: string;
  applyOrders: UnitApplyOrder[];
  authorizedTechs: AuthorizedTech[];
}
