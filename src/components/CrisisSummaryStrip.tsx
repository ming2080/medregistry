import React from 'react';
import type { CrisisSummary } from '../utils/crisisSummary';

interface CrisisSummaryStripProps {
  summary: CrisisSummary;
  selectedCount: number;
}

/** 危急值表头汇总条：条数全部由筛选后列表推导，筛选变化时实时联动 */
export const CrisisSummaryStrip: React.FC<CrisisSummaryStripProps> = ({
  summary,
  selectedCount,
}) => (
  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
    <div className="flex items-center gap-3">
      <span className="font-bold text-slate-900 text-xs">临生免系统 - 危急值全流程闭环管理</span>
      <span className="px-2 py-0.5 rounded-full text-[11px] bg-slate-200/80 text-slate-700 font-mono">
        共 {summary.total} 条记录
      </span>
      <span className="text-slate-300">·</span>
      <span className="text-xs text-rose-600 font-semibold flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
        待处理: {summary.byStatus['待处理']} 条
      </span>
      <span className="text-slate-300">·</span>
      <span className="text-xs text-sky-600">
        已通知: {summary.byStatus['已通知']} 条
      </span>
      <span className="text-slate-300">·</span>
      <span className="text-xs text-emerald-600">
        已闭环反馈: {summary.byStatus['已反馈']} 条
      </span>
      <span className="text-slate-300">·</span>
      <span className="text-xs text-slate-600">
        涉及科室: {summary.departmentCount} 个（住院 {summary.bySource['住院']} · 门诊{' '}
        {summary.bySource['门诊']} · 急诊 {summary.bySource['急诊']}）
      </span>
    </div>

    <div className="flex items-center gap-3 text-xs text-slate-500">
      <span>已勾选: <strong className="font-mono text-sky-700">{selectedCount}</strong> 条</span>
      <span className="text-slate-300">|</span>
      <span className="text-slate-500 text-[11px]">点击表格任意行或“详情/处置”按钮即可弹窗查看患者档案与流转闭环</span>
    </div>
  </div>
);
