// 操作字典页配置：字典类型、单位、状态与分页默认值集中维护，
// 左侧菜单、筛选栏与新增/编辑表单共用同一份，避免各处写死后不一致。
import type {
  OperationDictCategory,
  OperationDictStatus,
} from '../types/operationDictionary';

export const OPERATION_DICT_CATEGORIES: OperationDictCategory[] = [
  '采集方式',
  '采集部位',
  '标本外观',
  '不合格理由',
  '试验方法',
  '复检原因',
  '检验备注',
  '通知忽略',
];

export const OPERATION_DICT_HOSPITALS = ['中心医院', '第一分院', '妇幼保健院'] as const;

export const OPERATION_DICT_STATUSES: OperationDictStatus[] = ['启用', '停用'];

export const OPERATION_DICT_PAGE_SIZE = 10;
export const OPERATION_DICT_DEFAULT_CATEGORY: OperationDictCategory = '采集方式';
export const OPERATION_DICT_DEFAULT_STATUS: OperationDictStatus = '启用';
export const OPERATION_DICT_DEFAULT_HOSPITAL: string = OPERATION_DICT_HOSPITALS[0];
/** 新增条目自动编码的补零位数，如 001 */
export const OPERATION_DICT_CODE_PAD_LENGTH = 3;
