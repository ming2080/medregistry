// 标本打包与转运交接页类型：包批次、包明细与筛选条件抽离成独立模块，
// 数据文件与页面共用，避免类型定义散落在数据文件里。

export type PackageStatus = '已打包' | '已送检' | '已签收';
export type PatientType = '住院' | '门诊' | '急诊' | '体检';
export type SampleType = '全血' | '血清' | '血浆' | '尿液' | '痰液' | '胸水' | '便';

export interface PackageDetailItem {
  id: string;
  patientName: string;
  patientType: PatientType;
  medicalRecordNo: string;
  barcode: string;
  sampleType: SampleType;
  testItem: string;
  applyDept: string;
  doctor: string;
  packageBarcode: string;
  tubeContainer?: string;
  specimenStatus?: '已打包' | '已送检';
}

export interface PackageBatchItem {
  id: string;
  status: PackageStatus;
  packageBarcode: string;
  packer: string;
  packTime: string;
  itemCount: number;
  fromDept: string;
  destinationDept: string;
  transferBoxNo?: string;
}

/** 包列表筛选条件：打包时间范围、状态、打包人、目的科室与关键字。 */
export interface PackingFilters {
  startDate: string;
  endDate: string;
  status: string;
  packer: string;
  destination: string;
  keyword: string;
}
