// 病区采集页筛选选项：由当前标本数据去重生成并带管数，
// 只展示数据中实际出现的病区、标本类型与采集方式，
// 避免写死列表里选了却筛不出结果（如数据里没有的病区、胸腹水等标本）。
// 手工新增标本、状态流转后选项与管数随数据自动更新。

import { WardSampleItem } from '../types/wardCollection';
import { countedOptions, CountedOption } from './countedOptions';

export interface WardFilterOptions {
  /** 病区选项（带管数） */
  wardOptions: CountedOption[];
  /** 标本类型选项（带管数，不含「所有标本」） */
  specimenOptions: CountedOption[];
  /** 采集方式选项（带管数，不含「所有方式」） */
  methodOptions: CountedOption[];
  /** 标本总管数，供「所有标本 / 所有方式」选项标注 */
  total: number;
}

export function buildWardFilterOptions(
  samples: readonly WardSampleItem[],
): WardFilterOptions {
  return {
    wardOptions: countedOptions(samples, (s) => s.ward),
    specimenOptions: countedOptions(samples, (s) => s.specimen),
    methodOptions: countedOptions(samples, (s) => s.collectionMethod),
    total: samples.length,
  };
}
