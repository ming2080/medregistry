// WHONET 页筛选选项：患者来源、标本类型、多重耐药表型均由菌株数据去重生成并带条数，
// 只展示数据里实际出现的值（如中段尿、CRE），不再写死一份可能漏项的下拉清单。
import { WHONET_MDRO_LABELS, WHONET_SOURCE_LABELS } from '../data/whonetConfig';
import { WhonetRecordItem } from '../types/microbiologyWhonet';
import { countedOptions } from './countedOptions';

export interface WhonetFilterOption {
  value: string;
  label: string;
  count: number;
}

function toOptions(
  records: readonly WhonetRecordItem[],
  getValue: (record: WhonetRecordItem) => string,
  labels: Record<string, string> = {},
): WhonetFilterOption[] {
  return countedOptions(records, getValue).map(({ name, count }) => ({
    value: name,
    label: labels[name] ?? name,
    count,
  }));
}

export interface WhonetFilterOptions {
  sourceOptions: WhonetFilterOption[];
  specimenOptions: WhonetFilterOption[];
  mdroOptions: WhonetFilterOption[];
}

export function buildWhonetFilterOptions(
  records: readonly WhonetRecordItem[],
): WhonetFilterOptions {
  return {
    sourceOptions: toOptions(records, (r) => r.patientSource, WHONET_SOURCE_LABELS),
    specimenOptions: toOptions(records, (r) => r.specimen),
    mdroOptions: toOptions(records, (r) => r.mdro, WHONET_MDRO_LABELS),
  };
}
