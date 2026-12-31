import React from 'react';
import type { QcProjectItem } from '../types/microbiologyQcProject';
import type { QcProjectSummary } from '../utils/microbiologyQcProjectSummary';

interface MicrobiologyQcProjectSummaryStripProps {
  summary: QcProjectSummary;
  categoryTotal: number;
  activeProject: QcProjectItem | null;
}

/**
 * 微生物质控项目页汇总条：筛选后启停与值类型构成、维护人数、固定值对照结果构成，
 * 以及当前选中项目的固定值数与默认值，全部由筛选结果实时推导。
 */
export const MicrobiologyQcProjectSummaryStrip: React.FC<
  MicrobiologyQcProjectSummaryStripProps
> = ({ summary, categoryTotal, activeProject }) => {
  const defaultOption = activeProject?.valueOptions.find((o) => o.isDefault);
  return (
    <div className="bg-sky-50/60 border-b border-sky-100 px-3 py-1.5 shrink-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
      <span>
        筛选后 <strong className="font-mono text-slate-900">{summary.total}</strong> / {categoryTotal}{' '}
        项（启用 <strong className="font-mono text-emerald-700">{summary.enabledCount}</strong>
        {summary.disabledCount > 0 && (
          <>
            {' '}
            · 停用 <strong className="font-mono text-slate-500">{summary.disabledCount}</strong>
          </>
        )}
        ）
      </span>
      {summary.valueTypeParts.length > 0 && (
        <span>
          {summary.valueTypeParts.map((p) => `${p.name} ${p.count}`).join(' · ')}
        </span>
      )}
      <span>
        维护人 <strong className="font-mono text-slate-900">{summary.operatorCount}</strong> 人
      </span>
      {summary.valueOptionCount > 0 && (
        <span>
          固定值 <strong className="font-mono text-slate-900">{summary.valueOptionCount}</strong> 项
          {summary.controlResultParts.length > 0 &&
            `（${summary.controlResultParts.map((p) => `${p.result} ${p.count}`).join(' · ')}）`}
        </span>
      )}
      {summary.missingDefaultCount > 0 && (
        <strong className="text-amber-700">
          {summary.missingDefaultCount} 项固定值项目未设默认值
        </strong>
      )}
      <span className="ml-auto">
        {activeProject
          ? `当前「${activeProject.projectName}」${activeProject.valueOptions.length} 项固定值${
              defaultOption ? `，默认「${defaultOption.itemValue}」` : ''
            }`
          : '未选择项目'}
      </span>
    </div>
  );
};
