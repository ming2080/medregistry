import React from 'react';
import type { InspectionRecordSummary } from '../types/departmentInspection';

interface DepartmentInspectionSummaryStripProps {
  summary: InspectionRecordSummary;
}

// 筛选后汇总条：条数与构成全部由筛选后记录推导，随结论/检查者筛选联动
export const DepartmentInspectionSummaryStrip: React.FC<
  DepartmentInspectionSummaryStripProps
> = ({ summary }) => (
  <div className="px-3.5 py-1.5 border-b border-slate-100 bg-sky-50/60 text-[11px] text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-0.5 shrink-0 font-mono">
    <span>
      筛选后 <span className="font-bold text-sky-700">{summary.filtered}</span>/{summary.total} 条
    </span>
    <span>合格/正常 {summary.passCount}</span>
    <span>轻微偏差 {summary.deviationCount}</span>
    <span className={summary.rectifyCount > 0 ? 'text-rose-600 font-semibold' : ''}>
      需整改 {summary.rectifyCount}
    </span>
    <span>检查者 {summary.checkerCount} 人</span>
    <span>
      检查项 {summary.itemCount}
      {summary.abnormalItemCount > 0 && (
        <span className="text-rose-600 font-semibold">（异常 {summary.abnormalItemCount}）</span>
      )}
    </span>
    {summary.latestCheckDate && <span>最近检查 {summary.latestCheckDate}</span>}
  </div>
);
