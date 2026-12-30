import type { InspectionConclusion, InspectionItem } from '../types/departmentInspection';

// 检查结论固定展示顺序，筛选下拉只展示当前设备记录中实际出现的值
export const INSPECTION_CONCLUSION_ORDER: InspectionConclusion[] = [
  '合格',
  '正常',
  '轻微偏差',
  '需整改',
];

// 真实检验科医师/技师名单
export const LAB_STAFF_LIST = [
  { name: '陈志远', title: '主管检验师', dept: '生化组' },
  { name: '王雪梅', title: '副主任检验师', dept: '免疫组' },
  { name: '郭海平', title: '主管检验师', dept: '微生物组' },
  { name: '赵立峰', title: '设备高级工程师', dept: '生化组' },
  { name: '刘洋', title: '检验医师', dept: '临检组' },
  { name: '孙晓东', title: '主管技师', dept: '质谱分子组' },
  { name: '周丽娜', title: '检验师', dept: '微生物组' },
  { name: '李明华', title: '主任医师', dept: '科主任办' },
  { name: '张建华', title: '主任检验师', dept: '质控科' },
];

// 新增记录表单默认检查项
export const DEFAULT_INSPECTION_ITEMS: InspectionItem[] = [
  { id: 'item-new-1', itemName: '光学透光率与比色基线', checkValue: '0.0019 Abs', standard: '< 0.0050 Abs', result: '正常', remarks: '无杂散光干扰' },
  { id: 'item-new-2', itemName: '反应槽恒温与水循环水流', checkValue: '37.01 ℃', standard: '37.0 ± 0.1 ℃', result: '正常', remarks: '温控稳定' },
  { id: 'item-new-3', itemName: '进样探针防碰撞与液面感度', checkValue: '0.04s 响应', standard: '≤ 0.08s', result: '正常', remarks: '垂直/水平防撞灵敏' },
  { id: 'item-new-4', itemName: '纯水与清洗液供液负压压力', checkValue: '0.19 MPa / -84 kPa', standard: '压力范围受控', result: '正常', remarks: '管路通畅无挂滴' },
];

// 打开新增弹窗时预填的检查项
export const ADD_RECORD_ITEMS: InspectionItem[] = [
  { id: 'itm-add-1', itemName: '主光学系统透光率与空白基线', checkValue: '0.0020 Abs', standard: '< 0.0050 Abs', result: '正常', remarks: '光路清洁无灰尘' },
  { id: 'itm-add-2', itemName: '工作温控箱/恒温槽精确度', checkValue: '37.02 ℃', standard: '37.0 ± 0.1 ℃', result: '正常', remarks: '测温稳定' },
  { id: 'itm-add-3', itemName: '加样针与试剂探针液位感应灵敏度', checkValue: '0.04s 响应', standard: '≤ 0.08s', result: '正常', remarks: '感应可靠' },
  { id: 'itm-add-4', itemName: '流路密封性与抽滤负压正常度', checkValue: '-84.2 kPa', standard: '-80 ~ -90 kPa', result: '正常', remarks: '无渗漏' },
];
