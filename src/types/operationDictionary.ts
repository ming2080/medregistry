// 操作字典相关类型：从数据文件抽离，供数据、配置、汇总工具与视图共用。

export type OperationDictCategory =
  | '采集方式'
  | '采集部位'
  | '标本外观'
  | '不合格理由'
  | '试验方法'
  | '复检原因'
  | '检验备注'
  | '通知忽略';

export type OperationDictStatus = '启用' | '停用';

export interface OperationDictItem {
  id: string;
  category: OperationDictCategory;
  code: string;
  name: string;
  explanation: string;
  status: OperationDictStatus;
  updateTime: string;
  operator: string;
}
