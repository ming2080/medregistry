// WHONET 细菌耐药监测类型：从数据模块抽离，供数据、配置、筛选/汇总工具与页面共用。

/** 药敏解释：敏感 / 中介 / 耐药 / 剂量依赖敏感 */
export type WhonetAstInterp = 'S' | 'I' | 'R' | 'SDD';

/** 患者来源 */
export type WhonetPatientSource = '住院' | '门诊' | '急诊' | 'ICU';

/** 多重耐药分类 */
export type WhonetMdroType =
  | 'CR-KP'
  | 'MRSA'
  | 'XDR-AB'
  | 'VRE'
  | 'CRE'
  | 'CR-PA'
  | '普通菌株';

/** 初筛试验结果 */
export type WhonetScreenResult = '阳性(+)' | '阴性(-)' | '未做';

/** 单个抗生素药敏结果 */
export interface WhonetAntibioticResult {
  drugCode: string; // WHONET 抗生素缩写 (如 AMP, MEM, CIP, VAN, LZD)
  drugName: string; // 中文名称 (如 氨苄西林, 美罗培南, 环丙沙星, 万古霉素, 利奈唑胺)
  micOrDisk: string; // 实测值 (如 <=0.25 ug/mL 或 26 mm)
  interp: WhonetAstInterp;
}

/** WHONET 监测菌株一条记录 */
export interface WhonetRecordItem {
  id: string;
  patientSource: WhonetPatientSource;
  barcode: string; // 条码号
  patientId: string; // 患者标识 / 病历号
  patientName: string; // 姓名
  gender: '男' | '女';
  age: string; // 年龄
  specimen: string; // 标本
  department: string; // 科室
  diagnosis: string; // 诊断
  reportTime: string; // 报告时间
  sampleTime: string; // 采样时间
  cultureDescription: string; // 培养描述
  esbl: WhonetScreenResult; // 超广谱β内酰胺酶
  oxacillinScreen: WhonetScreenResult; // 苯唑西林筛选试验 (MRSA初筛)
  mdro: WhonetMdroType; // 多重耐药分类
  vancomycinResistant: '敏感' | '耐药' | '未做'; // 耐万古霉素
  organismName: string; // 微生物中文名称与拉丁学名
  whonetCode: string; // WHONET标准3-字母代码 (如 eco, kpn, sau, pae, aba, efa)
  tester: string; // 检验人
  reviewer: string; // 审核人
  astList: WhonetAntibioticResult[]; // 药敏明细谱
}
