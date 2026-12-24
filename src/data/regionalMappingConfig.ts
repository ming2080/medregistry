// 区域检验对照页的展示配置：分类、状态文案与智能匹配阈值集中在此，
// 页面只读配置渲染，改文案或阈值不用动页面逻辑。

import {
  RegionalMappingStatus,
  RegionalMappingType,
} from '../types/regionalMapping';

/** 左侧对照分类（顺序即展示顺序） */
export const REGIONAL_MAPPING_CATEGORIES: ReadonlyArray<{
  type: RegionalMappingType;
  label: string;
  listTitle: string;
}> = [
  { type: 'apply_item', label: '申请项目', listTitle: '项目列表' },
  { type: 'specimen_type', label: '标本类型', listTitle: '标本类型列表' },
];

/** 对照状态展示名 */
export const REGIONAL_MAPPING_STATUS_LABELS: Record<RegionalMappingStatus, string> = {
  matched: '已对照',
  unmatched: '未对照',
  review_required: '待审核',
};

/** 状态筛选选项的展示顺序（只展示当前数据里实际出现的状态） */
export const REGIONAL_MAPPING_STATUS_ORDER: readonly RegionalMappingStatus[] = [
  'matched',
  'unmatched',
  'review_required',
];

/**
 * 智能匹配的名称相似阈值：送检名称与中心标准名称的最长公共子串
 * 至少达到该长度才自动建立对照，避免把毫不相干的项目硬配到一起。
 */
export const REGIONAL_AUTO_MATCH_MIN_OVERLAP = 4;
