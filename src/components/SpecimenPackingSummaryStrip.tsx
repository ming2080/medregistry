import React from 'react';
import type { FilteredPackSummary, PackDetailSummary } from '../utils/specimenPackingSummary';

interface SpecimenPackingSummaryStripProps {
  filtered: FilteredPackSummary;
  currentDetail: PackDetailSummary;
  candidateCount: number;
}

/**
 * 标本打包页汇总条：左半为筛选后批次构成（状态、管数、打包人/目的科室数），
 * 右半为当前选中包的明细构成（患者类别、样本类型、急诊与申请科室数），
 * 全部由筛选结果与当前明细实时推导。
 */
export const SpecimenPackingSummaryStrip: React.FC<SpecimenPackingSummaryStripProps> = ({
  filtered,
  currentDetail,
  candidateCount,
}) => (
  <div className="bg-sky-50/60 border-b border-sky-100 px-5 py-1.5 shrink-0 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600">
    <span>
      筛选后 <strong className="font-mono text-slate-900">{filtered.total}</strong> 批
      {filtered.statusParts.length > 0 && (
        <>
          （
          {filtered.statusParts.map((part, i) => (
            <span key={part.status}>
              {i > 0 && ' · '}
              {part.status} <strong className="font-mono text-slate-900">{part.count}</strong>
            </span>
          ))}
          ）
        </>
      )}
    </span>
    <span>
      内含标本 <strong className="font-mono text-slate-900">{filtered.tubeCount}</strong> 管
    </span>
    <span>
      打包人 <strong className="font-mono text-slate-900">{filtered.packerCount}</strong> 人 · 目的科室{' '}
      <strong className="font-mono text-slate-900">{filtered.destinationCount}</strong> 个
    </span>
    <span className="text-slate-300">|</span>
    <span>
      当前包 {currentDetail.total} 管
      {currentDetail.patientTypeParts.length > 0 &&
        `（${currentDetail.patientTypeParts.map((p) => `${p.name} ${p.count}`).join(' · ')}）`}
      {currentDetail.sampleTypeParts.length > 0 &&
        ` 样本：${currentDetail.sampleTypeParts.map((p) => `${p.name} ${p.count}`).join(' · ')}`}
      {currentDetail.emergencyCount > 0 && (
        <strong className="text-rose-600"> · 急诊 {currentDetail.emergencyCount} 管</strong>
      )}
      {currentDetail.total > 0 && ` · 申请科室 ${currentDetail.deptCount} 个`}
    </span>
    <span className="ml-auto">
      待打包池 <strong className="font-mono text-slate-900">{candidateCount}</strong> 管
    </span>
  </div>
);
