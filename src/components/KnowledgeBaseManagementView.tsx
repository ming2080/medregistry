import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  RefreshCw,
  X,
  Check,
  Building2,
  Table2,
  Trash2,
  Edit2,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Activity,
  Layers,
  Save,
  BookOpen,
  HelpCircle,
  ShieldAlert,
  Pipette,
  Sliders,
  Sparkles
} from './MenuIcon';
import { UserProfile } from '../types/navigation';
import {
  INITIAL_COLLECTION_KB,
  INITIAL_INDICATOR_KB,
  INITIAL_REJECTION_KB,
  INITIAL_CRISIS_KB
} from '../data/knowledgeBaseData';
import type {
  KBCategory,
  KBItem,
  CollectionKBItem,
  IndicatorKBItem,
  RejectionKBItem,
  CrisisGuidelineKBItem
} from '../types/knowledgeBase';
import {
  KB_CATEGORIES,
  KB_HOSPITAL_UNITS,
  KB_PAGE_SIZE,
  KB_DEFAULT_AUTHOR,
  KB_SECONDARY_FILTER_LABEL,
  KB_FORM_TEMPLATES
} from '../data/knowledgeBaseConfig';
import {
  kbListByCategory,
  summarizeKnowledgeBase,
  kbSecondaryOptions,
  filterKnowledgeBase,
  clampKbPage
} from '../utils/knowledgeBaseSummary';

interface KnowledgeBaseManagementViewProps {
  user: UserProfile;
  triggerAction: (msg: string) => void;
}

