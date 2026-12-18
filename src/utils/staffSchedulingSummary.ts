import type {
  DayShiftStats,
  ShiftTypeMeta,
  StaffWeekScheduleItem,
  StaffWeeklySummary,
  WeekDay,
  WeekOption,
  WeeklySchedulingSummary,
} from '../types/staffScheduling';

// 人员排班周视图汇总工具：周日期、各班在岗、单人周工时与全科周汇总
// 全部由排班数据推导，调班或改单格班次后顶部指标随之联动更新。

const DAY_NAMES = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

/** 由周次起始日生成本周 7 天（周一至周日） */
export function buildWeekDays(week: WeekOption, todayStr: string): WeekDay[] {
  const start = new Date(week.startDate);
  return DAY_NAMES.map((dayOfWeek, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${d.getFullYear()}-${month}-${day}`;
    return {
      dateStr,
      monthDay: `${month}月${day}日`,
      dayOfWeek,
      isToday: dateStr === todayStr,
      isWeekend: i === 5 || i === 6,
    };
  });
}

/** 统计各日期在岗与班次人数（按班次类别归组，未知班次按轮休计） */
export function computeDayShiftStats(
  staffList: readonly StaffWeekScheduleItem[],
  weekDays: readonly WeekDay[],
  shiftTypes: Record<string, ShiftTypeMeta>,
): Record<string, DayShiftStats> {
  const stats: Record<string, DayShiftStats> = {};
  weekDays.forEach((day) => {
    let dayShift = 0;
    let midShift = 0;
    let nightShift = 0;
    let restCount = 0;
    staffList.forEach((staff) => {
      const category = shiftTypes[staff.shifts[day.dateStr]?.shiftName ?? '轮休']?.category;
      if (category === 'day' || category === 'qc') dayShift += 1;
      else if (category === 'evening') midShift += 1;
      else if (category === 'night' || category === 'duty') nightShift += 1;
      else restCount += 1;
    });
    stats[day.dateStr] = {
      totalOnDuty: dayShift + midShift + nightShift,
      dayShift,
      midShift,
      nightShift,
      restCount,
    };
  });
  return stats;
}

/** 计算单个人员本周出勤工时与班次汇总 */
export function getStaffWeeklySummary(
  staff: StaffWeekScheduleItem,
  weekDays: readonly WeekDay[],
  shiftTypes: Record<string, ShiftTypeMeta>,
  overtimeThresholdHours: number,
): StaffWeeklySummary {
  let totalHours = 0;
  let nightCount = 0;
  let dutyCount = 0;
  let restCount = 0;
  weekDays.forEach((day) => {
    const meta = shiftTypes[staff.shifts[day.dateStr]?.shiftName ?? '轮休'];
    if (!meta) return;
    totalHours += meta.hours;
    if (meta.category === 'night') nightCount += 1;
    if (meta.category === 'duty') dutyCount += 1;
    if (meta.category === 'rest') restCount += 1;
  });
  return {
    totalHours,
    nightCount,
    dutyCount,
    restCount,
    isOvertime: totalHours > overtimeThresholdHours,
  };
}

/** 全科本周汇总：出勤率、人均工时、超限人数与夜班双岗覆盖率 */
export function computeWeeklySchedulingSummary(
  staffList: readonly StaffWeekScheduleItem[],
  weekDays: readonly WeekDay[],
  shiftTypes: Record<string, ShiftTypeMeta>,
  overtimeThresholdHours: number,
  minNightShiftStaff: number,
): WeeklySchedulingSummary {
  const summaries = staffList.map((staff) =>
    getStaffWeeklySummary(staff, weekDays, shiftTypes, overtimeThresholdHours),
  );
  const totalHours = summaries.reduce((sum, item) => sum + item.totalHours, 0);
  const staffWithDuty = summaries.filter((item) => item.restCount < weekDays.length).length;
  const nightCounts = weekDays.map(
    (day) => computeDayShiftStats(staffList, [day], shiftTypes)[day.dateStr].nightShift,
  );
  const coveredDays = nightCounts.filter((count) => count >= minNightShiftStaff).length;
  return {
    totalStaff: staffList.length,
    staffWithDuty,
    attendanceRate: staffList.length ? Math.round((staffWithDuty / staffList.length) * 100) : 0,
    totalHours,
    averageHours: staffList.length ? Math.round((totalHours / staffList.length) * 10) / 10 : 0,
    overtimeCount: summaries.filter((item) => item.isOvertime).length,
    minNightShift: nightCounts.length ? Math.min(...nightCounts) : 0,
    nightCoverageRate: weekDays.length ? Math.round((coveredDays / weekDays.length) * 100) : 0,
  };
}

export interface ShiftFilterOption {
  name: string;
  timeSlot: string;
  /** 本周排到该班次的人数 */
  count: number;
}

/** 班次筛选选项：按班次定义顺序，只列本周实际有人排到的班次并带人数 */
export function buildShiftFilterOptions(
  staffList: readonly StaffWeekScheduleItem[],
  weekDays: readonly WeekDay[],
  shiftTypes: Record<string, ShiftTypeMeta>,
): ShiftFilterOption[] {
  return Object.values(shiftTypes)
    .map((meta) => ({
      name: meta.name,
      timeSlot: meta.timeSlot,
      count: staffList.filter((staff) =>
        weekDays.some((day) => staff.shifts[day.dateStr]?.shiftName === meta.name),
      ).length,
    }))
    .filter((option) => option.count > 0);
}
