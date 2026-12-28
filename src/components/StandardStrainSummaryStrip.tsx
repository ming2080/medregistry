import React from 'react';
import { STRAIN_STATUS_DOT_CLASS } from '../data/standardStrainConfig';
import type { StandardStrainSummary } from '../utils/standardStrainSummary';

interface StandardStrainSummaryStripProps {
  /** 筛选后列表的汇总（由 summarizeStandardStrains 一次遍历推导） */
  summary: StandardStrainSummary;
  /** 当前盒菌株总数（未筛选口径，用于「筛选后 X / 本盒 Y 株」对照） */
  boxTotal: number;
}

/**
 * 标准菌株汇总条：筛选后总数、状态构成、质控分类构成与最近有效期，
 * 全部改由筛选后列表推导，筛选或存入/取用/销毁后随之联动。
 */
export const StandardStrainSummaryStrip: React.FC<StandardStrainSummaryStripProps> = ({
  summary,
  boxTotal,
}) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 text-xs">
    <span>
      筛选后{' '}
      <strong className="text-sky-700 font-mono">{summary.total}</strong> / 本盒{' '}
      <strong className="text-slate-900 font-mono">{boxTotal}</strong> 株
    </span>
    {summary.byStatus.map(({ status, count }) => (
      <span key={status} className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${STRAIN_STATUS_DOT_CLASS[status]}`} />
        {status} <strong className="text-slate-900 font-mono">{count}</strong>
      </span>
    ))}
    {summary.byCategory.length > 0 && (
      <span className="text-slate-500">
        {summary.byCategory.map(({ category, count }) => `${category} ${count}`).join(' · ')}
      </span>
    )}
    {summary.nearestExpiry && (
      <span className="text-slate-500">
        最近有效期 <strong className="text-slate-700 font-mono">{summary.nearestExpiry}</strong>
      </span>
    )}
  </div>
);
