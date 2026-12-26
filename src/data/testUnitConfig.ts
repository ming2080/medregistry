// 检验单元页配置：单位、业务小组、状态、职称与分页默认值集中维护，
// 视图与表单共用同一份，避免各处写死后不一致。
import type { TestUnitGroup, TestUnitStatus } from '../types/testUnit';

export const TEST_UNIT_HOSPITALS = ['中心医院', '第一分院', '妇幼保健院'] as const;
export const TEST_UNIT_GROUPS: TestUnitGroup[] = ['临检', '生化', '免疫', '凝血', '微生物'];
export const TEST_UNIT_STATUSES: TestUnitStatus[] = ['在用', '停用'];
export const TEST_UNIT_TECH_TITLES = ['检验师', '主管检验师', '副主任检验师', '主任检验师'] as const;

export const TEST_UNIT_PAGE_SIZE = 10;
export const TEST_UNIT_DEFAULT_GROUP: TestUnitGroup = '生化';
export const TEST_UNIT_DEFAULT_STATUS: TestUnitStatus = '在用';
export const TEST_UNIT_DEFAULT_SHIFT = '白班 (08:00-16:00)';
