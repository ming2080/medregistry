import React from 'react';
import { REGIONAL_MAPPING_CATEGORIES } from '../../data/regionalMappingConfig';
import {
  RegionalMappingStats,
  RegionalMappingType,
} from '../../types/regionalMapping';
import { Boxes, FileText, SlidersHorizontal } from '../MenuIcon';

interface RegionalMappingSidebarProps {
  activeMappingType: RegionalMappingType;
  /** 各对照分类在当前送检机构下的汇总，由对照数据推导 */
  statsByType: Record<RegionalMappingType, RegionalMappingStats>;
  onSelectType: (type: RegionalMappingType) => void;
}

const CATEGORY_ICONS: Record<RegionalMappingType, typeof FileText> = {
  apply_item: FileText,
  specimen_type: Boxes,
};

/**
 * 区域检验对照页左侧栏：对照分类切换（带各分类条数）与当前分类匹配率，
 * 分类数、条数、已对照 / 未对照 / 待审核拆分都由数据推导。
 */
export const RegionalMappingSidebar: React.FC<RegionalMappingSidebarProps> = ({
  activeMappingType,
  statsByType,
  onSelectType,
}) => {
  const activeStats = statsByType[activeMappingType];
  return (
    <div className="w-56 bg-white border-r border-slate-200 flex flex-col shrink-0 shadow-2xs">
      <div className="p-3.5 border-b border-slate-200 bg-slate-50/60">
        <div className="flex items-center justify-between">
          <span className="font-bold text-sm text-sky-700 tracking-wide flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-sky-600" />
            <span>对照类型</span>
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            {REGIONAL_MAPPING_CATEGORIES.length}大分类
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1 leading-snug">
          点击切换左侧分类，右侧列表同步刷新
        </p>
      </div>

      <div className="p-2 space-y-1.5 flex-1 overflow-y-auto">
        {REGIONAL_MAPPING_CATEGORIES.map(({ type, label }) => {
          const Icon = CATEGORY_ICONS[type];
          const isActive = activeMappingType === type;
          return (
            <div
              key={type}
              onClick={() => onSelectType(type)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                isActive
                  ? 'bg-sky-50 text-sky-800 font-bold border border-sky-200 shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-400'}`}
                />
                <span className="truncate text-xs">{label}</span>
              </div>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive
                    ? 'bg-sky-200/80 text-sky-900 font-semibold'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {statsByType[type].total}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-3 border-t border-slate-200 bg-slate-50 text-xs space-y-1.5">
        <div className="text-[11px] text-slate-500">当前对照匹配率</div>
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 font-mono text-sm">
            {activeStats.rate}%
          </span>
          <span className="text-[10px] text-emerald-600 font-medium">双向接口畅通</span>
        </div>
        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-sky-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${activeStats.rate}%` }}
          />
        </div>
        <div className="text-[11px] text-slate-500">
          已对照 {activeStats.matched} · 未对照 {activeStats.unmatched}
          {activeStats.reviewRequired > 0 && <> · 待审核 {activeStats.reviewRequired}</>}
        </div>
      </div>
    </div>
  );
};
