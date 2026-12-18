// 病区采集页汇总：各工作流状态管数一次遍历推导，
// 顶部指标卡、页签角标与拒收提示共用同一份汇总，状态流转后自动联动。

import { WardSampleItem, WardSampleStatus } from '../types/wardCollection';

export interface WardSummary {
  /** 标本总管数 */
  total: number;
  /** 条码待打印 */
  toPrint: number;
  /** 护士待采血 */
  toCollect: number;
  /** 待装箱送检 */
  toDeliver: number;
  /** 检验科拒收 */
  rejected: number;
  /** 已完成交接 */
  completed: number;
  /** 急查标本管数 */
  urgent: number;
}

export function summarizeWardSamples(
  samples: readonly WardSampleItem[],
): WardSummary {
  const summary: WardSummary = {
    total: samples.length,
    toPrint: 0,
    toCollect: 0,
    toDeliver: 0,
    rejected: 0,
    completed: 0,
    urgent: 0,
  };
  samples.forEach((sample) => {
    const status: WardSampleStatus = sample.status;
    summary[status] += 1;
    if (sample.urgent) summary.urgent += 1;
  });
  return summary;
}
