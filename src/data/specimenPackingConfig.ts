// 标本打包页配置：状态顺序与样式、患者类别/样本类型样式、表单默认值与
// 打印选项抽离成独立模块，页面只负责渲染与交互。
import type { PackageStatus, PatientType, SampleType } from '../types/specimenPacking';

/** 状态展示顺序：页签与汇总只展示数据中实际出现的状态，并按此顺序排列。 */
export const PACK_STATUS_ORDER: PackageStatus[] = ['已打包', '已送检', '已签收'];

export const PACK_STATUS_TAB_CLASS: Record<PackageStatus, string> = {
  已打包: 'text-sky-700',
  已送检: 'text-emerald-700',
  已签收: 'text-slate-900',
};

export const PACK_STATUS_BADGE_CLASS: Record<PackageStatus, string> = {
  已打包: 'text-slate-700 bg-slate-100 border border-slate-200',
  已送检: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
  已签收: 'text-violet-700 bg-violet-50 border border-violet-200',
};

export const PACK_STATUS_DOT_CLASS: Record<PackageStatus, string> = {
  已打包: 'bg-slate-400',
  已送检: 'bg-emerald-500',
  已签收: 'bg-violet-500',
};

export const PATIENT_TYPE_CLASS: Record<PatientType, string> = {
  住院: 'bg-sky-50 text-sky-700 border border-sky-200',
  门诊: 'bg-slate-100 text-slate-700 border border-slate-200',
  急诊: 'bg-rose-50 text-rose-700 border border-rose-200 font-bold',
  体检: 'bg-teal-50 text-teal-700 border border-teal-200',
};

export const SAMPLE_TYPE_DOT_CLASS: Record<SampleType, string> = {
  全血: 'bg-purple-500',
  血清: 'bg-amber-500',
  血浆: 'bg-sky-500',
  尿液: 'bg-yellow-400',
  痰液: 'bg-lime-500',
  胸水: 'bg-cyan-500',
  便: 'bg-amber-700',
};

/** 新建打包表单默认值。 */
export const DEFAULT_NEW_PACK = {
  packer: '陈晓琳',
  destination: '检验科中心生化室',
  fromDept: '内科病区采血站',
  candidateIds: ['CAND-01', 'CAND-02'],
};

/** 打印设置选项与默认值。 */
export const PACK_PRINTER_OPTIONS = [
  'TSC TX200 (病区打包标签专用机)',
  'Zebra ZD888T (冷链转运箱签)',
  'Postek G2108 (便携蓝牙打标机)',
];
export const PACK_LABEL_SIZE_OPTIONS = [
  { value: '80mm × 50mm (箱签/包签大标)', label: '80mm × 50mm (箱签/包签大标 - 标配推荐)' },
  { value: '60mm × 40mm (中型转运盒)', label: '60mm × 40mm (中型转运盒)' },
  { value: '50mm × 30mm (试管同款微缩签)', label: '50mm × 30mm (试管同款微缩签)' },
];
