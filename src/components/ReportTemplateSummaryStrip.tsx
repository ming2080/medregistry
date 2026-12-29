import React from 'react';
import type { ReportTemplateSummary } from '../utils/reportTemplateSummary';

interface ReportTemplateSummaryStripProps {
  /** 筛选后列表的汇总（由 summarizeReportTemplates 一次遍历推导） */
  summary: ReportTemplateSummary;
  /** 全部检验单元数（未筛选口径，用于「筛选后 X / 全部 Y」对照） */
  totalCount: number;
}

/**
 * 报告模板汇总条：筛选后单元数、已/未配置构成、模板与限定条件总数、
 * 业务小组构成与最近维护时间，全部改由筛选后列表推导。
 */
export const ReportTemplateSummaryStrip: React.FC<ReportTemplateSummaryStripProps> = ({
  summary,
  totalCount,
}) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 text-xs">
    <span>
      筛选后 <strong className="text-sky-700 font-mono">{summary.total}</strong> / 全部{' '}
      <strong className="text-slate-900 font-mono">{totalCount}</strong> 个检验单元
    </span>
    <span>
      已配置 <strong className="text-emerald-700 font-mono">{summary.configured}</strong>
      {' · '}未配置 <strong className="text-amber-700 font-mono">{summary.unconfigured}</strong>
    </span>
    <span>
      模板 <strong className="text-slate-900 font-mono">{summary.templateCount}</strong> 套
      （默认 <strong className="text-slate-900 font-mono">{summary.defaultTemplateCount}</strong>）
      {' · '}限定条件{' '}
      <strong className="text-slate-900 font-mono">{summary.restrictionCount}</strong> 项
    </span>
    {summary.bySubGroup.length > 0 && (
      <span className="text-slate-500">
        {summary.bySubGroup.map(({ name, count }) => `${name} ${count}`).join(' · ')}
      </span>
    )}
    {summary.latestUpdatedAt && (
      <span className="text-slate-500">
        最近维护{' '}
        <strong className="text-slate-700 font-mono">{summary.latestUpdatedAt}</strong>
      </span>
    )}
  </div>
);
