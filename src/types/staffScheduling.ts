// 人员排班周视图的类型定义：班次元数据、人员周排班与汇总结果共用，
// 供数据、配置、汇总工具与视图组件引用，避免各处重复声明。

export type ShiftCategory = 'day' | 'evening' | 'night' | 'duty' | 'rest' | 'qc';

/** 班次定义元数据 */
export interface ShiftTypeMeta {
  code: string;
  name: string;
  timeSlot: string;
  hours: number;
  colorClass: string;
  badgeBg: string;
  borderColor: string;
  textColor: string;
  icon: string;
  category: ShiftCategory;
}

export type ShiftRole = '主班' | '副班' | '备班' | '带教';

/** 单人单日的排班记录 */
export interface StaffShiftRecord {
  shiftName: string;
  workstation: string;
  role?: ShiftRole;
  note?: string;
  isModified?: boolean;
}

/** 医务人员周排班信息，shifts 的 key 为 "YYYY-MM-DD" */
export interface StaffWeekScheduleItem {
  id: string;
  code: string;
  name: string;
  gender: '男' | '女';
  department: string;
  title: string;
  roleTag: '科主任' | '组长' | '骨干' | '带教' | '常规' | '规培';
  phone: string;
  shifts: Record<string, StaffShiftRecord>;
}

/** 可选周次定义 */
export interface WeekOption {
  weekNum: number;
  label: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
}

/** 周视图中的一天 */
export interface WeekDay {
  dateStr: string;
  monthDay: string;
  dayOfWeek: string;
  isToday: boolean;
  isWeekend: boolean;
}

/** 单日各班在岗人数汇总 */
export interface DayShiftStats {
  totalOnDuty: number;
  /** 早班+白班+质控专责 */
  dayShift: number;
  /** 中班+小夜班 */
  midShift: number;
  /** 大夜班+急查值班 */
  nightShift: number;
  restCount: number;
}

/** 单人本周出勤工时与班次汇总 */
export interface StaffWeeklySummary {
  totalHours: number;
  nightCount: number;
  dutyCount: number;
  restCount: number;
  isOvertime: boolean;
}

/** 全科本周排班汇总，供顶部指标卡与合规提示联动展示 */
export interface WeeklySchedulingSummary {
  totalStaff: number;
  /** 本周至少出勤一天的人数 */
  staffWithDuty: number;
  /** 本周出勤率（百分比，取整） */
  attendanceRate: number;
  totalHours: number;
  /** 人均周工时（保留一位小数） */
  averageHours: number;
  /** 周工时超过阈值的人数 */
  overtimeCount: number;
  /** 本周每夜夜班人数的最小值 */
  minNightShift: number;
  /** 夜班人数达到双岗目标的天数占比（百分比，取整） */
  nightCoverageRate: number;
}
