// 微生物标准菌株页配置：分页、质控分类、状态文案与存入表单默认值抽离成独立模块，
// 页面与汇总组件共用同一份口径，改配置只改这里。

import type { StrainCategory, StrainStatus } from '../types/standardStrain';

/** 数据表格每页条数（固定 10 条/页） */
export const STANDARD_STRAIN_PAGE_SIZE = 10;

/** 全部筛选的占位值（质控分类 / 状态下拉的「全部」项） */
export const STANDARD_STRAIN_ALL = '全部';

/** 存入菌株表单可选的质控分类（与类型层 StrainCategory 一一对应） */
export const STRAIN_CATEGORIES: StrainCategory[] = [
  '抗生素药敏质控',
  '质谱鉴定质控',
  '培养基验收质控',
  '生物安全参考',
];

/** 状态展示顺序：汇总条与状态筛选按此顺序排列，数据里没有的状态不展示 */
export const STRAIN_STATUS_ORDER: StrainStatus[] = ['在库备用', '质控使用中', '已耗尽销毁'];

/** 状态徽章样式（表格行内） */
export const STRAIN_STATUS_BADGE_CLASS: Record<StrainStatus, string> = {
  在库备用: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  质控使用中: 'bg-amber-50 text-amber-700 border border-amber-200',
  已耗尽销毁: 'bg-rose-50 text-rose-700 border border-rose-200',
};

/** 状态圆点样式（孔位网格） */
export const STRAIN_STATUS_DOT_CLASS: Record<StrainStatus, string> = {
  在库备用: 'bg-emerald-500',
  质控使用中: 'bg-amber-500',
  已耗尽销毁: 'bg-slate-400',
};

/** 存入菌株表单默认值 */
export const STANDARD_STRAIN_STORE_DEFAULTS = {
  targetWell: '3-1',
  atccNo: 'ATCC 35218',
  barcode: 'BC099028',
  chineseName: '大肠埃希菌 (β-内酰胺酶抑制剂质控)',
  latinName: 'Escherichia coli (TEM-1)',
  category: '抗生素药敏质控' as StrainCategory,
  sourceOrg: '中国医学科学院病原所 (CMCC)',
  lotNo: 'LOT-20261010',
  expiryDate: '2028-10-31',
  storageMethod: '脱脂牛奶甘油冷冻管 (-80℃)',
  passage: 'P1代 (质控工作株)',
};
