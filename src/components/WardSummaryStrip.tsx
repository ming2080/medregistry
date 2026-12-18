import React from 'react';
import { WardSampleStatus } from '../types/wardCollection';
import { WardSummary } from '../utils/wardSummary';

/** 顶部可点选的工作流页签（不含已完成） */
export type WardActiveTab = Exclude<WardSampleStatus, 'completed'>;

interface WardSummaryStripProps {
  /** 由标本数据推导的汇总管数 */
  counts: WardSummary;
  activeTab: WardActiveTab;
  onSelectTab: (tab: WardActiveTab) => void;
}

/**
 * 病区采集页顶部 4 项关键数据流微型指标：
 * 条码待打印 / 护士待采血 / 待装箱送检 / 检验科拒收，
 * 点击切换对应工作流页签，管数随标本状态流转自动更新。
 */
export const WardSummaryStrip: React.FC<WardSummaryStripProps> = ({
  counts,
  activeTab,
  onSelectTab,
}) => (
  <div className="flex items-center gap-2">
    <div
      onClick={() => onSelectTab('toPrint')}
      className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
        activeTab === 'toPrint'
          ? 'border-sky-500 bg-sky-50/80 shadow-2xs'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="text-[11px] text-slate-500">条码待打印</div>
      <div className="text-base font-bold font-mono text-sky-700">{counts.toPrint} <span className="text-[11px] font-normal text-slate-400">管</span></div>
    </div>

    <div
      onClick={() => onSelectTab('toCollect')}
      className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
        activeTab === 'toCollect'
          ? 'border-sky-500 bg-sky-50/80 shadow-2xs'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="text-[11px] text-slate-500">护士待采血</div>
      <div className="text-base font-bold font-mono text-slate-900">{counts.toCollect} <span className="text-[11px] font-normal text-slate-400">管</span></div>
    </div>

    <div
      onClick={() => onSelectTab('toDeliver')}
      className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
        activeTab === 'toDeliver'
          ? 'border-sky-500 bg-sky-50/80 shadow-2xs'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="text-[11px] text-slate-500">待装箱送检</div>
      <div className="text-base font-bold font-mono text-slate-900">{counts.toDeliver} <span className="text-[11px] font-normal text-slate-400">管</span></div>
    </div>

    <div
      onClick={() => onSelectTab('rejected')}
      className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
        activeTab === 'rejected'
          ? 'border-rose-500 bg-rose-50 shadow-2xs'
          : 'border-rose-200 bg-rose-50/40 hover:border-rose-300'
      }`}
    >
      <div className="text-[11px] text-rose-600 font-medium">检验科拒收</div>
      <div className="text-base font-bold font-mono text-rose-600">{counts.rejected} <span className="text-[11px] font-normal text-rose-400">管待办</span></div>
    </div>
  </div>
);
