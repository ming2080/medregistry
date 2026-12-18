import type { WeekOption } from '../types/staffScheduling';

// 人员排班周视图配置：周次、工作台选项与合规阈值集中维护，
// 视图与汇总计算共用同一口径，调整阈值时只改这里。

/** 演示环境「今日」，周视图据此标记今日列 */
export const SCHEDULING_TODAY = '2026-10-30';

/** 周工时合规阈值（小时），超过即计入疲劳预警 */
export const WEEKLY_OVERTIME_THRESHOLD_HOURS = 44;

/** 每夜夜班双岗目标人数 */
export const MIN_NIGHT_SHIFT_STAFF = 2;

/** 工位/工作台选项 */
export const WORKSTATION_OPTIONS = [
  '临床生化流水线 (AU5800/Cobas8000)',
  '免疫发光区 (Centaur/Architect)',
  '急诊临检1号台 (XN-9000/全自动血沉)',
  '急诊尿沉渣镜检工作站',
  '微生物接种与药敏培养室',
  '质谱鉴定与分子PCR实验室',
  '门诊采血1-4号服务窗口',
  '危急值复核与室内质控专岗',
  '全科总值班与突发应急岗',
];

/** 可切换的周次列表 */
export const AVAILABLE_WEEKS: WeekOption[] = [
  { weekNum: 43, label: '第43周 (10月19日 ~ 10月25日)', startDate: '2026-10-19', endDate: '2026-10-25' },
  { weekNum: 44, label: '第44周 (10月26日 ~ 11月01日) · [本周]', startDate: '2026-10-26', endDate: '2026-11-01', isCurrent: true },
  { weekNum: 45, label: '第45周 (11月02日 ~ 11月08日)', startDate: '2026-11-02', endDate: '2026-11-08' },
  { weekNum: 46, label: '第46周 (11月09日 ~ 11月15日)', startDate: '2026-11-09', endDate: '2026-11-15' },
];

/** 本周在 AVAILABLE_WEEKS 中的下标，默认选中与「本周」按钮共用 */
export const CURRENT_WEEK_INDEX = Math.max(
  0,
  AVAILABLE_WEEKS.findIndex((week) => week.isCurrent),
);
