// 微生物标准菌株类型层：菌株、冻存盒、冻存架与冰箱结构，
// 供数据模块、筛选/汇总工具与页面组件共用，避免类型散落在数据文件里。

export type StrainRecordType = '存放记录' | '取用记录' | '销毁记录' | '传代复苏' | '质控验证';

export interface StrainRecordLog {
  id: string;
  type: StrainRecordType;
  operator: string;
  time: string;
  purposeOrReason: string;
  remarks?: string;
}

export type StrainCategory = '抗生素药敏质控' | '质谱鉴定质控' | '培养基验收质控' | '生物安全参考';

export type StrainStatus = '在库备用' | '质控使用中' | '已耗尽销毁';

export interface StandardStrainItem {
  id: string;
  wellCode: string; // e.g. "1-1", "1-2"
  atccNo: string; // e.g. "ATCC 25922", "ATCC 25923"
  strainBarcode: string; // e.g. "BC099001"
  chineseName: string; // e.g. "大肠埃希菌 (珀斯沙门氏比对株)"
  latinName: string; // e.g. "Escherichia coli"
  strainCategory: StrainCategory;
  sourceOrg: string; // e.g. "中国医学科学院病原生物研究所 (CMCC)" / "ATCC原装保藏"
  lotNo: string; // 批号 e.g. "LOT-20260815"
  expiryDate: string; // 有效期 e.g. "2028-10-30"
  storageMethod: string; // e.g. "冻干粉菌种 / 脱脂牛奶甘油 -80℃"
  passage: string; // 代数 e.g. "P1代 (工作菌株)"
  storagePerson: string; // 存放人员 (真实姓名)
  storageTime: string; // 存放时间 (近期时间)
  status: StrainStatus;
  storageRecords: StrainRecordLog[]; // 存放记录
  retrievalRecords: StrainRecordLog[]; // 取用记录
  destructionRecords: StrainRecordLog[]; // 销毁记录
}

export interface StandardCryoboxInfo {
  id: string;
  code: string; // e.g. "18CLT01ECO"
  name: string;
  rackName: string;
  freezerName: string;
  temperature: string;
  rows: number;
  cols: number;
  strains: StandardStrainItem[];
}

export interface StandardRackInfo {
  id: string;
  name: string;
  boxes: StandardCryoboxInfo[];
}

export interface StandardFreezerInfo {
  id: string;
  name: string;
  model: string;
  temperature: string;
  racks: StandardRackInfo[];
}
