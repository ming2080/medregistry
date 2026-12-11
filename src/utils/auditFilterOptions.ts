// 报告审核页筛选下拉：检验单元与状态选项均由报告数据去重生成并带条数，
// 不再写死选项列表，避免出现数据里没有的选项、或数据里有却选不到的单元；
// 单元选项附带该单元用过的仪器，保留原写死标签里的仪器提示
// （Cobas 8000 / Alinity i / CS-5100）；「手工」伪选项随之去掉，
// 选「手工检验单元」与原来选「手工」筛出的结果相同。
import {
  countedOptions,
  countedOptionsWithDetail,
  CountedOption,
  CountedOptionWithDetail,
} from './countedOptions';

export type { CountedOption, CountedOptionWithDetail } from './countedOptions';

export interface AuditReportLike {
  testUnit: string;
  instrument: string;
  status: string;
}

/** 检验单元下拉选项：由报告数据去重生成，按首次出现顺序排列并带条数与仪器。 */
export function auditUnitOptions(
  reports: readonly AuditReportLike[],
): CountedOptionWithDetail[] {
  return countedOptionsWithDetail(
    reports,
    (r) => r.testUnit,
    (r) => r.instrument,
  );
}

/** 审核状态下拉选项：由报告数据去重生成，按首次出现顺序排列并带条数。 */
export function auditStatusOptions(
  reports: readonly AuditReportLike[],
): CountedOption[] {
  return countedOptions(reports, (r) => r.status);
}

/** 状态选项括号里的说明，沿用原写死标签的文案。 */
export const AUDIT_STATUS_LABELS: Record<string, string> = {
  待审: '待医师复核',
  已审: '已通过初审',
  已发: '已发布',
};

/** 检验单元选项标签，如「生化流水线单元（Roche Cobas 8000，2 条）」。 */
export function auditUnitOptionLabel(option: CountedOptionWithDetail): string {
  const detail = option.details.length > 0 ? `${option.details.join('、')}，` : '';
  return `${option.name}（${detail}${option.count} 条）`;
}

/** 审核状态选项标签，如「待审（待医师复核，3 条）」。 */
export function auditStatusOptionLabel(option: CountedOption): string {
  const note = AUDIT_STATUS_LABELS[option.name];
  return note
    ? `${option.name}（${note}，${option.count} 条）`
    : `${option.name}（${option.count} 条）`;
}
