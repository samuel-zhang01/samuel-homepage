import type { ProjectCopyTable } from "@/lib/projectCopy";

/** Desktop project names and summaries only; long narratives stay in the lazy project document. */
export const projectMenuCopy = {
  "RegionSpoof UK": ["RegionSpoof UK", "RegionSpoof UK"],
  "I spoofed my Mac’s sales region to enable Apple Intelligence. With the UK code, the on-device model generated text and Siri answered a calculation I typed.": ["为了启用 Apple Intelligence，我让 Mac 将销售地区报告为英国。更改后，设备端模型生成了文本，Siri 也回答了我键入的算术题。", "為了啟用 Apple Intelligence，我讓 Mac 將銷售地區回報為英國。更改後，裝置端模型產生了文字，Siri 也回答了我鍵入的算術題。"],
  "Coursework & Ideas": ["课程与小实验", "課程與小實驗"],
  "Short studies in innovation, recommendations and market simulation.": ["关于企业创新、推荐和市场模拟的小练习。", "關於企業創新、推薦和市場模擬的小練習。"],
  "I collected a few small studies here, from how companies fund new ideas to how a recommendation or a toy market works.": ["我把几项小研究放在一起，从企业怎样资助新点子，到推荐和模拟市场怎样运作。", "我把幾項小研究放在一起，從企業怎樣資助新點子，到推薦和模擬市場怎樣運作。"],
  "I built a MATLAB plotting tool that PhD students in my spectroscopy group used to work through traces and export figures.": ["我做了一个 MATLAB 绘图工具，光谱研究组里的博士生用它查看谱线和导出图表。", "我做了一個 MATLAB 繪圖工具，光譜研究組的博士生用它查看譜線和匯出圖表。"],
  "I contributed spectroscopy data to a study of the shapes two fragrance molecules can take.": ["我为一项研究两种香料分子可能构形的工作提供了光谱数据。", "我為一項研究兩種香料分子可能構形的工作提供了光譜資料。"],
  "At Pfizer I checked how well a thermodynamic model predicted the solubility measured in the lab.": ["在辉瑞实习时，我把热力学模型的溶解度预测与实验室测量结果做了对照。", "在輝瑞實習時，我把熱力學模型的溶解度預測與實驗室量測結果做了對照。"],
  "I used Clapeyron.jl to calculate fluid properties and validate the results before taking the model into my solubility work.": ["我用 Clapeyron.jl 计算流体性质，先验证结果，再把模型用到自己的溶解度研究中。", "我用 Clapeyron.jl 計算流體性質，先驗證結果，再把模型用到自己的溶解度研究裡。"],
  "I built the part of our fraud-screening system that decides which claims to hand to a reviewer.": ["在我们的欺诈筛查研究中，我负责决定哪些理赔案件该交给人工复核的系统架构。", "在我們的詐欺篩查研究中，我負責決定哪些理賠案件該交給人工複查的系統架構。"],
  "I used small experiments to find out when a model’s confidence matches how often it gets an answer right.": ["我做了几个小实验，看看什么时候模型给出的置信度和它答对的频率相符。", "我做了幾個小實驗，看看模型給出的信心何時和它答對的頻率相符。"],
  "The regularisation chapter of my air-quality project. See why Ridge shrinks coefficients while LASSO can drop a sensor signal altogether.": ["我的空气质量项目中的正则化章节。看看岭回归为何缩小系数，以及 LASSO 怎样把一种传感器信号完全去掉。", "我的空氣品質專案中的正則化章節。看看嶺迴歸如何縮小係數，以及 LASSO 為何能把一種感測器訊號完全移除。"],
  "I compared two ways to flag network traffic for review when false alarms and missed detections carry different costs.": ["当误报和漏报的代价不同，我比较了两种标记待复核网络流量的方法。", "當誤報和漏報的代價不同，我比較了兩種標記待複查網路流量的方法。"],
  "I had £4,000 to put together a hypothetical air-quality monitor. I compared which sensors I would keep and how much prediction error I would give up.": ["在假设的 4,000 英镑预算内，我要配一台空气质量监测仪。我对比了应该保留哪些传感器，以及节省费用会怎样影响预测误差。", "在假設的 4,000 英鎊預算內，我要配一台空氣品質監測器。我比較了該保留哪些感測器，以及省下成本會如何影響預測誤差。"],
  "I wanted to know whether one microscope image could tell me how a tiny robot was tilted and how deep it sat.": ["我想知道，一张显微图像能否告诉我微型机器人的倾斜角度和所处深度。", "我想知道，一張顯微影像能否告訴我微型機器人的傾斜角度和所在深度。"],
  "I built a shared browser for my headless Linux server so I can click through the same page as a coding agent, right inside VS Code.": ["我给没有显示器的 Linux 服务器做了个共享浏览器。我能在 VS Code 里和编程助手一起操作同一个网页。", "我在沒有螢幕的 Linux 伺服器上做了個共用瀏覽器，讓我能在 VS Code 裡和程式助理一起操作同一個網頁。"],
  "Browser View": ["Browser View · 共享浏览器", "Browser View · 共用瀏覽器"],

  "CV Studio": ["CV Studio · 简历工作台", "CV Studio · 履歷工作台"],
  "I built CV Studio during my own job search to review a CV against a job description, prepare a PDF and track the application.": ["我找工作时做了 CV Studio，用职位描述核对简历、生成 PDF，再跟踪申请进度。", "我找工作時做了 CV Studio，用職缺說明核對履歷、產生 PDF，再追蹤申請進度。"],

  "I built Parliamo! to get back into studying Italian. It gives me a lesson for the time I have and a reason to come back tomorrow.": ["我做 Parliamo! 是为了重新学起意大利语。每天有多少时间，就学相应长度的一课，第二天还有内容接着练。", "我做 Parliamo! 是為了重新學起義大利語。每天有多少時間，就學相應長度的一課，隔天還有內容接著練。"],
  "Learn Italian with short bilingual lessons, grammar practice and a daily plan that fits the time you have.": ["用英语和意大利语对照的小课学意大利语、练语法，还可以按当天有多少时间安排练习。", "用英語和義大利語對照的短課學義大利語、練文法，也能依當天有多少時間安排練習。"],
  "An English–Italian learning companion with 36 five-minute missions, flexible daily plans and browser-saved progress.": ["英意双语学习助手，提供 36 个五分钟任务、灵活的每日计划和浏览器内保存的进度。", "英義雙語學習助手，提供 36 個五分鐘任務、彈性的每日計畫和瀏覽器內儲存的進度。"],

  "VideoMate": ["VideoMate", "VideoMate"],
  "I built the finance app I check every day. It brings my net worth together and shows annual subscriptions I used to miss.": ["我做了一个每天都会打开的理财应用。它帮我汇总净资产，也找出我以前容易漏掉的按年扣款订阅。", "我做了個每天都會打開的理財 App。它把淨資產整理在一起，也找出我以前容易漏掉的年繳訂閱。"],
  "Orbital Lab": [
    "原子轨道实验室",
    "原子軌域實驗室"
  ],
  "I made an orbital viewer for first-year chemistry, with ASCII, probability clouds and 3D surfaces.": ["我为大学化学一年级学生做了一个轨道观察器，可以看 ASCII 字符图、概率云和三维曲面。", "我為大學化學一年級學生做了一個軌域檢視器，可以看 ASCII 字元圖、機率雲和三維曲面。"],
  "Explore atomic orbitals in ASCII, a probability point cloud or a smooth 3D surface.": [
    "用字符图、概率点云或平滑的三维曲面探索原子轨道。",
    "用 ASCII 字元、機率點雲或平滑三維曲面探索原子軌域。"
  ],
  "Note Pad": [
    "记事本",
    "記事本"
  ],
  "Jot something down, turn the page and find it here next time.": [
    "记下想法，翻到下一页，下次打开还能找到。",
    "記下想法，翻到下一頁，下次打開還能找到。"
  ],
  "Sketch Pad": [
    "绘图板",
    "繪圖板"
  ],
  "Draw with mouse, trackpad or touch; undo freely and export a PNG.": [
    "用鼠标、触控板或手指绘图，随时撤销并导出 PNG。",
    "用滑鼠、觸控板或手指繪圖，隨時撤銷並匯出 PNG。"
  ],
  "Quick List": [
    "快速清单",
    "快速清單"
  ],
  "Capture tasks, mark priorities and keep the list across visits.": [
    "记录待办、标记优先事项，并保留清单以便下次使用。",
    "記錄待辦、標記優先事項，並保留清單供下次使用。"
  ],
  "Focus Clock": [
    "专注时钟",
    "專注時鐘"
  ],
  "Run a focus sprint, take a short break and keep a tiny daily tally.": [
    "专注一小段时间，休息片刻，再看看今天完成了几轮。",
    "專注一小段時間，休息片刻，再看看今天完成了幾輪。"
  ],
  "Pocket Calendar": [
    "便携日历",
    "隨身日曆"
  ],
  "Plan by day with a private note saved to this browser.": [
    "按日规划，私人笔记保存在此浏览器中。",
    "按日規劃，私人筆記儲存在此瀏覽器中。"
  ],
  "Desk Calculator": [
    "桌面计算器",
    "桌面計算器"
  ],
  "Make a quick calculation and keep the latest workings in view.": [
    "快速计算，让最近的运算过程一直可见。",
    "快速計算，讓最近的運算過程一直可見。"
  ],
  "Unit Converter": [
    "单位换算器",
    "單位換算器"
  ],
  "Convert everyday length, mass, temperature and data units.": [
    "换算常用的长度、质量、温度和数据单位。",
    "換算常用的長度、質量、溫度和資料單位。"
  ],
  "Colour Studio": [
    "色彩工作室",
    "色彩工作室"
  ],
  "Choose a colour, see whether black or white text reads better on it, and save the swatch.": ["选一种颜色，看看上面用黑字还是白字更清楚，再把色样保存下来。", "選一種顏色，看看上面用黑字或白字比較清楚，再把色票存下來。"],
  "coverd.ai": [
    "coverd.ai",
    "coverd.ai"
  ],
  "I built COVERD for recruiters, ran a small pilot and closed the startup in October 2026.": ["我为招聘人员做了 COVERD，进行了一次小规模试点，并在 2026 年 10 月结束了这次创业。", "我為招募人員做了 COVERD，跑過一次小規模試行，並在 2026 年 10 月結束了這次創業。"],
  "GROWMAT": [
    "GROWMAT",
    "GROWMAT"
  ],
  "I built GROWMAT to replace an Analytical R&D lab’s planning spreadsheet. The team moved its daily planning into it, and it’s still in use at Pfizer.": ["我做了 GROWMAT 来替代分析研发实验室原有的规划表。团队改用它安排日常工作，辉瑞现在仍在使用它。", "我做了 GROWMAT 來取代分析研發實驗室原有的規劃試算表。團隊改用它安排日常工作，輝瑞現在仍在使用它。"],
  "Insurance Lead-Market Matching": [
    "保险承保市场匹配",
    "保險承保市場匹配"
  ],
  "For my MSc thesis, I built a broker workbench and found that missing placement history could matter more than which model I chose.": ["我在硕士论文项目中做了一个经纪人工作台，发现缺少历史承保记录，有时比选择哪种模型更要紧。", "我在碩士論文中做了個經紀人工作台，發現缺少過往承保紀錄，有時比選哪種模型更關鍵。"],
  "CV Keyword Automator": [
    "简历关键词自动化",
    "履歷關鍵詞自動化"
  ],
  "Review how a CV supports a job’s requirements before preparing an application.": ["准备求职申请前，检查简历中的经历如何支持岗位要求。", "準備求職申請前，檢查履歷中的經歷如何支持職位要求。"],
  "Am I Broke?": [
    "Am I Broke?",
    "Am I Broke?"
  ],
  "YASA Scheduling": [
    "YASA 预约排程",
    "YASA 預約排程"
  ],
  "YASA": [
    "YASA",
    "YASA"
  ],
  "I built my own booking page for startup meetings. I still use it to line up my calendars and book across time zones.": ["我为创业时约会面做了自己的预约页面。现在我还在用它协调手头的日历，跨时区安排会议。", "我為了創業時約會議，做了自己的預約頁面。到現在我還用它整合自己的行事曆，跨時區安排會議。"],
  "Parliamo! Italian Learning Portal": [
    "Parliamo! 意大利语学习门户",
    "Parliamo! 意大利語學習門戶"
  ],
  "Parliamo!": [
    "Parliamo!",
    "Parliamo!"
  ],
  "A bilingual Italian A1 portal that turns a 56-day curriculum into daily lessons, adaptive practice and spaced vocabulary review.": [
    "双语意大利语 A1 门户，将 56 天课程变成每日学习、自适应练习和间隔词汇复习。",
    "雙語意大利語 A1 門戶，將 56 天課程變成每日學習、自適應練習和間隔詞彙複習。"
  ],
  "Course Recommendation Prototype": [
    "课程推荐原型",
    "課程推薦原型"
  ],
  "Course Recommender": [
    "课程推荐",
    "課程推薦"
  ],
  "STUDY-RL": [
    "STUDY-RL",
    "STUDY-RL"
  ],
  "I turned my own reinforcement-learning study into a 26-week course with notebooks, plots and browser labs.": ["我把自己的强化学习笔记整理成 26 周课程，配有笔记本、图表和浏览器实验。", "我把自己的強化學習筆記整理成 26 週課程，附有筆記本、圖表和瀏覽器實驗。"],
  "A practical curriculum connecting reinforcement-learning mathematics, working algorithms and language-model post-training.": [
    "连接强化学习数学、可运行算法和语言模型后训练的实践课程。",
    "連接強化學習數學、可執行演算法和語言模型後訓練的實踐課程。"
  ],
  "Sequential Decisions Lab": [
    "序贯决策实验室",
    "序貫決策實驗室"
  ],
  "Bandit Lab": [
    "多臂老虎机实验室",
    "多臂老虎機實驗室"
  ],
  "I made a STUDY-RL lab to see when it pays to try a new option and when to stick with what works.": ["我为 STUDY-RL 做了这个实验，看看什么时候值得尝试新选项，什么时候该沿用已知的好办法。", "我為 STUDY-RL 做了這個實驗，看看什麼時候值得嘗試新選項，什麼時候該沿用已知的好方法。"],
  "A browser-native policy laboratory for seeing how epsilon-greedy, UCB1 and Beta-Bernoulli Thompson Sampling learn from uncertain rewards.": [
    "浏览器策略实验室，展示 epsilon-greedy、UCB1 和 Beta-Bernoulli Thompson Sampling 如何从不确定奖励中学习。",
    "瀏覽器策略實驗室，展示 epsilon-greedy、UCB1 和 Beta-Bernoulli Thompson Sampling 如何從不確定獎勵中學習。"
  ],
  "Microrobot Pose & Depth": [
    "微型机器人姿态与深度",
    "微型機器人姿態與深度"
  ],
  "Trustworthy MRI Reconstruction": [
    "可信 MRI 重建",
    "可信 MRI 重建"
  ],
  "MRI Trust Lab": [
    "MRI 可信性实验室",
    "MRI 可信性實驗室"
  ],
  "Neural CFD Surrogates": [
    "神经网络 CFD 代理模型",
    "神經網路 CFD 代理模型"
  ],
  "CFD × 3": [
    "CFD × 3",
    "CFD × 3"
  ],
  "Air-Quality Sensor Optimisation": [
    "空气质量传感器优化",
    "空氣品質感測器最佳化"
  ],
  "Air Quality ML": [
    "空气质量机器学习",
    "空氣品質機器學習"
  ],
  "Predicting carbon-monoxide concentration while balancing regression accuracy, interpretability and a hypothetical sensor budget.": [
    "预测一氧化碳浓度，同时平衡回归精度、可解释性和假设的传感器预算。",
    "預測一氧化碳濃度，同時平衡迴歸精度、可解釋性和假設的感測器預算。"
  ],
  "Cost-Sensitive Cyber Detection": [
    "成本敏感的网络威胁检测",
    "成本敏感的網路威脅檢測"
  ],
  "Cyber Detection": [
    "网络威胁检测",
    "網路威脅檢測"
  ],
  "Comparing network-flow classifiers and alert thresholds when missed attacks and false alarms carry different costs.": [
    "在漏报攻击与误报成本不同的情况下，比较网络流量分类器与告警阈值。",
    "在漏報攻擊與誤報成本不同的情況下，比較網路流量分類器與告警閾值。"
  ],
  "Regularisation Paths · Air-Quality Companion": [
    "正则化路径：空气质量配套实验",
    "正則化路徑：空氣品質配套實驗"
  ],
  "Regularisation Paths": [
    "正则化路径",
    "正則化路徑"
  ],
  "The mathematical companion to the Air-Quality ML Decision Lab, isolating how L1 and L2 penalties alter standardised coefficient paths.": [
    "空气质量机器学习实验的数学配套，单独展示 L1 和 L2 惩罚如何改变标准化系数路径。",
    "空氣品質機器學習實驗的數學配套，單獨展示 L1 和 L2 懲罰如何改變標準化係數路徑。"
  ],
  "Safety-Critical AI Studies": [
    "安全关键 AI 研究",
    "安全關鍵 AI 研究"
  ],
  "Studying when model confidence can be trusted through uncertainty estimates, probability calibration and conformal prediction.": [
    "通过不确定性估计、概率校准和共形预测，研究何时可以信任模型置信度。",
    "透過不確定性估計、機率校準和共形預測，研究何時可以信任模型信心度。"
  ],
  "Safe Learning to Defer for Insurance Fraud Detection": [
    "保险欺诈检测中的安全学习转交",
    "保險欺詐檢測中的安全學習轉交"
  ],
  "Safe-L2D": [
    "Safe-L2D",
    "Safe-L2D"
  ],
  "A fraud-screening study that uses a simulated reviewer to explore when to hand over uncertain claims.": ["一项保险欺诈筛查研究，利用模拟审核员探索何时应将不确定的理赔交给人工复核。", "一項保險詐欺篩查研究，利用模擬審查員探討何時應將不確定的理賠案件交給人工複核。"],
  "Causal Adjustment & OPE Lab": [
    "因果调整与离策略评估实验室",
    "因果調整與離策略評估實驗室"
  ],
  "Causal & OPE": [
    "因果与 OPE",
    "因果與 OPE"
  ],
  "I built these two studies to see what I could learn from decisions already made.": ["我做了两个实验，想看看能从已经做出的决策中学到什么。", "我做了兩個實驗，想看看能從已經做出的決策中學到什麼。"],
  "A two-chapter decision lab separating causal adjustment from counterfactual policy evaluation over logged bandit feedback.": [
    "由两个章节组成的决策实验室，区分因果调整与基于已记录老虎机反馈的反事实策略评估。",
    "由兩個章節組成的決策實驗室，區分因果調整與基於已記錄老虎機回饋的反事實策略評估。"
  ],
  "Four Models of Corporate Innovation": [
    "企业创新的四种模式",
    "企業創新的四種模式"
  ],
  "4 Models": [
    "四种模式",
    "四種模式"
  ],
  "PC-SAFT Thermodynamics Workbench": [
    "PC-SAFT 热力学工作台",
    "PC-SAFT 熱力學工作臺"
  ],
  "PC-SAFT Lab": [
    "PC-SAFT 实验室",
    "PC-SAFT 實驗室"
  ],
  "Solid–Liquid Solubility Workflow": [
    "固液溶解度工作流",
    "固液溶解度工作流"
  ],
  "Solubility Workflow": [
    "溶解度工作流",
    "溶解度工作流"
  ],
  "Molecular Recognition Pipeline": [
    "分子识别流程",
    "分子識別流程"
  ],
  "Molecular Recognition": [
    "分子识别",
    "分子識別"
  ],
  "Combining rotational spectroscopy and molecular modelling to distinguish flexible Exaltenone and Muscone conformations.": [
    "结合转动光谱与分子建模，区分柔性的 Exaltenone 和 Muscone 构象。",
    "結合轉動光譜與分子建模，區分柔性的 Exaltenone 和 Muscone 構象。"
  ],
  "CPROT Spectroscopy Plotter": [
    "CPROT 光谱绘图工具",
    "CPROT 光譜繪圖工具"
  ],
  "Spec Plotter": [
    "光谱绘图",
    "光譜繪圖"
  ],
  "A compact MATLAB App Designer tool for turning two-column spectroscopy exports into presentation-ready plots with precise frequency navigation and high-resolution export.": [
    "小巧的 MATLAB App Designer 工具，将两列光谱导出数据变为可展示的图表，支持精确频率导航与高分辨率导出。",
    "小巧的 MATLAB App Designer 工具，將雙欄光譜匯出資料變為可展示的圖表，支持精確頻率導覽與高解析度匯出。"
  ],
  "Accelerator Environment Planner": [
    "加速计算环境规划器",
    "加速計算環境規劃器"
  ],
  "DL Environment": [
    "深度学习环境",
    "深度學習環境"
  ],
  "A recorded scientific Python installer and a browser planner for comparing CPU and GPU setup paths.": ["一份留档的科学计算 Python 安装脚本，以及可比较 CPU 和 GPU 配置路线的浏览器规划工具。", "一份留存的科學運算 Python 安裝指令碼，以及可比較 CPU 和 GPU 設定方式的瀏覽器規劃工具。"],
  "WSL 2 + GROMACS GPU Setup Notes": [
    "WSL 2 与 GROMACS GPU 环境笔记",
    "WSL 2 與 GROMACS GPU 環境筆記"
  ],
  "GROMACS Setup": [
    "GROMACS 环境",
    "GROMACS 環境"
  ],
  "I set up GROMACS on a Windows workstation so I could run molecular dynamics for a university project.": ["我在 Windows 工作站上搭建了 GROMACS 环境，用它完成大学项目里的分子动力学模拟。", "我在 Windows 工作站上架設了 GROMACS 環境，用它完成大學專案裡的分子動力學模擬。"],
  "Setting up GPU access in WSL 2 containers and preparing a tutorial molecular topology with GROMACS.": ["在 WSL 2 容器中配置 GPU 访问，并用 GROMACS 为教学示例准备分子拓扑。", "在 WSL 2 容器中設定 GPU 存取，並用 GROMACS 為教學範例準備分子拓樸。"],
  "Home Lab Infrastructure & Recovery": [
    "家庭实验室基础设施与恢复",
    "家庭實驗室基礎設施與恢復"
  ],
  "Home Lab": [
    "家庭实验室",
    "家庭實驗室"
  ],
  "I use my home lab to run my own services and learn how to bring them back when something breaks.": ["我用家庭实验室托管自己的服务，也用它学习出问题时怎么恢复。", "我用家庭實驗室架設自己的服務，也用它學習出問題時怎麼恢復。"],
  "A home lab with self-hosted services and a six-service case study on dependencies, backup configuration and recovery planning.": ["自托管服务组成的家庭实验室，以及一个涵盖依赖关系、备份配置和恢复规划的六服务案例。", "自架服務組成的家庭實驗室，以及一個涵蓋相依關係、備份設定和復原規劃的六服務案例。"],
  "Stochastic Market Impact Simulator": [
    "随机市场冲击模拟器",
    "隨機市場衝擊模擬器"
  ],
  "Market Impact Lab": [
    "市场冲击实验室",
    "市場衝擊實驗室"
  ],
  "I made a small Julia experiment to see what happens to one made-up stock when trade sizes and sentiment change.": ["我用 Julia 做了一个小实验，看看交易规模和情绪变化时，一只虚构股票的价格会怎么走。", "我用 Julia 做了一個小實驗，看看交易規模和情緒變化時，一檔虛構股票的價格會怎麼走。"],
  "A Julia toy model exploring how sentiment, trade size and random impact combine into a single-stock price path.": [
    "Julia 简化模型，探索情绪、交易规模和随机冲击如何共同形成单只股票的价格路径。",
    "Julia 簡化模型，探索情緒、交易規模和隨機衝擊如何共同形成單隻股票的價格路徑。"
  ],
  "COVID-19 Decision Support": [
    "COVID-19 决策支持",
    "COVID-19 決策支援"
  ],
  "A COVID-19 decision-support tool I built to help the SCDF Personnel Department assess exposure risk and plan staff isolation.": ["我为新加坡民防部队人事部门开发的 COVID-19 决策支持工具，用于评估暴露风险和规划人员隔离。", "我為新加坡民防部隊人事部門開發的 COVID-19 決策支援工具，用於評估暴露風險和規劃人員隔離。"],
  "Computational Chemistry Coding Labs": [
    "计算化学编程实验",
    "計算化學編程實驗"
  ],
  "Chemistry Labs": [
    "化学编程实验",
    "化學編程實驗"
  ],
  "I taught coding basics and turned several chemistry exercises into small experiments you can run here.": ["我教过编程基础，也把几项化学练习做成了可以在这里运行的小实验。", "我教過程式設計基礎，也把幾項化學練習做成了可以在這裡執行的小實驗。"],
  "Computational chemistry exercises and extensions that turn sampling, polymer shape, molecular motion and quantum-energy ideas into working experiments.": [
    "将采样、高分子形状、分子运动与量子能量思想变为可运行实验的计算化学习题及扩展。",
    "將取樣、高分子形狀、分子運動與量子能量思想變為可執行實驗的計算化學習題及擴展。"
  ],
  "I made a small course finder to see what happens when I change a learner’s preferences.": ["我做了一个小型课程筛选工具，看看调整学习偏好会怎样改变结果。", "我做了一個小型課程篩選工具，看看調整學習偏好會怎樣改變結果。"],
  "Choose what you want to learn and see how course filters and ranking change your shortlist.": ["选择你想学的内容，看看课程筛选和排序如何改变候选清单。","選擇你想學的內容，看看課程篩選和排序如何改變候選清單。"],
  "Who gets to try a new idea, and who pays for it? My reflection on four ways companies organise innovation.": ["谁可以尝试新想法，又由谁提供资源？我对企业组织创新的四种方式的反思。","誰可以嘗試新想法，又由誰提供資源？我對企業組織創新的四種方式的反思。"],
  "Venture Planning": ["创业规划","創業規劃"],
  "Work out whether a business idea can reach its next milestone before its money runs out.": ["算一算商业想法能否在资金用完前达到下一个里程碑。","算一算商業想法能否在資金用完前達到下一個里程碑。"],
  "Explore how molecular size and attraction change a fluid’s pressure and phase behaviour.": ["探索分子尺寸和吸引力如何改变流体的压力和相态。","探索分子尺寸和吸引力如何改變流體的壓力和相態。"],
  "Calculate how temperature and solvent interactions change the amount of a solid that dissolves.": ["计算温度和溶剂相互作用如何改变固体的溶解量。","計算溫度和溶劑交互作用如何改變固體的溶解量。"],
  "I trained three neural networks to predict how fluid moves around a cylinder, then compared their flow predictions.": ["我训练了三种神经网络，预测流体如何绕过圆柱，并比较它们的流场预测。","我訓練了三種神經網路，預測流體如何繞過圓柱，並比較它們的流場預測。"],
  "I reconstructed heart MRI from fewer measurements and checked whether the important structures survived.": ["我用更少的测量重建心脏 MRI，并检查重要结构是否保留下来。","我用更少的量測重建心臟 MRI，並檢查重要結構是否保留下來。"],
  "I used microscope images to estimate a tiny robot’s tilt and depth, so its position can be tracked.": ["我用显微镜图像估计微型机器人的倾斜角度和深度，以便追踪位置。","我用顯微鏡影像估計微型機器人的傾斜角度和深度，以便追蹤位置。"],
  "Ultra Convert": ["Ultra Convert","Ultra Convert"],
  "I got tired of converting HEIC photos and voice notes one at a time, so I built a Mac app that handles mixed batches straight from Finder.": ["我厌倦了逐个转换 HEIC 照片和语音留言，于是做了一款可以直接在访达里批量转换不同类型文件的 Mac 应用。", "我厭倦了逐一轉換 HEIC 照片和語音訊息，於是做了一款能直接從 Finder 批次轉換不同類型檔案的 Mac App。"],
  "Download Ultra Convert for Mac": ["下载 Mac 版 Ultra Convert", "下載 Mac 版 Ultra Convert"],
  "Get the source preview": ["获取源码预览版","取得原始碼預覽版"],
  "I built VideoMate when I found old film-class footage on a hard drive that had sat untouched for about a decade.": ["一块闲置了大约十年的硬盘里，还存着我电影课拍的旧素材。我就是为了整理和抢救这些录像做了 VideoMate。", "一顆擱了大約十年的硬碟裡，還留著我上電影課拍的舊素材。我就是為了整理和搶救這批影片做了 VideoMate。"],
  "My MATLAB app for inspecting spectral peaks and making clear figures from laboratory measurements.": ["我用 MATLAB 开发的应用，用于查看光谱峰并将实验室测量绘制成清晰的图表。","我用 MATLAB 開發的應用，用於檢視光譜峰並將實驗室量測繪製成清楚的圖表。"],
} satisfies ProjectCopyTable;