export const KnowledgeBaseManagementView: React.FC<KnowledgeBaseManagementViewProps> = ({
  user,
  triggerAction,
}) => {
  // Category Selection
  const [activeCategory, setActiveCategory] = useState<KBCategory>('采集知识库');
  const [categoryFilterText, setCategoryFilterText] = useState<string>('');

  // Top Filter Bar State (Matching screenshot: 单位名称, 采集方式, 标本类型)
  const [selectedHospitalUnit, setSelectedHospitalUnit] = useState<string>(KB_HOSPITAL_UNITS[0]);
  const [filterTitle, setFilterTitle] = useState<string>('');
  const [filterSpecimenType, setFilterSpecimenType] = useState<string>('');

  // Datasets State
  const [collectionList, setCollectionList] = useState<CollectionKBItem[]>(INITIAL_COLLECTION_KB);
  const [indicatorList, setIndicatorList] = useState<IndicatorKBItem[]>(INITIAL_INDICATOR_KB);
  const [rejectionList, setRejectionList] = useState<RejectionKBItem[]>(INITIAL_REJECTION_KB);
  const [crisisList, setCrisisList] = useState<CrisisGuidelineKBItem[]>(INITIAL_CRISIS_KB);

  // Active Selected Item for Right Detail Panel
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(INITIAL_COLLECTION_KB[0]?.id || '');
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>(INITIAL_INDICATOR_KB[0]?.id || '');
  const [selectedRejectionId, setSelectedRejectionId] = useState<string>(INITIAL_REJECTION_KB[0]?.id || '');
  const [selectedCrisisId, setSelectedCrisisId] = useState<string>(INITIAL_CRISIS_KB[0]?.id || '');

  // Pagination State (Strict requirement: 10 items per page)
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = KB_PAGE_SIZE;

  // Add / Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [formCategory, setFormCategory] = useState<KBCategory>('采集知识库');
  const [formTitle, setFormTitle] = useState<string>('');
  const [formSubText, setFormSubText] = useState<string>('');
  const [formUnitOrTube, setFormUnitOrTube] = useState<string>('');
  const [formStepsText, setFormStepsText] = useState<string>('');
  const [formPrecautionsText, setFormPrecautionsText] = useState<string>('');
  const [formAuthor, setFormAuthor] = useState<string>(KB_DEFAULT_AUTHOR);

  const lists = useMemo(
    () => ({ collection: collectionList, indicator: indicatorList, rejection: rejectionList, crisis: crisisList }),
    [collectionList, indicatorList, rejectionList, crisisList]
  );
  // 分类条数、合计与维护人数由四类条目推导，增删改后自动更新
  const summary = useMemo(() => summarizeKnowledgeBase(lists), [lists]);

  const filteredCategories = useMemo(() => {
    if (!categoryFilterText.trim()) return KB_CATEGORIES;
    return KB_CATEGORIES.filter(c => c.includes(categoryFilterText.trim()));
  }, [categoryFilterText]);

  // 当前分类未筛选条目（第二筛选选项的来源）与筛选后列表
  const activeCategoryItems = useMemo(() => kbListByCategory(lists, activeCategory), [lists, activeCategory]);
  const secondaryOptions = useMemo(() => kbSecondaryOptions(activeCategoryItems), [activeCategoryItems]);
  const currentCategoryList = useMemo(
    () => filterKnowledgeBase(activeCategoryItems, filterTitle, filterSpecimenType),
    [activeCategoryItems, filterTitle, filterSpecimenType]
  );

  // Pagination Calculation
  const totalPages = Math.ceil(currentCategoryList.length / pageSize) || 1;
  const effectivePage = clampKbPage(currentPage, currentCategoryList.length, pageSize);
  const paginatedList = useMemo(() => {
    const start = (effectivePage - 1) * pageSize;
    return currentCategoryList.slice(start, start + pageSize);
  }, [currentCategoryList, effectivePage, pageSize]);

  // Query Handler
  const handleQuery = () => {
    setCurrentPage(1);
    triggerAction(`查询知识库 (类型: ${activeCategory}, 关键字: ${filterTitle || '无'}, ${KB_SECONDARY_FILTER_LABEL[activeCategory]}: ${filterSpecimenType || '全部'})`);
  };

  // Switch Category
  const handleSelectCategory = (cat: KBCategory) => {
    setActiveCategory(cat);
    setFilterSpecimenType('');
    setCurrentPage(1);
    triggerAction(`切换知识库分类: ${cat}`);
  };

  // Open Modal for Create
  const handleOpenCreateModal = () => {
    const template = KB_FORM_TEMPLATES[activeCategory];
    setEditingItemId(null);
    setFormCategory(activeCategory);
    setFormAuthor(KB_DEFAULT_AUTHOR);
    setFormTitle(template.title);
    setFormSubText(template.subText);
    setFormUnitOrTube(template.unitOrTube);
    setFormStepsText(template.stepsText);
    setFormPrecautionsText(template.precautionsText);
    setIsEditModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (item: KBItem) => {
    setEditingItemId(item.id);
    setFormCategory(activeCategory);
    setFormTitle(item.title);
    setFormAuthor(item.author || KB_DEFAULT_AUTHOR);
    if (item.category === '采集知识库') {
      setFormSubText(item.specimenType);
      setFormUnitOrTube(item.tubeType);
      setFormStepsText(item.steps ? item.steps.join('\n') : '');
      setFormPrecautionsText(item.precautions ? item.precautions.join('\n') : '');
    } else if (item.category === '检验指标临床知识库') {
      setFormSubText(item.refRange);
      setFormUnitOrTube(item.unit);
      setFormStepsText(item.clinicalSignificance ? item.clinicalSignificance.join('\n') : '');
      setFormPrecautionsText(item.interferingFactors ? item.interferingFactors.join('\n') : '');
    } else if (item.category === '标本不合格拒收标准') {
      setFormSubText(item.specimenType);
      setFormUnitOrTube(item.rejectionReason);
      setFormStepsText(item.handlingProcedure ? item.handlingProcedure.join('\n') : '');
      setFormPrecautionsText(item.preventionAdvice || '');
    } else {
      setFormSubText(item.crisisThreshold);
      setFormUnitOrTube(item.clinicalRisk);
      setFormStepsText(item.actionProtocol ? item.actionProtocol.join('\n') : '');
      setFormPrecautionsText(item.notifiedRole || '');
    }
    setIsEditModalOpen(true);
  };

  // Save Modal Form
  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      alert('请输入标题名称');
      return;
    }

    const stepsArray = formStepsText.split('\n').filter(s => s.trim().length > 0);
    const precautionsArray = formPrecautionsText.split('\n').filter(s => s.trim().length > 0);

    if (activeCategory === '采集知识库') {
      if (editingItemId) {
        setCollectionList(prev =>
          prev.map(i =>
            i.id === editingItemId
              ? {
                  ...i,
                  title: formTitle,
                  specimenType: formSubText,
                  tubeType: formUnitOrTube,
                  steps: stepsArray,
                  precautions: precautionsArray,
                  author: formAuthor,
                  updatedAt: '2026-10-30 11:00',
                }
              : i
          )
        );
      } else {
        const newItem: CollectionKBItem = {
          id: `COL-${Date.now()}`,
          category: '采集知识库',
          title: formTitle,
          specimenType: formSubText || '血液',
          tubeType: formUnitOrTube || '真空采血管',
          storageCondition: '常温2小时内送检',
          steps: stepsArray,
          precautions: precautionsArray,
          author: formAuthor,
          updatedAt: '2026-10-30 11:00',
        };
        setCollectionList(prev => [newItem, ...prev]);
        setSelectedCollectionId(newItem.id);
      }
    } else if (activeCategory === '检验指标临床知识库') {
      if (editingItemId) {
        setIndicatorList(prev =>
          prev.map(i =>
            i.id === editingItemId
              ? {
                  ...i,
                  title: formTitle,
                  refRange: formSubText,
                  unit: formUnitOrTube,
                  clinicalSignificance: stepsArray,
                  interferingFactors: precautionsArray,
                  author: formAuthor,
                  updatedAt: '2026-10-30 11:00',
                }
              : i
          )
        );
      } else {
        const newItem: IndicatorKBItem = {
          id: `IND-${Date.now()}`,
          category: '检验指标临床知识库',
          title: formTitle,
          englishName: 'NEW',
          refRange: formSubText || '参考区间未知',
          unit: formUnitOrTube || 'U/L',
          clinicalSignificance: stepsArray,
          interferingFactors: precautionsArray,
          author: formAuthor,
          updatedAt: '2026-10-30 11:00',
        };
        setIndicatorList(prev => [newItem, ...prev]);
        setSelectedIndicatorId(newItem.id);
      }
    } else if (activeCategory === '标本不合格拒收标准') {
      if (editingItemId) {
        setRejectionList(prev =>
          prev.map(i =>
            i.id === editingItemId
              ? {
                  ...i,
                  title: formTitle,
                  specimenType: formSubText,
                  rejectionReason: formUnitOrTube,
                  handlingProcedure: stepsArray,
                  preventionAdvice: precautionsArray.join('\n'),
                  author: formAuthor,
                  updatedAt: '2026-10-30 11:00',
                }
              : i
          )
        );
      } else {
        const newItem: RejectionKBItem = {
          id: `REJ-${Date.now()}`,
          category: '标本不合格拒收标准',
          title: formTitle,
          specimenType: formSubText || '全血',
          rejectionReason: formUnitOrTube || '待补充拒收原因',
          handlingProcedure: stepsArray,
          preventionAdvice: precautionsArray.join('\n'),
          author: formAuthor,
          updatedAt: '2026-10-30 11:00',
        };
        setRejectionList(prev => [newItem, ...prev]);
        setSelectedRejectionId(newItem.id);
      }
    } else {
      if (editingItemId) {
        setCrisisList(prev =>
          prev.map(i =>
            i.id === editingItemId
              ? {
                  ...i,
                  title: formTitle,
                  crisisThreshold: formSubText,
                  clinicalRisk: formUnitOrTube,
                  actionProtocol: stepsArray,
                  notifiedRole: precautionsArray.join('、') || i.notifiedRole,
                  author: formAuthor,
                  updatedAt: '2026-10-30 11:00',
                }
              : i
          )
        );
      } else {
        const newItem: CrisisGuidelineKBItem = {
          id: `CRI-${Date.now()}`,
          category: '危急值处置指南',
          title: formTitle,
          crisisThreshold: formSubText || '待补充危急界限',
          clinicalRisk: formUnitOrTube || '待补充临床风险',
          actionProtocol: stepsArray,
          notifiedRole: precautionsArray.join('、') || '临床主管医师',
          author: formAuthor,
          updatedAt: '2026-10-30 11:00',
        };
        setCrisisList(prev => [newItem, ...prev]);
        setSelectedCrisisId(newItem.id);
      }
    }

    setIsEditModalOpen(false);
    triggerAction(`保存知识库条目: ${formTitle}`);
  };

  // Delete Confirmation Modal Target
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState<{ id: string; title: string } | null>(null);

  // Delete Item (Triggers Delete Confirmation Modal)
  const handleDeleteItem = (item: KBItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteConfirmTarget({ id: item.id, title: item.title });
  };

  // Get Currently Active Selected Object for Detail Panel
  const activeDetailObject = useMemo(() => {
    if (activeCategory === '采集知识库') {
      return collectionList.find(c => c.id === selectedCollectionId) || collectionList[0];
    } else if (activeCategory === '检验指标临床知识库') {
      return indicatorList.find(i => i.id === selectedIndicatorId) || indicatorList[0];
    } else if (activeCategory === '标本不合格拒收标准') {
      return rejectionList.find(r => r.id === selectedRejectionId) || rejectionList[0];
    } else {
      return crisisList.find(cr => cr.id === selectedCrisisId) || crisisList[0];
    }
  }, [
    activeCategory,
    collectionList,
    indicatorList,
    rejectionList,
    crisisList,
    selectedCollectionId,
    selectedIndicatorId,
    selectedRejectionId,
    selectedCrisisId
  ]);

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 font-sans p-4 overflow-y-auto space-y-4">
      {/* Page Header */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-sky-50 text-sky-600 rounded-lg border border-sky-100">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              知识库管理
              <span className="text-xs font-normal text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
                基础管理
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              汇集临床标本采集规范、检验指标诊断意义、不合格拒收原因与危急值处置标准指南
              <span className="ml-2 text-sky-700 font-medium">
                共 {summary.total} 条 · {summary.authorCount} 位维护人 · 当前分类 {summary.countByCategory[activeCategory]} 条
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleQuery}
            className="flex items-center space-x-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-sm transition"
          >
            <RefreshCw className="w-4 h-4" />
            <span>刷新数据</span>
          </button>
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center space-x-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-md shadow-sm text-sm transition"
          >
            <Plus className="w-4 h-4" />
            <span>新增知识库条目</span>
          </button>
        </div>
      </div>

      {/* Top Filter Bar (Matching user screenshot: 单位名称, 采集方式, 标本类型, 查询, 新增) */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-slate-600 font-medium shrink-0">单位名称</label>
            <select
              value={selectedHospitalUnit}
              onChange={e => setSelectedHospitalUnit(e.target.value)}
              className="border border-slate-300 rounded px-3 py-1.5 bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {KB_HOSPITAL_UNITS.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-slate-600 font-medium shrink-0">
              {activeCategory === '检验指标临床知识库' ? '指标名称' : '采集方式 / 标题'}
            </label>
            <input
              type="text"
              placeholder="请输入搜索名称..."
              value={filterTitle}
              onChange={e => { setFilterTitle(e.target.value); setCurrentPage(1); }}
              onKeyDown={e => e.key === 'Enter' && handleQuery()}
              className="border border-slate-300 rounded px-3 py-1.5 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-slate-600 font-medium shrink-0">{KB_SECONDARY_FILTER_LABEL[activeCategory]}</label>
            <select
              value={filterSpecimenType}
              onChange={e => { setFilterSpecimenType(e.target.value); setCurrentPage(1); }}
              className="border border-slate-300 rounded px-3 py-1.5 bg-white text-slate-800 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="">全部（{activeCategoryItems.length} 条）</option>
              {secondaryOptions.map(option => (
                <option key={option.name} value={option.name}>
                  {option.name}（{option.count} 条）
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleQuery}
            className="flex items-center space-x-1 px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium transition"
          >
            <Search className="w-4 h-4" />
            <span>查询</span>
          </button>
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center space-x-1 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-medium transition"
          >
            <Plus className="w-4 h-4" />
            <span>新增</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Layout: Left Category Nav + Middle Table + Right Detail View */}
      <div className="grid grid-cols-12 gap-4 flex-1">
        {/* LEFT COLUMN: 知识库类型 (Matching user screenshot) */}
        <div className="col-span-12 md:col-span-3 bg-white rounded-lg shadow-sm border border-slate-200 p-3 flex flex-col space-y-3">
          <div className="border-b border-slate-200 pb-2">
            <h2 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-sky-600" />
              知识库类型
            </h2>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="输入名称过滤..."
              value={categoryFilterText}
              onChange={e => setCategoryFilterText(e.target.value)}
              className="w-full border border-slate-300 rounded pl-3 pr-8 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5" />
          </div>

          <div className="space-y-1 overflow-y-auto flex-1">
            {filteredCategories.map(cat => (
              <button
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  activeCategory === cat
                    ? 'bg-sky-600 text-white font-bold shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{cat}</span>
                <span className="flex items-center gap-1">
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    activeCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {summary.countByCategory[cat]} 条
                  </span>
                  {activeCategory === cat && <ChevronRight className="w-4 h-4" />}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* MIDDLE & RIGHT AREA */}
        <div className="col-span-12 md:col-span-9 grid grid-cols-12 gap-4">
          {/* Middle: Knowledge Table (10 per page pagination) */}
          <div className="col-span-12 lg:col-span-7 bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Table2 className="w-4 h-4 text-sky-600" />
                {activeCategory}列表
              </span>
              <span>共找到 {currentCategoryList.length} 条知识记录</span>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    {activeCategory === '采集知识库' && (
                      <>
                        <th className="py-2.5 px-3">采集方式</th>
                        <th className="py-2.5 px-3">标本类型</th>
                        <th className="py-2.5 px-3">维护人</th>
                        <th className="py-2.5 px-3 text-right">操作</th>
                      </>
                    )}
                    {activeCategory === '检验指标临床知识库' && (
                      <>
                        <th className="py-2.5 px-3">指标名称</th>
                        <th className="py-2.5 px-3">参考区间</th>
                        <th className="py-2.5 px-3">维护人</th>
                        <th className="py-2.5 px-3 text-right">操作</th>
                      </>
                    )}
                    {activeCategory === '标本不合格拒收标准' && (
                      <>
                        <th className="py-2.5 px-3">拒收类型</th>
                        <th className="py-2.5 px-3">适用标本</th>
                        <th className="py-2.5 px-3">维护人</th>
                        <th className="py-2.5 px-3 text-right">操作</th>
                      </>
                    )}
                    {activeCategory === '危急值处置指南' && (
                      <>
                        <th className="py-2.5 px-3">危急值项目</th>
                        <th className="py-2.5 px-3">危急界限</th>
                        <th className="py-2.5 px-3">维护人</th>
                        <th className="py-2.5 px-3 text-right">操作</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {paginatedList.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-12 text-slate-400">
                        暂无相关知识库记录
                      </td>
                    </tr>
                  ) : (
                    paginatedList.map(item => {
                      const isSelected =
                        (activeCategory === '采集知识库' && item.id === selectedCollectionId) ||
                        (activeCategory === '检验指标临床知识库' && item.id === selectedIndicatorId) ||
                        (activeCategory === '标本不合格拒收标准' && item.id === selectedRejectionId) ||
                        (activeCategory === '危急值处置指南' && item.id === selectedCrisisId);

                      return (
                        <tr
                          key={item.id}
                          onClick={() => {
                            if (activeCategory === '采集知识库') setSelectedCollectionId(item.id);
                            else if (activeCategory === '检验指标临床知识库') setSelectedIndicatorId(item.id);
                            else if (activeCategory === '标本不合格拒收标准') setSelectedRejectionId(item.id);
                            else if (activeCategory === '危急值处置指南') setSelectedCrisisId(item.id);
                          }}
                          className={`hover:bg-sky-50/60 cursor-pointer transition-colors ${
                            isSelected ? 'bg-sky-50 font-medium' : ''
                          }`}
                        >
                          <td className="py-3 px-3 font-semibold text-slate-900">
                            <div className="flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              <span>{item.title}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-slate-600 font-mono">
                            {item.category === '检验指标临床知识库'
                              ? item.refRange
                              : item.category === '危急值处置指南'
                                ? item.crisisThreshold
                                : item.specimenType}
                          </td>
                          <td className="py-3 px-3 text-slate-700 font-medium">{item.author || KB_DEFAULT_AUTHOR}</td>
                          <td className="py-3 px-3 text-right space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenEditModal(item);
                              }}
                              className="text-sky-600 hover:text-sky-800 font-medium"
                            >
                              编辑
                            </button>
                            <button
                              onClick={(e) => handleDeleteItem(item, e)}
                              className="text-rose-600 hover:text-rose-800 font-medium"
                            >
                              删除
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Bar (Requirement: "一页帮我显示10条数据") */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <div className="font-semibold text-sky-700">
                合计: {currentCategoryList.length} 条 (第 {effectivePage}/{totalPages} 页，每页 {pageSize} 条)
              </div>

              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={effectivePage === 1}
                  className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-2 py-1 border rounded text-xs font-medium ${
                      effectivePage === page
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={effectivePage === totalPages}
                  className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-40"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Detail Content Card (Matching screenshot: 采集步骤 & 注意事项 / 诊断意义) */}
          <div className="col-span-12 lg:col-span-5 bg-white rounded-lg shadow-sm border border-slate-200 p-4 flex flex-col space-y-4">
            {!activeDetailObject ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                请在左侧列表中点击选择查看详情
              </div>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      {activeDetailObject.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      责任编辑: <strong className="text-slate-800">{activeDetailObject.author || KB_DEFAULT_AUTHOR}</strong> | 更新于: {activeDetailObject.updatedAt || '2026-10-30'}
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenEditModal(activeDetailObject)}
                    className="px-3 py-1 bg-sky-50 text-sky-700 hover:bg-sky-100 rounded border border-sky-200 text-xs font-medium"
                  >
                    编辑条目
                  </button>
                </div>

                {/* Content Render for 采集知识库 */}
                {activeCategory === '采集知识库' && (() => {
                  const item = activeDetailObject as CollectionKBItem;
                  return (
                    <div className="space-y-4 text-xs overflow-y-auto max-h-[500px] pr-1">
                      <div className="bg-sky-50 border border-sky-100 rounded-lg p-3 space-y-1">
                        <div><span className="font-bold text-slate-700">标本类型：</span>{item.specimenType}</div>
                        <div><span className="font-bold text-slate-700">容器规格：</span>{item.tubeType}</div>
                        <div><span className="font-bold text-slate-700">保存送检：</span>{item.storageCondition}</div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 border-l-4 border-sky-600 pl-2">
                          采集步骤
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 leading-relaxed text-slate-700">
                          {item.steps?.map((step: string, idx: number) => (
                            <div key={idx} className="flex gap-1.5">
                              <span className="shrink-0">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 border-l-4 border-amber-500 pl-2">
                          注意事项
                        </h4>
                        <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200/60 space-y-1.5 leading-relaxed text-slate-700">
                          {item.precautions?.map((p: string, idx: number) => (
                            <div key={idx}>{p}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Content Render for 检验指标临床知识库 */}
                {activeCategory === '检验指标临床知识库' && (() => {
                  const item = activeDetailObject as IndicatorKBItem;
                  return (
                    <div className="space-y-4 text-xs overflow-y-auto max-h-[500px] pr-1">
                      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 space-y-1">
                        <div><span className="font-bold text-slate-700">英文简称：</span>{item.englishName}</div>
                        <div><span className="font-bold text-slate-700">参考区间：</span><strong className="text-indigo-700">{item.refRange}</strong></div>
                        <div><span className="font-bold text-slate-700">检测单位：</span>{item.unit}</div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-indigo-600 pl-2">
                          临床诊断意义
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-slate-700">
                          {item.clinicalSignificance?.map((s: string, idx: number) => (
                            <div key={idx}>{s}</div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-rose-500 pl-2">
                          影响 / 干扰因素
                        </h4>
                        <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-200/60 space-y-1.5 text-slate-700">
                          {item.interferingFactors?.map((f: string, idx: number) => (
                            <div key={idx}>{f}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Content Render for 标本不合格拒收标准 */}
                {activeCategory === '标本不合格拒收标准' && (() => {
                  const item = activeDetailObject as RejectionKBItem;
                  return (
                    <div className="space-y-4 text-xs overflow-y-auto max-h-[500px] pr-1">
                      <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 space-y-1">
                        <div><span className="font-bold text-slate-700">适用标本：</span>{item.specimenType}</div>
                        <div><span className="font-bold text-slate-700">拒收分析：</span>{item.rejectionReason}</div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-rose-600 pl-2">
                          处理流程与沟通要求
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-slate-700">
                          {item.handlingProcedure?.map((proc: string, idx: number) => (
                            <div key={idx}>{proc}</div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-emerald-500 pl-2">
                          预防改善建议
                        </h4>
                        <div className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-200/60 p-3 text-slate-700">
                          {item.preventionAdvice}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Content Render for 危急值处置指南 */}
                {activeCategory === '危急值处置指南' && (() => {
                  const item = activeDetailObject as CrisisGuidelineKBItem;
                  return (
                    <div className="space-y-4 text-xs overflow-y-auto max-h-[500px] pr-1">
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-1">
                        <div><span className="font-bold text-slate-700">危急界限：</span><strong className="text-rose-700">{item.crisisThreshold}</strong></div>
                        <div><span className="font-bold text-slate-700">通知角色：</span>{item.notifiedRole}</div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-amber-600 pl-2">
                          临床风险与危害
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-700">
                          {item.clinicalRisk}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-slate-800 text-sm border-l-4 border-blue-600 pl-2">
                          紧急处置标准流程 (SOP)
                        </h4>
                        <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-200/60 space-y-1.5 text-slate-700">
                          {item.actionProtocol?.map((act: string, idx: number) => (
                            <div key={idx}>{act}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">
                {editingItemId ? `编辑 ${formCategory} 条目` : `新增 ${formCategory} 条目`}
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">条目名称 / 标题 *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 font-bold text-slate-900 focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    {formCategory === '检验指标临床知识库' ? '参考区间' : '标本类型/危急界限'}
                  </label>
                  <input
                    type="text"
                    value={formSubText}
                    onChange={e => setFormSubText(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    {formCategory === '检验指标临床知识库' ? '单位' : '试管/容器/分析'}
                  </label>
                  <input
                    type="text"
                    value={formUnitOrTube}
                    onChange={e => setFormUnitOrTube(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-1.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  {formCategory === '采集知识库' ? '采集步骤 (每行一条)' : '临床诊断意义 / 处理流程 (每行一条)'}
                </label>
                <textarea
                  rows={4}
                  value={formStepsText}
                  onChange={e => setFormStepsText(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">
                  {formCategory === '采集知识库' ? '注意事项 (每行一条)' : '干扰因素 / 改进建议 (每行一条)'}
                </label>
                <textarea
                  rows={3}
                  value={formPrecautionsText}
                  onChange={e => setFormPrecautionsText(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">责任编辑 / 审核人 *</label>
                <input
                  type="text"
                  required
                  value={formAuthor}
                  onChange={e => setFormAuthor(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 font-bold"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-xs"
                >
                  保存条目
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="p-4 bg-rose-600 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                删除知识库条目确认
              </h3>
              <button onClick={() => setDeleteConfirmTarget(null)} className="text-rose-200 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-full shrink-0 mt-0.5">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <p className="leading-relaxed">
                  您确定要彻底删除知识库条目 <strong className="text-slate-900 font-bold">“{deleteConfirmTarget.title}”</strong> 吗？
                  <span className="block text-rose-600 mt-1 font-medium">此操作不可撤销，删除后该知识库数据将无法恢复。</span>
                </p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-2">
              <button
                onClick={() => setDeleteConfirmTarget(null)}
                className="px-3.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded text-xs font-medium transition"
              >
                取消
              </button>
              <button
                onClick={() => {
                  const id = deleteConfirmTarget.id;
                  if (activeCategory === '采集知识库') setCollectionList(prev => prev.filter(i => i.id !== id));
                  else if (activeCategory === '检验指标临床知识库') setIndicatorList(prev => prev.filter(i => i.id !== id));
                  else if (activeCategory === '标本不合格拒收标准') setRejectionList(prev => prev.filter(i => i.id !== id));
                  else if (activeCategory === '危急值处置指南') setCrisisList(prev => prev.filter(i => i.id !== id));
                  triggerAction(`彻底删除知识库条目: ${deleteConfirmTarget.title}`);
                  setDeleteConfirmTarget(null);
                }}
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded text-xs font-bold shadow-xs transition"
              >
                确定删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
