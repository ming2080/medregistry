// 知识库汇总与筛选：分类条数、维护人数、第二筛选选项均由条目数据推导，
// 新增/编辑/删除后随之更新，不再写死。
import type {
  KBCategory,
  KBItem,
  KnowledgeBaseLists,
} from '../types/knowledgeBase';
import { countedSplitOptions, type CountedOption } from './countedOptions';

/** 按分类取条目列表。 */
export function kbListByCategory(lists: KnowledgeBaseLists, category: KBCategory): KBItem[] {
  switch (category) {
    case '采集知识库':
      return lists.collection;
    case '检验指标临床知识库':
      return lists.indicator;
    case '标本不合格拒收标准':
      return lists.rejection;
    case '危急值处置指南':
      return lists.crisis;
  }
}

export interface KnowledgeBaseSummary {
  /** 每类条数，供左侧分类徽章 */
  countByCategory: Record<KBCategory, number>;
  /** 四类合计 */
  total: number;
  /** 全部条目涉及的维护人数（去重） */
  authorCount: number;
}

export function summarizeKnowledgeBase(lists: KnowledgeBaseLists): KnowledgeBaseSummary {
  const all: KBItem[] = [...lists.collection, ...lists.indicator, ...lists.rejection, ...lists.crisis];
  return {
    countByCategory: {
      采集知识库: lists.collection.length,
      检验指标临床知识库: lists.indicator.length,
      标本不合格拒收标准: lists.rejection.length,
      危急值处置指南: lists.crisis.length,
    },
    total: all.length,
    authorCount: new Set(all.map((item) => item.author).filter(Boolean)).size,
  };
}

/** 第二筛选字段的原始值：标本类型 / 单位 / 适用标本 / 通知角色。 */
export function kbSecondaryValue(item: KBItem): string {
  switch (item.category) {
    case '采集知识库':
    case '标本不合格拒收标准':
      return item.specimenType;
    case '检验指标临床知识库':
      return item.unit;
    case '危急值处置指南':
      return item.notifiedRole;
  }
}

/** 第二筛选下拉选项：由当前分类条目去重生成并带条数（多值字段拆开计）。 */
export function kbSecondaryOptions(items: readonly KBItem[]): CountedOption[] {
  return countedSplitOptions(items, kbSecondaryValue, /[/、]/);
}

/** 标题关键字（指标类含英文名）+ 第二筛选值，精确到拆分后的原子值包含匹配。 */
export function filterKnowledgeBase(
  items: readonly KBItem[],
  titleKeyword: string,
  secondaryValue: string,
): KBItem[] {
  const kw = titleKeyword.trim().toLowerCase();
  return items.filter((item) => {
    if (kw) {
      const english = item.category === '检验指标临床知识库' ? item.englishName : '';
      if (!item.title.toLowerCase().includes(kw) && !english.toLowerCase().includes(kw)) return false;
    }
    if (secondaryValue && !kbSecondaryValue(item).includes(secondaryValue)) return false;
    return true;
  });
}

/** 筛选后条数变少时把页码夹回有效范围，避免停在空白页。 */
export function clampKbPage(page: number, totalItems: number, pageSize: number): number {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  return Math.min(Math.max(1, page), totalPages);
}
