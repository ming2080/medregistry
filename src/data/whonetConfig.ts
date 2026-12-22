// WHONET 页配置：分页、默认统计区间、筛选项展示名、导出格式与药敏解释文案集中维护，
// 页面只读配置渲染，避免文案散落在筛选、弹窗与导出提示里各写一份。
import { WhonetAstInterp } from '../types/microbiologyWhonet';

/** 表格每页条数 */
export const WHONET_PAGE_SIZE = 10;

/** 默认统计区间（按报告日期过滤，重置时恢复） */
export const WHONET_DEFAULT_START_DATE = '2026-10-01';
export const WHONET_DEFAULT_END_DATE = '2026-10-30';

/** 筛选「全部」的哨兵值 */
export const WHONET_ALL_FILTER = '全部';

/** 患者来源展示名（值本身仍为数据里的来源） */
export const WHONET_SOURCE_LABELS: Record<string, string> = {
  ICU: '重症监护 (ICU)',
};

/** 多重耐药表型展示名；数据里新出现的表型（如 CRE）也须有中文说明 */
export const WHONET_MDRO_LABELS: Record<string, string> = {
  'CR-KP': 'CR-KP (耐碳青霉烯克雷伯菌)',
  MRSA: 'MRSA (耐甲氧西林金葡菌)',
  'XDR-AB': 'XDR-AB (泛耐药不动杆菌)',
  VRE: 'VRE (耐万古霉素肠球菌)',
  'CR-PA': 'CR-PA (耐碳青霉烯铜绿假单胞菌)',
  CRE: 'CRE (耐碳青霉烯肠杆菌目细菌)',
  普通菌株: '非多重耐药菌',
};

/** 药敏解释展示名 */
export const WHONET_AST_INTERP_LABELS: Record<WhonetAstInterp, string> = {
  R: '耐药 (R)',
  I: '中介 (I)',
  SDD: '剂量依赖敏感 (SDD)',
  S: '敏感 (S)',
};

export interface WhonetExportFormat {
  value: string;
  title: string;
  description: string;
  /** 导出提示里用的格式名 */
  noticeLabel: string;
}

/** 导出格式选项：弹窗单选与导出提示共用同一份配置 */
export const WHONET_EXPORT_FORMATS: WhonetExportFormat[] = [
  {
    value: 'whonet_sqlite',
    title: 'WHONET 5.6 数据库格式 (.sqlite / BacLink)',
    description: '完全兼容世界卫生组织 WHONET 分析软件标准菌株库。',
    noticeLabel: 'WHONET 5.6 数据库格式 (.sqlite)',
  },
  {
    value: 'carss_excel',
    title: '国家细菌耐药监测网 (CARSS) 标准模板 (.xlsx)',
    description: '国家卫健委细菌耐药网直报标准，包含标本编号与耐药表型字段。',
    noticeLabel: '国家细菌耐药监测网 (CARSS) 标准上报 Excel',
  },
  {
    value: 'chinet_dbf',
    title: 'CHINET 耐药监测网规范格式 (.csv)',
    description: '全国真菌与细菌耐药监测网络数据接口规范。',
    noticeLabel: '全国真菌/细菌耐药监测网 (CHINET) 规范格式 (.csv)',
  },
];
