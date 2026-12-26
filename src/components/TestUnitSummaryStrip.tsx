import React from 'react';
import type { TestUnitSummary } from '../utils/testUnitSummary';

// 检验单元汇总条：数字全部由当前筛选结果推导，与列表同源联动。
export const TestUnitSummaryStrip: React.FC<{ summary: TestUnitSummary }> = ({ summary }) => {
  const cells: Array<{ label: string; value: number; tone: string }> = [
    { label: '筛选后单元', value: summary.total, tone: 'text-sky-700' },
    { label: '在用', value: summary.active, tone: 'text-emerald-700' },
    { label: '停用', value: summary.disabled, tone: 'text-rose-600' },
    { label: '申请项目', value: summary.applyOrders, tone: 'text-slate-700' },
    { label: '细分指标', value: summary.linkedItems, tone: 'text-slate-700' },
    { label: '授权技师（去重）', value: summary.authorizedTechs, tone: 'text-slate-700' },
    { label: '未配申请项目', value: summary.withoutApplyOrders, tone: 'text-amber-700' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-slate-200 bg-sky-50/60 px-4 py-2 shrink-0">
      {cells.map((cell) => (
        <span key={cell.label} className="text-[11px] text-slate-500">
          {cell.label}
          <span className={`ml-1.5 font-semibold ${cell.tone}`}>{cell.value}</span>
        </span>
      ))}
    </div>
  );
};
