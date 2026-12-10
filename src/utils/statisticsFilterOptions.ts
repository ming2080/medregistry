// 统计分析页筛选下拉：选项由当前分类的明细行数据去重生成并带条数，
// 不再写死选项列表，避免出现数据里没有的选项、或数据里有却选不到的
// 科室/标本（如血清、全血、静脉血此前选不到，肾内科、血液内科等科室
// 不在列表里；药敏等分类根本没有科室/标本字段，写死选项选了只会筛出 0 条）。
import { countedSplitOptions, CountedOption } from './countedOptions';

export type { CountedOption } from './countedOptions';

type StatisticsRow = Record<string, any>;

/** 行的科室字段：各分类字段名不统一，按 department / dept / depts / mainDepts 优先级取。 */
export function statisticsRowDepartment(row: StatisticsRow): string {
  return String(row.department || row.dept || row.depts || row.mainDepts || '');
}

/** 行的标本字段：按 sampleType / sampleOrigin / sampleName 优先级取。 */
export function statisticsRowSample(row: StatisticsRow): string {
  return String(row.sampleType || row.sampleOrigin || row.sampleName || '');
}

/** 科室下拉选项：多科室字段按「、」拆成单个科室，按首次出现顺序排列并带条数。 */
export function statisticsDepartmentOptions(
  rows: readonly StatisticsRow[],
): CountedOption[] {
  return countedSplitOptions(rows, statisticsRowDepartment, /、/);
}

/**
 * 标本下拉选项：标本来源常写作「痰液/肺泡灌洗液」「中段尿、静脉血液」，
 * 按「、」「/」拆成单个标本，按首次出现顺序排列并带条数。
 */
export function statisticsSampleOptions(
  rows: readonly StatisticsRow[],
): CountedOption[] {
  return countedSplitOptions(rows, statisticsRowSample, /[、/]/);
}
