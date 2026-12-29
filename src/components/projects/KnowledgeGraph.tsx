"use client";

import { portfolioOrigin } from "@/lib/siteOrigin";
import dynamic from "next/dynamic";
import { useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { projects, isInteractiveProject } from "@/data/projects";
import { portfolioKnowledgeGraph } from "@/data/profileKnowledgeGraph";
import { getDocumentLibrary, getProfileSourceHref } from "@/data/documents";
import { KnowledgeGraphIndex, graphNodeHref, knowledgeTopics, type KnowledgeNode } from "@/data/knowledgeGraph";
import { clamp, initialGraphCamera, layoutKnowledgeGraph, layoutKnowledgeFocus, fitKnowledgeCamera, dragKnowledgeCamera, interpolateKnowledgeScene, pickKnowledgeNode, projectKnowledgePoint, visibleKnowledgeNodes, type KnowledgeScene, type GraphCamera, type ProjectedNode } from "@/lib/knowledgeGraphMath";
import { type Locale } from "@/lib/i18n";
import { getProjectText } from "@/lib/projectNarrative";
import { getProfileText } from "@/lib/profileCopy";
import { knowledgeRelationLabel, knowledgeGraphExtensionCopy } from "@/lib/knowledgeGraphRelations";
import { resolveProjectActivity } from "@/lib/projectActivity";
import styles from "./KnowledgeGraph.module.css";
import { ProjectWindowContext } from "./ProjectWindowContext";

const CatalogueAnalysis = dynamic(() => import("./PortfolioMap"), { loading: () => <p style={{ padding: 18 }}>…</p> });

const graph = portfolioKnowledgeGraph;
const positions = layoutKnowledgeGraph(graph);
const graphIndex = new KnowledgeGraphIndex(graph);
const nodeById = graphIndex.nodes;
const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
const canvasColours: Record<string, string> = {
  "reinforcement-learning": "#6f8c9b", "scientific-ml": "#91849f", chemistry: "#aa916d", decisions: "#7c998c",
  products: "#ab8994", infrastructure: "#929baa", "data-science": "#a39e70", "human-systems": "#ad907c",
};
const canvasColour = (node: KnowledgeNode) => node.kind === "experience" || node.kind === "education" ? "#ffffff" : canvasColours[node.topic] ?? "#aaaaaa";
const kindLabels = { topic: "Subject", method: "Method", project: "Project", experience: "Work experience", education: "Education", skill: "Skill", document: "Document" };
const searchAliases: Record<string, string> = { "topic:reinforcement-learning": "RL agent reinforcement 强化学习 強化學習", "method:fourier-operators": "FNO Fourier neural operator spectral 傅里叶 神经算子 傅立葉 神經算子", "method:graph-networks": "GNN graph neural network 图神经网络 圖神經網路", "method:language-models": "LLM SFT DPO LoRA post-training 大语言模型 大語言模型", "method:inverse-problems": "MRI image reconstruction 磁共振 图像重建 磁振 影像重建", "experience:imperial": "IX I-X Imperial College London MSc 帝国理工 帝國理工", "experience:pfizer": "Pfizer 辉瑞 輝瑞", "document:growmat-showcase": "GROWMAT showcase capacity workload PDF 辉瑞 輝瑞" };
const graphTranslations: Record<string, string> = {
  "Open project": "打开项目",
  "Compare projects": "比较项目", "Explore dates, tools and model families": "探索日期、工具与模型系列", "3D view": "三维视图", "2D view": "二维视图", "Projection": "投影视图", "Drag to rotate. Shift-drag to pan. Use + / − to zoom. All connections are also available in the list.": "拖动旋转，按住 Shift 拖动平移。使用 + / − 缩放，也可以通过列表探索全部关联。", "Open GROWMAT showcase PDF": "打开 GROWMAT 展示 PDF", "Project graph": "项目关系图", "PROJECTS · IDEAS · EXPERIENCE": "项目 · 知识 · 经历", "Follow the connections.": "沿着关联探索。",
  "Pick a subject or date, then click through to a project. Each one has a write-up or demo.": "选择一个主题或日期，再点击相关项目。每个项目都有介绍或演示。",
  "Find a subject, project or experience": "查找主题、项目或经历", "Try Fourier, chemistry, Pfizer…": "试试傅里叶、化学、辉瑞…", "Search results": "搜索结果", "matches": "个结果",
  "All work": "全部项目", "Subject": "主题", "Method": "方法", "Project": "项目", "Education": "教育", "Work & education": "工作与教育", "Reinforcement learning": "强化学习", "Scientific ML": "科学机器学习", "Chemistry": "化学", "Decision systems": "决策系统", "Products & tools": "产品与工具", "Computing & systems": "计算与系统", "Data & evaluation": "数据与评估", "People & organisations": "人与组织",
  "Explore a subject": "探索主题", "Exploration path": "探索路径", "Map controls": "关系图控制", "Zoom out": "缩小", "Zoom in": "放大", "Fit view": "适应视图", "Show all work": "显示全部项目", "Focus connections": "聚焦关联", "visible nodes": "个可见节点",
  "Drag to pan. Use + / − to zoom. All connections are also available in the list.": "拖动平移，使用 + / − 缩放。也可以通过列表探索全部关联。",
  "Topics": "主题", "Projects": "项目", "Methods": "方法", "Selected node": "已选节点", "Open interactive demo": "打开互动演示", "Read project": "阅读项目", "About this project": "项目详情", "Open education record": "打开教育记录", "Open experience record": "打开经历记录",
  "Projects to explore": "探索相关项目", "Related subjects": "相关主题", "Methods in this work": "项目中的方法", "Why these connections?": "这些关联的依据是什么？", "Copy a link to this node": "复制此节点链接", "Link copied": "链接已复制",
  "Browse connections": "浏览关联", "Browse subjects": "浏览主题", "Show more connections": "显示更多关联", "Browse all connections": "浏览全部关联", "Try a broader subject such as chemistry, learning or computing.": "试试更广泛的主题，例如化学、学习或计算。",
  "A few starting points": "从这里开始", "Explore scientific ML": "探索科学机器学习", "Fourier operators, imaging and microrobots": "傅里叶算子、成像与微型机器人", "Follow the Imperial work": "探索帝国理工项目", "Coursework, research and experiments": "课程、研究与实验", "Start from experience": "从工作经历出发", "Pfizer → GROWMAT → workload planning": "辉瑞 → GROWMAT → 工作负荷规划",
  "Select a node to read about it and see related projects.": "选择一个节点，阅读介绍并查看相关项目。", "subjects": "个主题", "projects": "个项目", "contexts": "段工作与教育经历",
  "Projects along the timeline": "时间线上的项目", "Expand the timeline": "展开时间线", "Open CV record": "打开履历记录", "View in graph": "在关系图中查看", "Topic links describe shared ideas. Timeline links explain where the work belongs.": "主题关联展现共同的知识；时间线关联说明项目所属的经历。", "Export graph data": "导出关系图数据",
  "Explores this subject": "探索此主题", "Uses this method": "使用此方法", "Part of this subject": "属于此主题", "Developed in this context": "在此经历中开展", "Related research context": "相关研究背景", "Project in this subject": "此主题下的项目", "Project using this method": "使用此方法的项目", "Method in this subject": "此主题中的方法", "Project from this experience": "此经历中的项目",
};


// Curated separately: character conversion cannot resolve terms such as
// 關係圖 / 傅立葉 or provide natural Traditional Chinese interface wording.
const traditionalGraphTranslations: Record<string, string> = {
  "Open project": "開啟專案",
  "Compare projects": "比較專案", "Explore dates, tools and model families": "探索日期、工具與模型系列", "3D view": "三維檢視", "2D view": "二維檢視", "Projection": "投影檢視", "Drag to rotate. Shift-drag to pan. Use + / − to zoom. All connections are also available in the list.": "拖曳旋轉，按住 Shift 拖曳平移。使用 + / − 縮放，也可以透過清單探索全部關聯。", "Open GROWMAT showcase PDF": "開啟 GROWMAT 展示 PDF", "Project graph": "專案關係圖", "PROJECTS · IDEAS · EXPERIENCE": "專案 · 知識 · 經歷", "Follow the connections.": "沿著關聯探索。",
  "Pick a subject or date, then click through to a project. Each one has a write-up or demo.": "選擇一個主題或日期，再點擊相關專案。每個專案都有介紹或展示。",
  "Find a subject, project or experience": "尋找主題、專案或經歷", "Try Fourier, chemistry, Pfizer…": "試試傅立葉、化學、輝瑞…", "Search results": "搜尋結果", "matches": "個結果",
  "All work": "全部專案", "Subject": "主題", "Method": "方法", "Project": "專案", "Education": "教育", "Work & education": "工作與教育", "Reinforcement learning": "強化學習", "Scientific ML": "科學機器學習", "Chemistry": "化學", "Decision systems": "決策系統", "Products & tools": "產品與工具", "Computing & systems": "計算與系統", "Data & evaluation": "資料與評估", "People & organisations": "人與組織",
  "Explore a subject": "探索主題", "Exploration path": "探索路徑", "Map controls": "關係圖控制", "Zoom out": "縮小", "Zoom in": "放大", "Fit view": "符合檢視範圍", "Show all work": "顯示全部專案", "Focus connections": "聚焦關聯", "visible nodes": "個可見節點",
  "Drag to pan. Use + / − to zoom. All connections are also available in the list.": "拖曳平移，使用 + / − 縮放。也可以透過清單探索全部關聯。",
  "Topics": "主題", "Projects": "專案", "Methods": "方法", "Selected node": "已選節點", "Open interactive demo": "開啟互動示範", "Read project": "閱讀專案", "About this project": "專案詳情", "Open education record": "開啟教育記錄", "Open experience record": "開啟經歷記錄",
  "Projects to explore": "探索相關專案", "Related subjects": "相關主題", "Methods in this work": "專案中的方法", "Why these connections?": "這些關聯的依據是什麼？", "Copy a link to this node": "複製此節點連結", "Link copied": "連結已複製",
  "Browse connections": "瀏覽關聯", "Browse subjects": "瀏覽主題", "Show more connections": "顯示更多關聯", "Browse all connections": "瀏覽全部關聯", "Try a broader subject such as chemistry, learning or computing.": "試試更廣泛的主題，例如化學、學習或計算。",
  "A few starting points": "從這裡開始", "Explore scientific ML": "探索科學機器學習", "Fourier operators, imaging and microrobots": "傅立葉算子、成像與微型機器人", "Follow the Imperial work": "探索帝國理工專案", "Coursework, research and experiments": "課程、研究與實驗", "Start from experience": "從工作經歷出發", "Pfizer → GROWMAT → workload planning": "輝瑞 → GROWMAT → 工作負荷規劃",
  "Select a node to read about it and see related projects.": "選擇一個節點，閱讀介紹並查看相關專案。", "subjects": "個主題", "projects": "個專案", "contexts": "段工作與教育經歷",
  "Projects along the timeline": "時間軸上的專案", "Expand the timeline": "展開時間軸", "Open CV record": "開啟履歷記錄", "View in graph": "在關係圖中查看", "Topic links describe shared ideas. Timeline links explain where the work belongs.": "主題關聯呈現共同的知識；時間軸關聯說明專案所屬的經歷。", "Export graph data": "匯出關係圖資料",
  "Explores this subject": "探索此主題", "Uses this method": "使用此方法", "Part of this subject": "屬於此主題", "Developed in this context": "在此經歷中開展", "Related research context": "相關研究背景", "Project in this subject": "此主題下的專案", "Project using this method": "使用此方法的專案", "Method in this subject": "此主題中的方法", "Project from this experience": "此經歷中的專案",
};

// Graph concepts are independent of catalogue prose and have their own reviewed copy.
const graphMetadataTranslations: Record<string, readonly [string, string]> = {
  "Independent": ["独立实践", "獨立實踐"],
  "Projects on agents that learn from feedback, including bandits, value updates, policy evaluation and language-model post-training.": [
    "这些项目研究智能体如何从反馈中学习，包括多臂老虎机、价值更新、策略评估和语言模型后训练。",
    "這些專案研究代理如何從回饋中學習，包括多臂老虎機、價值更新、策略評估和語言模型後訓練。"
  ],
  "Scientific machine learning": [
    "科学机器学习",
    "科學機器學習"
  ],
  "My work here uses machine learning with flow fields, medical images and microrobot microscopy. I show the models and how I assessed them.": [
    "我用机器学习处理流场、医学影像和微型机器人显微图像。这些项目也说明了我如何评估模型。",
    "我用機器學習處理流場、醫學影像和微型機器人的顯微影像。這些專案也說明了我如何評估模型。"
  ],
  "Chemistry & molecular science": [
    "化学与分子科学",
    "化學與分子科學"
  ],
  "I have worked with rotational spectra, fluid equations and orbital calculations. The projects show the measurements and assumptions behind each result.": [
    "我做过转动光谱、流体方程和轨道计算方面的工作。这些项目展示了各项结果所依据的测量与假设。",
    "我做過轉動光譜、流體方程和軌域計算方面的工作。這些專案展示了各項結果所依據的測量與假設。"
  ],
  "How do brokers choose which insurers to approach? When should a model hand a decision to a person? These projects explore both questions, alongside causal analysis.": [
    "经纪人如何选择要联系的保险公司？模型应在何时把判断交给人？这些项目探讨这两个问题，也涉及因果分析。",
    "經紀人如何選擇要聯絡的保險公司？模型應在何時把判斷交給人？這些專案探討這兩個問題，也涉及因果分析。"
  ],
  "Apps for planning, learning and everyday tasks. Each project explains the data and rules behind the screen.": [
    "用于规划、学习和日常事务的应用。每个项目都会说明界面背后的数据和规则。",
    "用於規劃、學習和日常事務的應用程式。每個專案都會說明介面背後的資料和規則。"
  ],
  "Computing & infrastructure": [
    "计算与基础设施",
    "計算與基礎設施"
  ],
  "GPU setups, containers, local storage and backups that keep the work running.": [
    "让项目持续运行的 GPU 配置、容器、本地存储和备份。",
    "讓專案持續運作的 GPU 設定、容器、本機儲存和備份。"
  ],
  "Data & model evaluation": [
    "数据与模型评估",
    "資料與模型評估"
  ],
  "These projects check model results against data splits, leakage, calibration, regularisation and error measures.": [
    "这些项目检查模型结果所依赖的数据划分、数据泄漏、校准、正则化和误差指标。",
    "這些專案檢查模型結果所依賴的資料劃分、資料洩漏、校準、正則化和誤差指標。"
  ],
  "People, organisations & AI": [
    "人与组织及人工智能",
    "人與組織及人工智慧"
  ],
  "Projects about the people and organisations using technical systems: research ethics, capacity planning, product ownership and human review.": [
    "这些项目关注使用技术系统的人与组织，包括研究伦理、产能规划、产品管理和人工审阅。",
    "這些專案關注使用技術系統的人與組織，包括研究倫理、產能規劃、產品管理和人工審閱。"
  ],
  "Values & policies": [
    "价值函数与策略",
    "價值函數與策略"
  ],
  "Estimate future return, choose actions and inspect the update rule that changes an agent’s behaviour.": [
    "估计未来回报，选择行动，并检查改变智能体行为的更新规则。",
    "估計未來回報，選擇行動，並檢查改變智慧代理行為的更新規則。"
  ],
  "Exploration & bandits": [
    "探索与多臂老虎机",
    "探索與多臂老虎機"
  ],
  "A bandit algorithm chooses when to try an unfamiliar option and when to repeat one that has worked well.": [
    "多臂老虎机算法在尝试新选项和重复选择以往表现好的选项之间作出取舍。",
    "多臂老虎機演算法會在嘗試新選項和重複選擇過去表現好的選項之間做取捨。"
  ],
  "Language-model training": [
    "语言模型训练",
    "語言模型訓練"
  ],
  "Inspect supervised adaptation, low-rank updates, preference objectives and the answers generated by a trained model.": [
    "查看监督适配、低秩更新、偏好目标，以及训练后模型生成的回答。",
    "查看監督適配、低秩更新、偏好目標，以及訓練後模型產生的回答。"
  ],
  "Language-model applications": [
    "语言模型应用",
    "語言模型應用"
  ],
  "Language models can extract details from applications or insurance documents and point readers to the relevant passages.": [
    "语言模型可以从求职申请或保险文件中提取细节，并指出相关段落。",
    "語言模型可以從求職申請或保險文件中擷取細節，並指出相關段落。"
  ],
  "Text processing & matching": [
    "文本处理与匹配",
    "文字處理與匹配"
  ],
  "Extract terms, compare documents and connect relevant language with explicit rules.": [
    "提取词语、比较文档，并通过明确规则关联相关语言内容。",
    "擷取詞語、比較文件，並透過明確規則關聯相關語言內容。"
  ],
  "Fourier operators": [
    "傅里叶算子",
    "傅立葉算子"
  ],
  "Transform a field into frequency components, learn spectral interactions and reconstruct a prediction in physical space.": [
    "将物理场变换为频率分量，学习频谱交互，再重建物理空间中的预测。",
    "將物理場轉換為頻率分量，學習頻譜互動，再重建物理空間中的預測。"
  ],
  "Graph message passing": [
    "图消息传递",
    "圖訊息傳遞"
  ],
  "Compute local messages between connected nodes and aggregate them to update a field on a mesh.": [
    "计算相连节点之间的局部消息，并汇总这些消息以更新网格上的物理场。",
    "計算相連節點之間的局部訊息，並彙整這些訊息以更新網格上的物理場。"
  ],
  "Imaging & inverse problems": [
    "成像与逆问题",
    "成像與逆問題"
  ],
  "Recover an image or latent physical property from indirect, incomplete or noisy measurements.": [
    "从间接、不完整或含噪测量中，恢复图像或潜在物理性质。",
    "從間接、不完整或含雜訊測量中，還原影像或潛在物理性質。"
  ],
  "Robotics & perception": [
    "机器人与感知",
    "機器人與感知"
  ],
  "Connect sensed observations, geometric state and a physical system’s motion.": [
    "连接传感观测、几何状态与物理系统的运动。",
    "連結感測觀測、幾何狀態與物理系統的運動。"
  ],
  "Uncertainty & calibration": [
    "不确定性与校准",
    "不確定性與校準"
  ],
  "Compare confidence with observed outcomes and study how uncertainty changes a decision.": [
    "比较置信度与实际观测结果，并研究不确定性如何改变决策。",
    "比較信心度與實際觀測結果，並研究不確定性如何改變決策。"
  ],
  "Splits, metrics & leakage": [
    "数据划分、指标与泄漏",
    "資料劃分、指標與洩漏"
  ],
  "Track which observations trained a model, which evaluated it and what each metric actually measures.": [
    "追踪哪些观测用于训练、哪些用于评估，以及每项指标实际衡量什么。",
    "追蹤哪些觀測用於訓練、哪些用於評估，以及每項指標實際衡量什麼。"
  ],
  "Regularisation & optimisation": [
    "正则化与优化",
    "正則化與最佳化"
  ],
  "Control a model’s fit through penalties, optimisation choices and the trade-off between training error and generalisation.": [
    "通过惩罚项、优化方法，以及训练误差与泛化之间的权衡，控制模型拟合。",
    "透過懲罰項、最佳化方法，以及訓練誤差與泛化之間的取捨，控制模型擬合。"
  ],
  "Causal & counterfactual reasoning": [
    "因果与反事实推理",
    "因果與反事實推理"
  ],
  "Separate associations from effects and evaluate alternative decisions using explicitly stated assumptions.": [
    "区分关联与因果效应，并在明确假设下评估其他决策。",
    "區分關聯與因果效應，並在明確假設下評估其他決策。"
  ],
  "Human review & deferral": [
    "人工审阅与模型转交",
    "人工審閱與模型轉交"
  ],
  "A model can pass a difficult case to a reviewer. The projects explore which cases to refer and what the reviewer needs to see.": [
    "模型可以把难以判断的个案交给人处理。这些项目探讨哪些个案需要转交，以及审核人员需要看到哪些信息。",
    "模型可以把難以判斷的個案交由人員處理。這些專案探討哪些個案需要轉交，以及審查人員需要看到哪些資訊。"
  ],
  "Connect measured frequencies and intensities to molecular structure through prediction, matching and visual analysis.": [
    "通过预测、匹配和可视化分析，将测量频率及强度与分子结构联系起来。",
    "透過預測、匹配和視覺化分析，將測量頻率及強度與分子結構聯繫起來。"
  ],
  "Thermodynamics": [
    "热力学",
    "熱力學"
  ],
  "Calculate bulk properties and phase equilibria from molecular models and measured material properties.": [
    "根据分子模型和实测材料性质，计算宏观性质与相平衡。",
    "根據分子模型和實測材料性質，計算巨觀性質與相平衡。"
  ],
  "Quantum & molecular simulation": [
    "量子与分子模拟",
    "量子與分子模擬"
  ],
  "Explore wavefunctions, molecular motion and numerical experiments that connect microscopic structure to observable behaviour.": [
    "探索波函数、分子运动与数值实验，将微观结构联系到可观测行为。",
    "探索波函數、分子運動與數值實驗，將微觀結構聯繫到可觀測行為。"
  ],
  "Local data & persistence": [
    "本地数据与持久化",
    "本機資料與持續儲存"
  ],
  "Keep a useful record across interactions, reconcile overlapping inputs and make the resulting state inspectable.": [
    "在交互之间保留有用记录，协调重叠输入，并让最终状态可以检查。",
    "在互動之間保留有用記錄，協調重疊輸入，並讓最終狀態可以檢查。"
  ],
  "Scheduling & allocation": [
    "排程与分配",
    "排程與分配"
  ],
  "Allocate people, time or capacity under explicit constraints, then examine conflicts and overrides.": [
    "在明确约束下分配人员、时间或产能，再检查冲突与人工调整。",
    "在明確約束下分配人員、時間或產能，再檢查衝突與人工調整。"
  ],
  "Learning tools": [
    "学习工具",
    "學習工具"
  ],
  "Turn a curriculum or technical idea into something a learner can practise, inspect and revisit.": [
    "将课程或技术概念转化为学习者可以练习、检查和复习的内容。",
    "將課程或技術概念轉化為學習者可以練習、檢查和複習的內容。"
  ],
  "Infrastructure & recovery": [
    "基础设施与恢复",
    "基礎設施與復原"
  ],
  "Trace service dependencies and examine how failures affect backups, storage and recovery.": [
    "梳理服务依赖关系，看看故障会如何影响备份、存储和恢复。",
    "梳理服務相依關係，看看故障會如何影響備份、儲存與復原。"
  ],
  "GPU & accelerator setup": [
    "GPU 与加速器配置",
    "GPU 與加速器設定"
  ],
  "Set up drivers, containers and scientific packages, then check whether the software can see the expected device.": [
    "配置驱动程序、容器和科学计算软件包，再检查软件能否识别预期的设备。",
    "設定驅動程式、容器與科學運算套件，再檢查軟體能否辨識預期的裝置。"
  ],
  "Innovation & venture design": [
    "创新与创业设计",
    "創新與創業設計"
  ],
  "For a new product, who would use it, who controls the budget and what would it take to introduce it?": [
    "一款新产品会由谁使用、谁掌管预算、引入它需要哪些条件？",
    "一款新產品會由誰使用、誰掌管預算、導入它需要哪些條件？"
  ],
  "Ethics & governance": [
    "伦理与治理",
    "倫理與治理"
  ],
  "Examine affected people, responsibilities, uncertainty and oversight when a technical system is introduced.": [
    "在引入技术系统时，审视受影响的人、责任、不确定性与监督。",
    "在引入技術系統時，審視受影響的人、責任、不確定性與監督。"
  ]
};

function translateGraph(locale: Locale, source: string) {
  if (source === "Samuel Zhang — Applied AI CV") return getDocumentLibrary(locale).find(document => document.id === "ai-cv")!.title;
  if (locale.startsWith("zh-") && knowledgeGraphExtensionCopy[source]) return knowledgeGraphExtensionCopy[source][locale === "zh-CN" ? 0 : 1];
  if (locale === "zh-CN" && graphMetadataTranslations[source]) return graphMetadataTranslations[source][0];
  if (locale === "zh-TW" && graphMetadataTranslations[source]) return graphMetadataTranslations[source][1];
  const translated = graphTranslations[source];
  if (locale === "zh-CN" && translated) return translated;
  if (locale === "zh-TW" && traditionalGraphTranslations[source]) return traditionalGraphTranslations[source];
  const profileText = getProfileText(locale, source);
  if (profileText !== source) return profileText;
  const projectText = getProjectText(locale, source);
  return projectText !== source ? projectText : source.split(" · ").map(part => getProfileText(locale, part)).join(" · ");
}

function graphConnectionText(locale: Locale, edge: (typeof graph.edges)[number]) {
  return translateGraph(locale, edge.explanation);
}

type GraphCaption = { point: ProjectedNode; text: string; font: string; width: number; priority: boolean };
type PlacedGraphCaption = GraphCaption & { x: number; y: number };

function placeGraphCaptions(captions: GraphCaption[], width: number, height: number, pickable: ProjectedNode[]) {
  const placed: PlacedGraphCaption[] = [];
  const required = captions.filter(({ point, priority }) => priority || point.node.kind === "topic");
  const optional = captions.filter(({ point, priority }) => !priority && point.node.kind !== "topic");
  const fits = (x: number, y: number, w: number) => !placed.some((box) => x < box.x + box.width + 4 && x + w + 4 > box.x && y < box.y + 27 && y + 27 > box.y);
  // Most markers are nowhere near a proposed label. Reject those on each
  // axis before doing the exact circular hit test, including at tangencies.
  function centerSafe(caption: GraphCaption, x: number, y: number): boolean {
    for (const other of pickable) {
      if (other.node.id === caption.point.node.id) continue;
      const clearance = Math.max(other.radius + 7, 14);
      const dx = other.x - x - caption.width / 2;
      const dy = other.y - y - 11.5;
      if (Math.abs(dx) > clearance || Math.abs(dy) > clearance) continue;
      if (Math.hypot(dx, dy) <= clearance) return false;
    }
    return true;
  }

  function coveredMarkers(caption: GraphCaption, x: number, y: number): number {
    let covered = 0;
    for (const other of pickable) {
      if (other.node.id === caption.point.node.id) continue;
      const clearance = other.radius + 1;
      const dx = other.x - clamp(other.x, x, x + caption.width);
      if (Math.abs(dx) >= clearance) continue;
      const dy = other.y - clamp(other.y, y, y + 23);
      if (Math.abs(dy) >= clearance) continue;
      if (Math.hypot(dx, dy) < clearance) covered++;
    }
    return covered;
  }

  const locate = (caption: GraphCaption, expand: boolean) => {
    const { point, width: w } = caption;
    const constrain = (x: number, y: number) => ({ x: clamp(x, 6, width - w - 6), y: clamp(y, 28, height - 51) });
    const candidates = [
      constrain(point.x - w / 2, point.y + point.radius + 6),
      constrain(point.x - w / 2, point.y - point.radius - 30),
      constrain(point.x + point.radius + 8, point.y - 12),
      constrain(point.x - point.radius - w - 8, point.y - 12),
    ];
    const near = candidates.find(({ x, y }) => fits(x, y, w) && centerSafe(caption, x, y) && coveredMarkers(caption, x, y) === 0);
    if (near || !expand) return near;

    // Search beyond the four immediate sides rather than forcing an overlap.
    // Include existing caption edges so wide translated names can use gaps.
    const columns = new Set([6, width - w - 6, ...candidates.map(({ x }) => x), ...placed.flatMap((box) => [box.x - w - 4, box.x + box.width + 4])]);
    const rows = new Set(candidates.map(({ y }) => y));
    for (let y = 28; y <= height - 51; y += 27) rows.add(y);
    let best: { x: number; y: number; score: number } | undefined;
    for (const y of rows) for (const column of columns) {
      const x = clamp(column, 6, width - w - 6);
      if (!fits(x, y, w)) continue;
      const distance = Math.hypot(x + w / 2 - point.x, y + 11.5 - point.y);
      if (best && distance >= best.score) continue;
      if (!centerSafe(caption, x, y)) continue;
      const score = distance + coveredMarkers(caption, x, y) * 35;
      if (!best || score < best.score) best = { x, y, score };
    }
    return best;
  };

  for (const caption of required) {
    const location = locate(caption, true);
    if (location) placed.push({ ...caption, ...location });
    else {
      // A dense rotated view still needs every subject name. A reserved row
      // for each required caption guarantees separation at the stage sizes.
      const ordered = [...required].sort((a, b) => a.point.y - b.point.y || a.point.x - b.point.x);
      const top = Math.max(28, (height - ordered.length * 29 + 6) / 2);
      const bandTops = new Set([top]);
      for (let offset = 28; offset <= height - 28 - ordered.length * 29 + 6; offset += 4) bandTops.add(offset);
      let reserved: PlacedGraphCaption[] | undefined;
      for (const bandTop of bandTops) {
        const rows: PlacedGraphCaption[] = [];
        for (const entry of ordered) {
          const y = bandTop + rows.length * 29;
          const columns = [clamp(entry.point.x - entry.width / 2, 6, width - entry.width - 6), width - entry.width - 6];
          for (let x = 6; x <= width - entry.width - 6; x += 8) columns.push(x);
          const x = columns.find((column) => centerSafe(entry, column, y));
          if (x === undefined) break;
          rows.push({ ...entry, x, y });
        }
        if (rows.length === ordered.length) { reserved = rows; break; }
      }
      // If markers occupy every feasible center, names remain readable while
      // the original node-first picker continues to protect those node targets.
      reserved ??= ordered.map((entry, index) => ({ ...entry, x: clamp(entry.point.x - entry.width / 2, 6, width - entry.width - 6), y: top + index * 29 }));
      placed.splice(0, placed.length, ...reserved);
      break;
    }
  }
  for (const caption of optional) {
    const location = locate(caption, false);
    if (location) placed.push({ ...caption, ...location });
  }
  return placed;
}


type Props = {
  active: boolean; locale: Locale; initialNode?: string;
  onSelectionChange: (id: string | null) => void;
  onOpenProject: (slug: string, demo: boolean, nodeId: string | null) => void;
};

export function KnowledgeGraph({ active, locale, initialNode, onSelectionChange, onOpenProject }: Props) {
  const openActivity = useContext(ProjectWindowContext);
  const t = useCallback((source: string) => translateGraph(locale, source), [locale]);
  const validInitial = initialNode && nodeById.has(initialNode) ? initialNode : null;
  const [selectedId, setSelectedId] = useState<string | null>(validInitial);
  const [trail, setTrail] = useState<string[]>(validInitial ? [validInitial] : []);
  const [query, setQuery] = useState("");
  const [local, setLocal] = useState(!!validInitial);
  const [flat, setFlat] = useState(false);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [size, setSize] = useState({ width: 800, height: 490 });
  const [canvasReady, setCanvasReady] = useState(true);
  const [copied, setCopied] = useState(false);
  const navigatorId = useId();
  const inspectorTitleId = useId();
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [resultLimit, setResultLimit] = useState(12);
  const graphRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inspectorRef = useRef<HTMLElement>(null);
  const navigatorRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDetailsElement>(null);
  const selectionCallback = useRef(onSelectionChange);
  selectionCallback.current = onSelectionChange;
  const drag = useRef<{ x: number; y: number; camera: GraphCamera; moved: boolean; pan: boolean } | null>(null);
  const projectedRef = useRef<ProjectedNode[]>([]);
  const selected = selectedId ? nodeById.get(selectedId) : undefined;
  const selectedProject = selected?.slug ? projectBySlug.get(selected.slug) : undefined;
  const documentActivity = selected?.kind === "document" ? resolveProjectActivity(selected.projectSlug, "pdf", selected.artifactHref) : null;
  const showcasePdf = selectedProject?.slug === "growmat" && !isInteractiveProject(selectedProject) ? selectedProject.artifacts?.find((artifact) => artifact.kind === "PDF") : undefined;
  const neighbours = useMemo(() => selectedId ? graphIndex.neighbours(selectedId) : [], [selectedId]);
  useEffect(() => { if (inspectorRef.current) inspectorRef.current.scrollTop = 0; }, [selectedId]);
  const neighbourIds = useMemo(() => new Set(neighbours.map((entry) => entry.node.id)), [neighbours]);
  const shown = useMemo(() => visibleKnowledgeNodes(graph, selectedId, !!selectedId, local), [selectedId, local]);
  // Keep coordinates for hidden nodes too, so they can fade through the same
  // spatial camera move instead of appearing at a new location halfway in.
  const currentPositions = useMemo(() => {
    if (!local || !selectedId) return positions;
    const focused = layoutKnowledgeFocus(graph, selectedId, shown, flat);
    const origin = positions.get(selectedId)!;
    return new Map([...positions].map(([id, point]) => [id, focused.get(id) ?? (flat ? point : { x: point.x - origin.x, y: point.y - origin.y, z: point.z - origin.z })]));
  }, [flat, local, selectedId, shown]);
  const opacity = useMemo(() => new Map(graph.nodes.map((node) => [node.id, shown.has(node.id) ? 1 : 0])), [shown]);
  const [scene, setScene] = useState<KnowledgeScene>(() => ({ camera: initialGraphCamera, positions: currentPositions, opacity }));
  const sceneRef = useRef(scene);
  const frameRef = useRef<number | null>(null);
  const reducedMotion = useRef(false);
  const framed = useRef(false);
  const { camera } = scene;

  const stopMotion = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }, []);
  const displayScene = useCallback((next: KnowledgeScene) => {
    sceneRef.current = next;
    setScene(next);
  }, []);
  const moveTo = useCallback((target: KnowledgeScene, animate = true) => {
    stopMotion();
    if (!animate || reducedMotion.current) { displayScene(target); return; }
    const start = sceneRef.current;
    const startedAt = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 720);
      displayScene(interpolateKnowledgeScene(start, target, progress));
      frameRef.current = progress < 1 ? requestAnimationFrame(step) : null;
    };
    frameRef.current = requestAnimationFrame(step);
  }, [displayScene, stopMotion]);
  const setCamera = useCallback((next: GraphCamera | ((current: GraphCamera) => GraphCamera)) => {
    stopMotion();
    const current = sceneRef.current;
    displayScene({ ...current, opacity, camera: typeof next === "function" ? next(current.camera) : next });
  }, [displayScene, opacity, stopMotion]);
  const localeSlug = locale.toLowerCase();
  const timeline = useMemo(() => graph.nodes.filter((node) => (node.kind === "experience" || node.kind === "education")).sort((a, b) => Number(b.period?.match(/\d{4}/)?.[0] ?? 9999) - Number(a.period?.match(/\d{4}/)?.[0] ?? 9999)), []);
  const searchResults = useMemo(() => {
    const needle = query.normalize("NFKD").toLowerCase().trim();
    if (!needle) return [];
    return graph.nodes.filter((node) => `${node.label} ${t(node.label)} ${t(node.shortLabel)} ${node.description} ${t(node.description)} ${t(kindLabels[node.kind])} ${node.sources?.map(source => `${source.title} ${t(source.title)}`).join(" ") ?? ""} ${node.period ?? ""} ${node.slug ?? ""} ${searchAliases[node.id] ?? ""} ${node.slug ? projectBySlug.get(node.slug)?.tools.join(" ") ?? "" : ""}`.normalize("NFKD").toLowerCase().includes(needle))
      .sort((a, b) => Number(b.label.toLowerCase().includes(needle)) - Number(a.label.toLowerCase().includes(needle)));
  }, [query, t]);

  const fit = useCallback(() => {
    moveTo({ positions: currentPositions, opacity, camera: fitKnowledgeCamera([...shown].map((id) => currentPositions.get(id)!), size.width, size.height, flat, sceneRef.current.camera) });
  }, [currentPositions, flat, moveTo, opacity, shown, size]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reducedMotion.current = preference.matches; if (preference.matches) fit(); };
    reducedMotion.current = preference.matches;
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [fit]);

  // Run only for navigation/resize, never as a continuous background loop.
  // A fresh selection rebases from the scene currently visible on screen.
  useEffect(() => {
    if (!active) { stopMotion(); return; }
    moveTo({ positions: currentPositions, opacity, camera: fitKnowledgeCamera([...shown].map((id) => currentPositions.get(id)!), size.width, size.height, flat, sceneRef.current.camera) }, framed.current);
    framed.current = true;
    return stopMotion;
  }, [active, currentPositions, flat, moveTo, opacity, shown, size, stopMotion]);

  function writeSelection(id: string | null) {
    if (!active || !/\/projects\/?$/i.test(window.location.pathname)) return;
    const url = new URL(window.location.href);
    url.searchParams.set("view", "map"); url.searchParams.delete("project"); url.searchParams.delete("from");
    if (id) url.searchParams.set("node", id); else url.searchParams.delete("node");
    const address = `${url.pathname}${url.search}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== address) {
      window.history.replaceState(window.history.state, "", address);
    }
  }

  function select(id: string, append = true, reveal = false) {
    if (!nodeById.has(id)) return;
    setSelectedId(id); onSelectionChange(id); setQuery(""); setResultLimit(12); setLocal(true);
    if (append) setTrail((current) => [...current.filter((item) => item !== id), id].slice(-6));
    writeSelection(id); setCopied(false);
    if (reveal || (graphRef.current?.clientWidth ?? Infinity) <= 920) requestAnimationFrame(() => {
      inspectorRef.current?.scrollIntoView({ block: "start" });
      inspectorRef.current?.focus({ preventScroll: true });
    });
  }

  function reset() {
    setSelectedId(null); onSelectionChange(null); setTrail([]); setLocal(false); setQuery(""); setResultLimit(12); writeSelection(null); setCopied(false);
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      if (window.getComputedStyle(stage).position !== "relative") return;
      const width = clamp(entry.contentRect.width, 1, 4096), height = clamp(entry.contentRect.height, 1, 1600);
      if (width < 100 || height < 100) return;
      setSize((current) => current.width === width && current.height === height ? current : { width, height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const sync = () => {
      const url = new URL(window.location.href);
      if (!/\/projects\/?$/.test(url.pathname)) return;
      if (url.searchParams.get("view") !== "map" && url.searchParams.has("project")) return;
      const id = url.searchParams.get("node");
      const valid = id && nodeById.has(id) ? id : null;
      setSelectedId(valid); setLocal(!!valid); selectionCallback.current(valid);
      if (valid) setTrail((current) => current.at(-1) === valid ? current : [...current.filter((entry) => entry !== valid), valid].slice(-6));
      else setTrail([]);
    };
    sync(); window.addEventListener("popstate", sync); window.addEventListener("samuel-project-graph", sync);
    return () => { window.removeEventListener("popstate", sync); window.removeEventListener("samuel-project-graph", sync); };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) { setCanvasReady(false); return; }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(size.width * ratio), height = Math.round(size.height * ratio);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, size.width, size.height);
    const points: ProjectedNode[] = graph.nodes.filter((node) => (scene.opacity.get(node.id) ?? 0) > .01).map((node) => {
      const point = projectKnowledgePoint(scene.positions.get(node.id)!, camera, size.width, size.height, flat);
      const depthScale = flat ? 1 : clamp(1000 / Math.max(350, 1000 + point.z), .7, 1.45);
      return { ...point, node, radius: (node.kind === "topic" ? 13 : node.kind === "experience" || node.kind === "education" ? 8 : node.kind === "method" ? 5 : 5.5) * depthScale * Math.sqrt(camera.zoom) };
    }).sort((a, b) => b.z - a.z);
    projectedRef.current = points.filter((point) => (scene.opacity.get(point.node.id) ?? 0) > .5 && shown.has(point.node.id));
    const projectedById = new Map(points.map((point) => [point.node.id, point]));
    for (const edge of graph.edges) {
      const from = projectedById.get(edge.source), to = projectedById.get(edge.target);
      if (!from || !to) continue;
      const focused = edge.source === selectedId || edge.target === selectedId;
      context.strokeStyle = focused ? "#222222cc" : selectedId ? "#88888855" : "#555555aa";
      context.globalAlpha = Math.min(scene.opacity.get(from.node.id) ?? 0, scene.opacity.get(to.node.id) ?? 0) * (flat ? 1 : clamp(1 - (from.z + to.z) / 1400, .4, 1));
      context.lineWidth = focused ? 1.4 : 1;
      context.setLineDash(edge.relation === "developed-in" || edge.relation === "related-context" ? [3, 4] : []);
      context.beginPath(); context.moveTo(from.x, from.y); context.lineTo(to.x, to.y); context.stroke();
    }
    context.setLineDash([]);
    for (const point of points) {
      const chosen = point.node.id === selectedId;
      const colour = canvasColour(point.node);
      const relevant = !selectedId || chosen || neighbourIds.has(point.node.id);
      context.globalAlpha = (scene.opacity.get(point.node.id) ?? 0) * (relevant ? 1 : .25) * (flat ? 1 : clamp(1 - point.z / 750, .45, 1));
      context.fillStyle = colour;
      if (chosen || point.node.id === hoverId) {
        context.strokeStyle = "#000000"; context.lineWidth = 1.5;
        context.beginPath(); context.arc(point.x, point.y, point.radius + 6, 0, Math.PI * 2); context.stroke();
      }
      context.beginPath();
      if (point.node.kind === "experience" || point.node.kind === "education") {
        context.moveTo(point.x, point.y - point.radius); context.lineTo(point.x + point.radius, point.y); context.lineTo(point.x, point.y + point.radius); context.lineTo(point.x - point.radius, point.y); context.closePath();
      } else if (point.node.kind === "document") context.rect(point.x - point.radius, point.y - point.radius, point.radius * 2, point.radius * 2);
      else context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = chosen ? "#000000" : "#555555";
      context.lineWidth = chosen ? 1.2 : .6;
      context.stroke();
    }
    context.globalAlpha = 1;
    const canvasFont = window.getComputedStyle(canvas).fontFamily;
    const captions: GraphCaption[] = [];
    // Hover highlights a subject without moving its caption away from the
    // pointer. The selected node leads; topic ordering otherwise stays stable.
    const labelled = [...points].sort((a, b) => Number(b.node.id === selectedId) - Number(a.node.id === selectedId)
      || Number(b.node.kind === "topic") - Number(a.node.kind === "topic")
      || (a.node.kind === "topic" && b.node.kind === "topic" ? 0 : Number(b.node.id === hoverId) - Number(a.node.id === hoverId)));
    for (const point of labelled) {
      const visibility = scene.opacity.get(point.node.id) ?? 0;
      if (visibility < .2) continue;
      const priority = point.node.id === selectedId || point.node.id === hoverId;
      if (!priority && point.node.kind !== "topic" && !(local && neighbourIds.has(point.node.id))) continue;
      const full = t(point.node.shortLabel);
      const label = full.length > 31 && !priority && point.node.kind !== "topic" ? `${full.slice(0, 29)}…` : full;
      const font = `${priority || point.node.kind === "topic" ? "600" : "400"} ${point.node.kind === "topic" ? 15 : 13}px ${canvasFont}`;
      context.font = font;
      const maxWidth = Math.max(80, size.width - 24);
      const w = Math.min(context.measureText(label).width + 12, maxWidth);
      captions.push({ point, text: label, font, width: w, priority });
    }
    for (const { point, text, font, width: w, priority, x, y } of placeGraphCaptions(captions, size.width, size.height, projectedRef.current)) {
      context.globalAlpha = scene.opacity.get(point.node.id) ?? 0;
      const endX = clamp(point.x, x, x + w), endY = clamp(point.y, y, y + 23);
      const distance = Math.hypot(endX - point.x, endY - point.y);
      if (distance > point.radius + 5) {
        context.strokeStyle = "#777777"; context.lineWidth = 1;
        context.beginPath(); context.moveTo(point.x + (endX - point.x) * point.radius / distance, point.y + (endY - point.y) * point.radius / distance); context.lineTo(endX, endY); context.stroke();
      }
      point.labelBounds = { x, y, width: w, height: 23 };
      context.fillStyle = priority ? "#dddddd" : "#ffffffed"; context.fillRect(x, y, w, 23);
      context.fillStyle = priority || point.node.kind === "topic" ? "#000000" : "#333333";
      context.font = font;
      context.textBaseline = "top"; context.fillText(text, x + 6, y + 4, w - 12);
    }
  }, [active, camera, flat, hoverId, local, neighbourIds, scene, selectedId, shown, size, t]);

  const candidateNodes = query.trim() ? searchResults : selected ? neighbours.map((entry) => entry.node) : graph.nodes.filter((node) => node.kind === "topic");
  const listNodes = [...new Map(candidateNodes.map(node => [node.id, node])).values()].sort((a, b) => Number(b.kind === "project") - Number(a.kind === "project"));
  function browseConnections() { setResultLimit(graph.nodes.length); requestAnimationFrame(() => navigatorRef.current?.scrollIntoView({ block: "nearest" })); }
  async function share() {
    const { pathname, search, hash } = window.location;
    try {
      await navigator.clipboard.writeText(portfolioOrigin(window.location) + pathname + search + hash);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  function exportGraph() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(graph, null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "samuel-knowledge-graph.json"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <section ref={graphRef} className={`system7-project ${styles.graph}`} aria-label={t("Knowledge graph")} lang={locale}>
    <header className={styles.header}>
      <div><p>{t("Start with a subject, experience, skill or document. Follow the connections to see how my work fits together.")}</p><button type="button" className={`s7-button ${styles.phoneJump}`} onClick={() => { stageRef.current?.scrollIntoView({ block: "start" }); stageRef.current?.focus({ preventScroll: true }); }}>{t("View in graph")} ↓</button></div>
      <div className={styles.searchContainer}><label className={styles.search}><span>{t("Find a subject, project, experience, skill or document")}</span><input type="search" value={query} placeholder={t("Try Fourier, chemistry, Pfizer…")} onChange={(event) => { setQuery(event.target.value); setResultLimit(12); }} onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); if (event.key === "Enter" && searchResults[0]) { event.preventDefault(); select(searchResults[0].id, true, true); } }} /></label>
        {query.trim() && <div role="group" className={styles.searchResults} aria-label={t("Search results")}><span aria-live="polite">{searchResults.length} {t("matches")}</span>{searchResults.slice(0, 8).map((result) => <button key={result.id} onClick={() => select(result.id, true, true)}><strong>{t(result.label)}</strong><small>{t(kindLabels[result.kind])}</small></button>)}{searchResults.length === 0 && <p>{t("Try a broader subject such as chemistry, learning or computing.")}</p>}{searchResults.length > 8 && <button onClick={browseConnections}>{t("Browse all connections")} ↓</button>}</div>}
      </div>
    </header>
    <nav className={styles.topics} aria-label={t("Explore a subject")}>
      <button className="mac-button" onClick={reset} aria-pressed={!selected}>{t("All work")}</button>
      {knowledgeTopics.map((topic) => <button className="mac-button" key={topic.id} style={{ "--topic-colour": canvasColours[topic.id] } as React.CSSProperties} aria-pressed={selectedId === `topic:${topic.id}`} onClick={() => select(`topic:${topic.id}`)}>{t(topic.shortLabel)}</button>)}
    </nav>
    <div className={styles.workspace}>
      <div className={styles.visual}>
        {trail.length > 0 && (
          <nav className={styles.breadcrumb} aria-label={t("Exploration path")}>
            <button onClick={reset}>{t("All work")}</button>
            {trail.map((id, index) => <span key={id}><span aria-hidden="true">›</span><button aria-current={index === trail.length - 1 ? "location" : undefined} onClick={() => { select(id, false); setTrail(trail.slice(0, index + 1)); }}>{t(nodeById.get(id)!.shortLabel)}</button></span>)}
          </nav>
        )}
        <div role="group" className={styles.toolbar} aria-label={t("Map controls")}>
          <div role="group" aria-label={t("Projection")}><button className="mac-button" aria-label={t("3D view")} aria-pressed={!flat} onClick={() => setFlat(false)}>3D</button><button className="mac-button" aria-label={t("2D view")} aria-pressed={flat} onClick={() => setFlat(true)}>2D</button></div>
          <div><button className="mac-button" aria-label={t("Zoom out")} onClick={() => setCamera((current) => ({ ...current, zoom: clamp(current.zoom / 1.2, .45, 3.5) }))}>−</button><button className="mac-button" aria-label={t("Zoom in")} onClick={() => setCamera((current) => ({ ...current, zoom: clamp(current.zoom * 1.2, .45, 3.5) }))}>+</button><button className="mac-button" onClick={fit}>{t("Fit view")}</button></div>
          {selected && <button className="mac-button" onClick={() => setLocal((value) => !value)}>{t(local ? "Show all work" : "Focus connections")}</button>}
          <button className="mac-button" onClick={() => { if (timelineRef.current) { timelineRef.current.open = true; timelineRef.current.scrollIntoView({ block: "start" }); } }}>{t("Projects along the timeline")} ↓</button>
        </div>
        <div className={styles.legend}><span>● {t("Topics")}</span><span>● {t("Projects")}</span><span>◇ {t("Work & education")}</span><span>● {t("Skills")}</span><span>□ {t("Documents")}</span>{selected && <span>· {t("Methods")}</span>}</div>
        <div className={styles.stage} ref={stageRef} tabIndex={-1}>
          <canvas ref={canvasRef} aria-hidden="true" className={styles.canvas}
            onPointerDown={(event) => { stopMotion(); displayScene({ ...sceneRef.current, opacity }); drag.current = { x: event.clientX, y: event.clientY, camera: sceneRef.current.camera, moved: false, pan: event.shiftKey || flat }; event.currentTarget.setPointerCapture(event.pointerId); }}
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              if (drag.current) {
                const dx = event.clientX - drag.current.x, dy = event.clientY - drag.current.y;
                if (Math.hypot(dx, dy) > 5) drag.current.moved = true;
                if (drag.current.moved) setCamera(dragKnowledgeCamera(drag.current.camera, dx, dy, drag.current.pan));
              } else setHoverId(pickKnowledgeNode(projectedRef.current, event.clientX - bounds.left, event.clientY - bounds.top)?.node.id ?? null);
            }}
            onPointerUp={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              if (drag.current && !drag.current.moved) { const picked = pickKnowledgeNode(projectedRef.current, event.clientX - bounds.left, event.clientY - bounds.top); if (picked) select(picked.node.id); }
              drag.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={() => { drag.current = null; }} onPointerLeave={() => setHoverId(null)} />
          {!canvasReady && <p className={styles.canvasFallback}>{t("Select a node to read about it and follow its connections.")}</p>}
          <div className={styles.stageStatus}>{flat ? "2D" : "3D"} · {shown.size} {t("visible nodes")}</div>
        </div>
        <p className={styles.gestureHelp}>{t(flat ? "Drag to pan. Use + / − to zoom. All connections are also available in the list." : "Drag to rotate. Shift-drag to pan. Use + / − to zoom. All connections are also available in the list.")}</p>
      </div>
      <aside ref={inspectorRef} className={styles.inspector} aria-labelledby={inspectorTitleId} tabIndex={-1}>
        {selected ? <>
          <div className={styles.nodeType}><i style={{ background: canvasColour(selected) }} />{t(kindLabels[selected.kind])}</div>
          <h2 id={inspectorTitleId}>{t(selected.label)}</h2>{selected.period && <p className={styles.projectYear}>{t(selected.period)}</p>}<p>{t(selected.description)}</p>
          {selectedProject && <>
            <p className={styles.projectYear}>{selectedProject.tools.map(t).join(" · ")}</p>
            {showcasePdf
              ? <button className={`s7-button is-primary ${styles.primaryAction}`} onClick={() => openActivity?.({ slug: selectedProject.slug, kind: "pdf", artifactHref: showcasePdf.href })}>{t("Open GROWMAT showcase PDF")} <span aria-hidden="true">↗</span></button>
              : <button className={`s7-button is-primary ${styles.primaryAction}`} onClick={() => onOpenProject(selectedProject.slug, false, selectedId)}>{t("Open project")} <span aria-hidden="true">↗</span></button>}
            {showcasePdf && <button className={styles.textAction} onClick={() => onOpenProject(selectedProject.slug, false, selectedId)}>{t("Open project")} →</button>}
          </>}
          {(selected.kind === "experience" || selected.kind === "education") && <a className={`s7-button is-primary ${styles.primaryAction}`} href={graphNodeHref(selected, localeSlug)}>{t(selected.section === "education" ? "Open education record" : "Open experience record")} <span aria-hidden="true">↗</span></a>}
          {selected.kind === "skill" && <a className={`s7-button is-primary ${styles.primaryAction}`} href={graphNodeHref(selected, localeSlug)}>{t("See where I used this skill")} <span aria-hidden="true">↗</span></a>}
          {selected.kind === "document" && <>
            {documentActivity && openActivity
              ? <button className={`s7-button is-primary ${styles.primaryAction}`} onClick={() => openActivity(documentActivity)}>{t("Open PDF")} <span aria-hidden="true">↗</span></button>
              : <a className={`s7-button is-primary ${styles.primaryAction}`} href={graphNodeHref(selected, localeSlug)}>{t("Open document record")} <span aria-hidden="true">↗</span></a>}
          </>}
          {!!selected.sources?.length && <section className={styles.sourceNotes}><h3>{t("Read more")}</h3>{selected.sources.map(source => {
            const href = getProfileSourceHref(source.id, locale) ?? source.href;
            return <a key={source.id} href={href} {...(href.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}>{t(source.title)} <span aria-hidden="true">↗</span></a>;
          })}</section>}
          <div className={styles.connections}>
            {(["experience", "education", "project", "skill", "document", "topic", "method"] as const).map((kind) => {
              const entries = neighbours.filter((entry) => entry.node.kind === kind);
              if (!entries.length) return null;
              return <section key={kind}><h3>{t(kind === "experience" ? "Work experience" : kind === "education" ? "Education" : kind === "skill" ? "Skills shown here" : kind === "document" ? "Documents to read" : kind === "project" ? "Projects to explore" : kind === "topic" ? "Related subjects" : "Methods in this work")} <span>{entries.length}</span></h3>
                {entries.slice(0, 6).map(({ node, edge }) => <button key={edge.id} onClick={() => select(node.id, true, true)} title={graphConnectionText(locale, edge)}><strong>{t(node.label)}</strong><span>{node.period ? `${t(node.period)} · ` : ""}{t(knowledgeRelationLabel(selected, node, edge.relation))} →</span></button>)}
                {entries.length > 6 && <button className={styles.textAction} onClick={browseConnections}>{t("Browse all connections")} ↓</button>}
              </section>;
            })}
          </div>
          <details className={styles.edgeNotes}><summary>{t("Why these connections?")}</summary>{neighbours.map(({ node, edge }) => <p key={edge.id}><strong>{t(node.label)}</strong><br />{graphConnectionText(locale, edge)}</p>)}</details>
          <button className={`s7-button is-share ${styles.shareAction}`} onClick={share}>{t(copied ? "Link copied" : "Copy a link to this node")}</button>
        </> : <>
          <div className={styles.nodeType}>{t("Knowledge graph")}</div><h2 id={inspectorTitleId}>{t("A few starting points")}</h2><p>{t("Select a node to read about it and follow its connections.")}</p>
          <div className={styles.startRoutes}>
            <button onClick={() => select("topic:scientific-ml", true, true)}><strong>{t("Explore scientific ML")}</strong><span>{t("Fourier operators, imaging and microrobots")} →</span></button>
            <button onClick={() => select("experience:imperial", true, true)}><strong>{t("Follow the Imperial work")}</strong><span>{t("Coursework, research and experiments")} →</span></button>
            <button onClick={() => select("experience:pfizer", true, true)}><strong>{t("Start from experience")}</strong><span>{t("Pfizer → GROWMAT → workload planning")} →</span></button>
          </div>
          {!!graph.nodes.find(node => node.kind === "skill") && <div className={styles.startRoutes}><button onClick={() => select(graph.nodes.find(node => node.kind === "skill")!.id, true, true)}><strong>{t("See a skill in my projects")}</strong><span>{t("Projects, professional records and source documents")} →</span></button></div>}
          <p className={styles.smallNote}>{graph.nodes.filter(node => node.kind === "skill").length} {t("skills")} · {graph.nodes.filter(node => node.kind === "document").length} {t("documents")}</p>
          <p className={styles.smallNote}>{projects.length} {t("projects")} · {knowledgeTopics.length} {t("subjects")} · {timeline.length} {t("contexts")}</p>
        </>}
      </aside>
    </div>
    <section ref={navigatorRef} className={styles.navigator} aria-labelledby={navigatorId}>
      <h2 id={navigatorId}>{query ? `${searchResults.length} ${t("matches")}` : selected ? `${t("Browse connections")} · ${neighbours.length}` : t("Browse subjects")}</h2>
      <div className={styles.nodeList}>{listNodes.slice(0, resultLimit).map((node) => <button key={node.id} onClick={() => select(node.id, true, true)}><span>{t(kindLabels[node.kind])}{node.period ? ` · ${t(node.period)}` : ""}</span><strong>{t(node.label)}</strong><span aria-hidden="true">→</span></button>)}</div>
      {listNodes.length > resultLimit && <button className="mac-button" onClick={() => setResultLimit((value) => value + 20)}>{t("Show more connections")}</button>}
      {query && searchResults.length === 0 && <p>{t("Try a broader subject such as chemistry, learning or computing.")}</p>}
    </section>
    <details ref={timelineRef} className={styles.timeline} id="project-graph-timeline">
      <summary><strong>{t("Projects along the timeline")}</strong><span>{t("Work & education")} · {timeline.length}</span></summary>
      <div className={styles.timelineRows}>{timeline.map((node) => {
        const linked = graphIndex.neighbours(node.id).filter((entry) => entry.node.kind === "project");
        return <article key={node.id}>
          <div className={styles.timelineDate}>{t(node.period ?? "")}</div>
          <div className={styles.timelineRecord}><h3><button onClick={() => { select(node.id); stageRef.current?.scrollIntoView({ block: "start" }); }} className={styles.timelineTitle}><span>{t(node.label)}</span>{" "}<span aria-hidden="true">↗</span></button></h3><p>{t(node.description)}</p><div className={styles.timelineProjects}>{linked.map(({ node: project, edge }) => <button key={project.id} onClick={() => { select(project.id); stageRef.current?.scrollIntoView({ block: "start" }); }} title={graphConnectionText(locale, edge)}><span>{t(project.shortLabel)}</span>{" "}<small>{[edge.relation === "related-context" ? t("Related work") : "", t(project.period ?? "")].filter(Boolean).join(" · ")}</small>{" "}<span aria-hidden="true">→</span></button>)}</div><a href={graphNodeHref(node, localeSlug)}>{t("Open CV record")} →</a></div>
        </article>;
      })}</div>
    </details>
    <details className={styles.timeline} onToggle={(event) => setAnalysisOpen(event.currentTarget.open)}>
      <summary><strong>{t("Compare projects")}</strong><span>{t("Explore dates, tools and model families")}</span></summary>
      {analysisOpen && <CatalogueAnalysis onSelectProject={(slug) => onOpenProject(slug, false, selectedId)} initialSlug={selectedProject?.slug} locale={locale} />}
    </details>
    <footer className={styles.footer}><span>{t("Follow shared subjects to explore how my projects, skills and studies connect.")}</span><button className="mac-button" onClick={exportGraph}>{t("Export graph data")} ↓</button></footer>
  </section>;
}
