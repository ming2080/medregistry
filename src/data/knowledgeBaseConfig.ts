// 知识库管理页配置：分类顺序、单位选项、分页大小与新增条目表单模板。
import type { KBCategory } from '../types/knowledgeBase';

export const KB_CATEGORIES: KBCategory[] = [
  '采集知识库',
  '检验指标临床知识库',
  '标本不合格拒收标准',
  '危急值处置指南',
];

export const KB_HOSPITAL_UNITS = ['中心医院', '第一分院', '东院区'] as const;

export const KB_PAGE_SIZE = 10;

export const KB_DEFAULT_AUTHOR = '张珊';

/**
 * 第二个筛选条件的含义随分类变化：采集/拒收按标本类型，
 * 指标按单位，危急值按通知角色——此前统一叫「标本类型」且自由输入，
 * 在指标/危急值类下条目没有该字段，输入任何值都会把列表滤空。
 */
export const KB_SECONDARY_FILTER_LABEL: Record<KBCategory, string> = {
  采集知识库: '标本类型',
  检验指标临床知识库: '单位',
  标本不合格拒收标准: '适用标本',
  危急值处置指南: '通知角色',
};

export interface KBFormTemplate {
  title: string;
  subText: string;
  unitOrTube: string;
  stepsText: string;
  precautionsText: string;
}

/** 新增条目时按分类预填的表单模板。 */
export const KB_FORM_TEMPLATES: Record<KBCategory, KBFormTemplate> = {
  采集知识库: {
    title: '肘前静脉采集标准',
    subText: '全血/血清',
    unitOrTube: '黄头管(促凝剂 4ml)',
    stepsText: '1. 查对申请单与患者身份信息。\n2. 选择血管打止血带。\n3. 消毒穿刺部位，持针进针。',
    precautionsText: '1. 止血带结扎不超过1分钟。\n2. 采血后颠倒混匀。',
  },
  检验指标临床知识库: {
    title: '血清总胆红素 (TBIL)',
    subText: '3.4 - 20.5 μmol/L',
    unitOrTube: 'μmol/L',
    stepsText: '1. 肝细胞损伤及胆道梗阻指标。\n2. 溶血性黄疸、肝细胞性黄疸及梗阻性黄疸鉴别。',
    precautionsText: '1. 标本须避光保存，光照导致胆红素分解。\n2. 重度溶血干扰测定。',
  },
  标本不合格拒收标准: {
    title: '标本量严重欠量',
    subText: '全血/凝血',
    // 字段映射与编辑一致：unitOrTube=拒收原因分析
    unitOrTube: '采血量低于刻度线30%以上，抗凝剂过量严重干扰测定。',
    stepsText: '1. 采血量低于刻度线30%以上。\n2. 造成抗凝剂过量，严重干扰测定。',
    precautionsText: '1. 拒收退单，联系临床护士重新采血。',
  },
  // 字段映射与编辑一致：subText=危急界限、unitOrTube=临床风险、precautionsText=通知角色
  危急值处置指南: {
    title: '血清血糖 (GLU) 极限危急值',
    subText: '低血糖 < 2.2 mmol/L / 高血糖 > 22.2 mmol/L',
    unitOrTube: '低血糖极易发生低血糖昏迷；高血糖易发生酮症酸中毒。',
    stepsText: '1. 立即原管复查，核对标本与输液史。\n2. 5分钟内向临床科室电话直报，口述双核对。\n3. 临床30分钟内完成闭环处置。',
    precautionsText: '临床主管医师、值班护士',
  },
};
