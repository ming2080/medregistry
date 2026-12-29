/** 报告模板管理页类型：检验单元、其关联的打印模板与限定条件。 */

export interface ReportTemplateItem {
  id: string;
  templateFile: string;
  templateName: string;
  templateDesc: string;
  isDefault: boolean;
  paperSize: string;
  designer: string;
  updatedAt: string;
}

export interface RestrictionCondition {
  id: string;
  applyCode: string;
  applyName: string;
  specimenType: string;
  deptName: string;
}

export interface TestUnitTemplateConfig {
  id: string;
  seqNo: number;
  subGroup: string;
  unitName: string;
  unitCode: string;
  isConfigured: boolean;
  creator: string;
  updatedAt: string;
  templates: ReportTemplateItem[];
  restrictions: RestrictionCondition[];
}
