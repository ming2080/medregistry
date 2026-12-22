// WHONET 页筛选与汇总：统计区间、来源/标本/表型与关键字在一处过滤，
// 顶部耐药徽章与药敏谱 R/I/S 条数一次遍历推导，与表格、导出条数共用同一份结果。
import { WHONET_ALL_FILTER } from '../data/whonetConfig';
import {
  WhonetAntibioticResult,
  WhonetAstInterp,
  WhonetRecordItem,
} from '../types/microbiologyWhonet';

export interface WhonetFilters {
  startDate: string;
  endDate: string;
  sourceFilter: string;
  specimenFilter: string;
  mdroFilter: string;
  searchKeyword: string;
}

/** 按统计区间（报告日期）、来源、标本、表型与关键字过滤菌株记录。 */
export function filterWhonetRecords(
  records: readonly WhonetRecordItem[],
  filters: WhonetFilters,
): WhonetRecordItem[] {
  const keyword = filters.searchKeyword.trim().toLowerCase();
  return records.filter((r) => {
    const reportDate = r.reportTime.slice(0, 10);
    if (filters.startDate && reportDate < filters.startDate) return false;
    if (filters.endDate && reportDate > filters.endDate) return false;
    if (filters.sourceFilter !== WHONET_ALL_FILTER && r.patientSource !== filters.sourceFilter)
      return false;
    if (filters.specimenFilter !== WHONET_ALL_FILTER && r.specimen !== filters.specimenFilter)
      return false;
    if (filters.mdroFilter !== WHONET_ALL_FILTER && r.mdro !== filters.mdroFilter) return false;
    if (keyword) {
      const haystacks = [r.barcode, r.patientName, r.patientId, r.organismName, r.whonetCode, r.department];
      if (!haystacks.some((text) => text.toLowerCase().includes(keyword))) return false;
    }
    return true;
  });
}

export interface WhonetSummary {
  totalCount: number;
  mdroCount: number;
  /** 多重耐药占比（%），无记录时为 0 */
  mdroPercent: number;
  esblCount: number;
  mrsaCount: number;
  creCrkpCount: number;
}

/** 一次遍历推导顶部耐药监测徽章数字。 */
export function summarizeWhonetRecords(
  records: readonly WhonetRecordItem[],
): WhonetSummary {
  let mdroCount = 0;
  let esblCount = 0;
  let mrsaCount = 0;
  let creCrkpCount = 0;
  records.forEach((r) => {
    if (r.mdro !== '普通菌株') mdroCount += 1;
    if (r.esbl === '阳性(+)') esblCount += 1;
    if (r.mdro === 'MRSA') mrsaCount += 1;
    if (r.mdro === 'CR-KP' || r.mdro === 'CRE') creCrkpCount += 1;
  });
  const totalCount = records.length;
  return {
    totalCount,
    mdroCount,
    mdroPercent: totalCount ? (mdroCount / totalCount) * 100 : 0,
    esblCount,
    mrsaCount,
    creCrkpCount,
  };
}

/** 药敏谱按解释（R/I/SDD/S）计数，供详情弹窗汇总行展示。 */
export function countAstByInterp(
  astList: readonly WhonetAntibioticResult[],
): Record<WhonetAstInterp, number> {
  const counts: Record<WhonetAstInterp, number> = { S: 0, I: 0, R: 0, SDD: 0 };
  astList.forEach((ast) => {
    counts[ast.interp] += 1;
  });
  return counts;
}
