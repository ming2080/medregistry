// 病区标本采集类型：从数据模块抽离，供数据、筛选/汇总工具与页面共用。

/** 试管盖色 */
export type WardTubeColor =
  | 'orange'
  | 'green'
  | 'purple'
  | 'blue'
  | 'red'
  | 'yellow'
  | 'black';

/** 采集工作流状态：条码待打印 / 待采样 / 待送检 / 已拒收 / 已完成 */
export type WardSampleStatus =
  | 'toPrint'
  | 'toCollect'
  | 'toDeliver'
  | 'rejected'
  | 'completed';

/** 病区标本一条记录 */
export interface WardSampleItem {
  id: string;
  barcode: string;
  tubeColor: WardTubeColor;
  tubeLabel: string;
  tubeSpec: string;
  collectionMethod: string;
  specimen: string;
  testItem: string;
  patientName: string;
  gender: '男' | '女';
  age: string;
  bedNo: string;
  ward: string;
  department: string;
  doctor: string;
  applyTime: string;
  executionDept: string;
  isPrinted: boolean;
  status: WardSampleStatus;
  rejectReason?: string;
  rejectTime?: string;
  rejectDoctor?: string;
  urgent?: boolean;
}
