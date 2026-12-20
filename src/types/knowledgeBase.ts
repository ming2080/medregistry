// 知识库条目类型：四类知识库共用，数据文件与页面组件共同引用。

export type KBCategory = '采集知识库' | '检验指标临床知识库' | '标本不合格拒收标准' | '危急值处置指南';

export interface CollectionKBItem {
  id: string;
  category: '采集知识库';
  title: string; // 采集方式
  specimenType: string; // 标本类型
  tubeType: string; // 试管/容器
  storageCondition: string; // 保存条件
  steps: string[]; // 采集步骤
  precautions: string[]; // 注意事项
  author: string;
  updatedAt: string;
}

export interface IndicatorKBItem {
  id: string;
  category: '检验指标临床知识库';
  title: string; // 项目/指标名称
  englishName: string; // 英文名
  refRange: string; // 参考区间
  unit: string; // 单位
  clinicalSignificance: string[]; // 临床诊断意义
  interferingFactors: string[]; // 影响/干扰因素
  author: string;
  updatedAt: string;
}

export interface RejectionKBItem {
  id: string;
  category: '标本不合格拒收标准';
  title: string; // 不合格类型
  specimenType: string; // 适用标本
  rejectionReason: string; // 拒收原因分析
  handlingProcedure: string[]; // 处理流程与沟通要求
  preventionAdvice: string; // 预防改善建议
  author: string;
  updatedAt: string;
}

export interface CrisisGuidelineKBItem {
  id: string;
  category: '危急值处置指南';
  title: string; // 指标/危急值名称
  crisisThreshold: string; // 危急值界限
  clinicalRisk: string; // 临床风险与危害
  actionProtocol: string[]; // 紧急处置标准流程(SOP)
  notifiedRole: string; // 通知角色与闭环要求
  author: string;
  updatedAt: string;
}

export type KBItem = CollectionKBItem | IndicatorKBItem | RejectionKBItem | CrisisGuidelineKBItem;

/** 四类知识库的全部条目集合，汇总与筛选的输入。 */
export interface KnowledgeBaseLists {
  collection: CollectionKBItem[];
  indicator: IndicatorKBItem[];
  rejection: RejectionKBItem[];
  crisis: CrisisGuidelineKBItem[];
}
