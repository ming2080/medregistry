export type CrisisStatus = '待处理' | '已通知' | '已反馈' | '已忽略';

export type CrisisMessageType = '危急值' | '多重耐药' | '传染病' | '极限异常';

export type CrisisPatientSource = '住院' | '门诊' | '急诊';

export interface CrisisFlowRecord {
  id: string;
  step: '危急值产生' | '消息通知' | '消息反馈' | '临床处置闭环';
  operator: string;
  time: string;
  content: string;
  receiver?: string;
  receiverDept?: string;
}

export interface CrisisPatientDetail {
  name: string;
  gender: '男' | '女';
  age: string;
  ethnicity: string;
  birthday: string;
  phone: string;
  source: CrisisPatientSource;
  ward: string;
  bedNo: string;
  dept: string;
  medicalRecordNo: string;
  doctor: string;
  doctorPhone: string;
  nursePhone: string;
  clinicalDiagnosis: string;
  additionalInfo: string;
}

export interface CrisisManagementItem {
  id: string;
  status: CrisisStatus;
  messageType: CrisisMessageType;
  testResult: string;
  testItem: string;
  sampleType: string;
  createdAt: string;
  barcode: string;
  department: string;
  patient: CrisisPatientDetail;
  flowRecords: CrisisFlowRecord[];
  feedback: {
    operator: string;
    dept: string;
    content: string;
    time?: string;
  };
}
