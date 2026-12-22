import React from 'react';
import { WhonetSummary } from '../utils/whonetSummary';

/** WHONET 页顶部耐药监测徽章条：数字全部由筛选后菌株数据推导。 */
export const WhonetSummaryStrip: React.FC<{ summary: WhonetSummary }> = ({ summary }) => (
  <div className="flex items-center gap-2">
    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
      总菌株数: {summary.totalCount}
    </span>
    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
      多重耐药(MDRO): {summary.mdroCount} ({summary.mdroPercent.toFixed(1)}%)
    </span>
    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
      ESBL(+): {summary.esblCount}
    </span>
    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
      MRSA: {summary.mrsaCount}
    </span>
    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
      CRE/CRKP: {summary.creCrkpCount}
    </span>
  </div>
);
