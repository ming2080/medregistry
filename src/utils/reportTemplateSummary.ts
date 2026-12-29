import {
  REPORT_TEMPLATE_ALL_SUB_GROUPS,
  REPORT_TEMPLATE_SUB_GROUP_ORDER,
} from '../data/reportTemplateConfig';
import type { TestUnitTemplateConfig } from '../types/reportTemplate';
import { countedOptions, type CountedOption } from './countedOptions';

/**
 * 报告模板管理页筛选与汇总工具：
 * 配置状态一律以「是否已关联模板」推导，避免 isConfigured 标记
 * 与 templates 实际内容不一致时筛选、徽章与汇总各说各话。
 */
export function isReportTemplateConfigured(item: TestUnitTemplateConfig): boolean {
  return item.templates.length > 0;
}

export interface ReportTemplateFilter {
  subGroup: string;
  creator: string;
  keyword: string;
  onlyUnconfigured: boolean;
}

/** 业务小组选项：由数据去重生成并带条数，按配置顺序排列、只展示实际出现的小组。 */
export function reportTemplateSubGroupOptions(
  configs: readonly TestUnitTemplateConfig[],
): CountedOption[] {
  const counted = countedOptions(configs, (item) => item.subGroup);
  const order = new Map<string, number>(
    REPORT_TEMPLATE_SUB_GROUP_ORDER.map((name, index) => [name, index]),
  );
  return [...counted].sort(
    (a, b) =>
      (order.get(a.name) ?? REPORT_TEMPLATE_SUB_GROUP_ORDER.length) -
      (order.get(b.name) ?? REPORT_TEMPLATE_SUB_GROUP_ORDER.length),
  );
}

/** 维护人选项：由数据去重生成并带条数，按首次出现顺序排列。 */
export function reportTemplateCreatorOptions(
  configs: readonly TestUnitTemplateConfig[],
): CountedOption[] {
  return countedOptions(configs, (item) => item.creator);
}

/**
 * 按业务小组、维护人、关键字与「仅未配置」过滤。
 * 关键字覆盖单元名称/编码/业务小组/维护人，以及模板文件、名称、
 * 说明、设计人、纸张和限定条件的申请项目、标本与科室。
 */
export function filterReportTemplateConfigs(
  configs: readonly TestUnitTemplateConfig[],
  filter: ReportTemplateFilter,
): TestUnitTemplateConfig[] {
  const kw = filter.keyword.trim().toLowerCase();
  return configs.filter((item) => {
    if (
      filter.subGroup !== REPORT_TEMPLATE_ALL_SUB_GROUPS &&
      filter.subGroup !== '' &&
      item.subGroup !== filter.subGroup
    ) {
      return false;
    }
    if (filter.creator && item.creator !== filter.creator) {
      return false;
    }
    if (filter.onlyUnconfigured && isReportTemplateConfigured(item)) {
      return false;
    }
    if (!kw) return true;
    const haystacks = [
      item.unitName,
      item.unitCode,
      item.subGroup,
      item.creator,
      ...item.templates.flatMap((t) => [
        t.templateFile,
        t.templateName,
        t.templateDesc,
        t.paperSize,
        t.designer,
      ]),
      ...item.restrictions.flatMap((r) => [
        r.applyCode,
        r.applyName,
        r.specimenType,
        r.deptName,
      ]),
    ];
    return haystacks.some((text) => text.toLowerCase().includes(kw));
  });
}

export interface ReportTemplateSummary {
  total: number;
  configured: number;
  unconfigured: number;
  templateCount: number;
  defaultTemplateCount: number;
  restrictionCount: number;
  /** 业务小组构成（按配置顺序，只含实际出现的小组） */
  bySubGroup: CountedOption[];
  /** 最近一次维护时间（筛选后列表 updatedAt 最大值，无数据时为 null） */
  latestUpdatedAt: string | null;
}

/** 由筛选后列表一次遍历推导汇总，筛选或增删单元后随之联动。 */
export function summarizeReportTemplates(
  configs: readonly TestUnitTemplateConfig[],
): ReportTemplateSummary {
  let configured = 0;
  let templateCount = 0;
  let defaultTemplateCount = 0;
  let restrictionCount = 0;
  let latestUpdatedAt: string | null = null;
  configs.forEach((item) => {
    if (isReportTemplateConfigured(item)) configured += 1;
    templateCount += item.templates.length;
    defaultTemplateCount += item.templates.filter((t) => t.isDefault).length;
    restrictionCount += item.restrictions.length;
    if (!latestUpdatedAt || item.updatedAt > latestUpdatedAt) {
      latestUpdatedAt = item.updatedAt;
    }
  });
  return {
    total: configs.length,
    configured,
    unconfigured: configs.length - configured,
    templateCount,
    defaultTemplateCount,
    restrictionCount,
    bySubGroup: reportTemplateSubGroupOptions(configs),
    latestUpdatedAt,
  };
}
