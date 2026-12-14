import type { ProjectCopyTable } from "@/lib/projectCopy";

export const decisionDemosCopy = {
  "What I compared": ["我比较了什么", "我比較了什麼"],
  "I cleaned 7,674 historical observations and compared five regression families for estimating carbon monoxide. The planner connects those model results with a hypothetical sensor budget, so you can explore the cost of a simpler or more accurate monitor.": ["我清理了 7,674 条历史观测记录，并比较五类估计一氧化碳的回归模型。规划器把模型结果与假设的传感器预算结合，让你探索更简单或更准确的监测器需要付出多少成本。", "我清理了 7,674 筆歷史觀測記錄，並比較五類估計一氧化碳的迴歸模型。規劃器把模型結果與假設的感測器預算結合，讓你探索更簡單或更準確的監測器需要付出多少成本。"],
  "Original coursework · 10,000 labelled rows": ["原始课程作业 · 10,000 条带标签记录", "原始課程作業 · 10,000 筆含標籤記錄"],
  "Why this demo uses a scenario": ["这个演示为什么采用示例情境", "這個展示為什麼採用範例情境"],
  "I found 4,904 duplicate rows in the original dataset, with 1,084 of 2,000 test rows also appearing in training. I need an independent evaluation before reporting detection accuracy. Here you can still explore the useful decision: how much a missed attack is worth compared with a false alarm.": ["我在原始数据集中发现 4,904 条重复记录，2,000 条测试记录中有 1,084 条也出现在训练集中。在报告检测准确率前，我需要独立评估。这里仍可探索实际有用的决策：漏掉攻击相对于一次误报的代价是多少。", "我在原始資料集中發現 4,904 筆重複記錄，2,000 筆測試記錄中有 1,084 筆也出現在訓練集中。在報告偵測準確率前，我需要獨立評估。這裡仍可探索實際有用的決策：漏掉攻擊相對於一次誤報的代價是多少。"],
  "I compared models that estimate carbon monoxide from other sensor readings, then asked which sensors are worth paying for in a compact air-quality monitor.": ["我比较了利用其他传感器读数估计一氧化碳的模型，再研究紧凑型空气质量监测器值得购买哪些传感器。", "我比較了利用其他感測器讀數估計一氧化碳的模型，再研究精巧型空氣品質監測器值得購買哪些感測器。"],
  "Lower the sensor budget and see which configurations still fit. Then favour interpretability to compare a simpler model with a more accurate one.": ["降低传感器预算，查看哪些配置仍可选择。再提高可解释性偏好，比较简单模型与更准确的模型。", "降低感測器預算，查看哪些設定仍可選擇。再提高可解釋性偏好，比較簡單模型與更準確的模型。"],
  "A smaller budget removes sensor choices. The recorded model scores come from my coursework; sensor prices and the recommendation are a hypothetical planning exercise.": ["预算越小，可选传感器越少。记录的模型分数来自我的课程作业；传感器价格和建议属于假设规划练习。", "預算越小，可選感測器越少。記錄的模型分數來自我的課程作業；感測器價格和建議屬於假設規劃練習。"],
  "I studied when a cyber classifier should raise an alert: missing an attack and interrupting legitimate traffic carry different costs.": ["我研究网络分类器何时应该发出警报：漏掉攻击与干扰正常流量的代价不同。", "我研究網路分類器何時應該發出警報：漏掉攻擊與干擾正常流量的代價不同。"],
  "Increase the cost of a missed attack, then lower the alert threshold. Watch how missed attacks and false alarms change together.": ["提高漏报攻击的代价，再降低警报阈值，观察漏报攻击与误报如何一起变化。", "提高漏報攻擊的代價，再降低警報門檻，觀察漏報攻擊與誤報如何一起變化。"],
  "A lower threshold catches more attacks and creates more false alarms. The displayed counts are a teaching scenario; my original dataset needs a cleaner split before I can claim detection performance.": ["较低阈值能捕获更多攻击，也会带来更多误报。显示的数量用于教学情境；我的原始数据集需要更严格的数据划分后，才能报告检测性能。", "較低門檻能捕捉更多攻擊，也會帶來更多誤報。顯示的數量用於教學情境；我的原始資料集需要更嚴格的資料劃分後，才能報告偵測效能。"],
  "Scrollable synthetic decision log": ["可滚动的合成决策日志", "可捲動的合成決策記錄"],
  "Decision lab chapter": ["决策实验章节", "決策實驗章節"],
  "Lean monitor": [
    "精简监测方案",
    "精簡監測方案"
  ],
  "C6H6(GT)": [
    "C6H6(GT)",
    "C6H6(GT)"
  ],
  "Balanced monitor": [
    "均衡监测方案",
    "均衡監測方案"
  ],
  "PT08.S1(CO)": [
    "PT08.S1(CO)",
    "PT08.S1(CO)"
  ],
  "Full research model": [
    "完整研究模型",
    "完整研究模型"
  ],
  "All 11 recorded predictors": [
    "全部 11 项已记录预测变量",
    "全部 11 項已記錄預測變量"
  ],
  "OLS": [
    "OLS",
    "OLS"
  ],
  "Ridge": [
    "岭回归",
    "嶺迴歸"
  ],
  "Lasso": [
    "LASSO 回归",
    "LASSO 迴歸"
  ],
  "KRR polynomial": [
    "KRR 多项式核",
    "KRR 多項式核"
  ],
  "KRR RBF": [
    "KRR RBF 核",
    "KRR RBF 核"
  ],
  "NO2(GT)": [
    "NO2(GT)",
    "NO2(GT)"
  ],
  "NOx(GT)": [
    "NOx(GT)",
    "NOx(GT)"
  ],
  "PT08.S2(NMHC)": [
    "PT08.S2(NMHC)",
    "PT08.S2(NMHC)"
  ],
  "PT08.S3(NOx)": [
    "PT08.S3(NOx)",
    "PT08.S3(NOx)"
  ],
  "PT08.S4(NO2)": [
    "PT08.S4(NO2)",
    "PT08.S4(NO2)"
  ],
  "PT08.S5(O3)": [
    "PT08.S5(O3)",
    "PT08.S5(O3)"
  ],
  "Relative humidity": [
    "相对湿度",
    "相對溼度"
  ],
  "Monitor Planner": [
    "监测方案规划器",
    "監測方案規劃器"
  ],
  "Air-quality sensor budget": [
    "空气质量传感器预算",
    "空氣品質感測器預算"
  ],
  "Coursework · hypothetical": [
    "课程项目 · 假设方案",
    "課程項目 · 假設方案"
  ],
  "7,674 cleaned observations": [
    "7,674 条清洗后观测",
    "7,674 條清洗後觀測"
  ],
  "No live sensor or procurement data": [
    "不使用实时传感器或采购数据",
    "不使用實時感測器或採購資料"
  ],
  "Historical coursework explorer": [
    "历史课程项目探索器",
    "歷史課程項目探索器"
  ],
  "The source contains 7,674 air-quality observations, train-only KNN imputation and scaling, five regression families, regularisation paths and a hypothetical sensor-cost exercise. This browser chapter exposes those stages without shipping the dataset or claiming procurement validation.": [
    "原项目包含 7,674 条空气质量观测、仅在训练集拟合的 KNN 插补与缩放、五类回归模型、正则化路径和假设的传感器成本练习。本章节展示这些阶段，不分发原始数据，也不将结果视为采购验证。",
    "原專案包含 7,674 條空氣品質觀測、僅在訓練集擬合的 KNN 插補與縮放、五類迴歸模型、正則化路徑和假設的感測器成本練習。本章節展示這些階段，不分發原始資料，也不將結果視為採購驗證。"
  ],
  "Air-quality decision lab chapter": [
    "空气质量决策实验章节",
    "空氣品質決策實驗章節"
  ],
  "01 · Data QA": [
    "01 · 数据检查",
    "01 · 資料檢查"
  ],
  "02 · Model lab": [
    "02 · 模型实验",
    "02 · 模型實驗"
  ],
  "03 · Sensor decision": [
    "03 · 传感器决策",
    "03 · 感測器決策"
  ],
  "Data contract": [
    "数据定义",
    "資料定義"
  ],
  "What one row represents": [
    "一行记录代表什么",
    "一筆記錄代表什麼"
  ],
  "Rows": [
    "记录数",
    "記錄數"
  ],
  "7,674 ambient snapshots": [
    "7,674 条环境观测",
    "7,674 條環境觀測"
  ],
  "Target": [
    "目标",
    "目標"
  ],
  "CO(GT) · mg/m³": [
    "CO(GT) · 毫克/立方米",
    "CO(GT) · 毫克/立方米"
  ],
  "Predictors": [
    "预测变量",
    "預測變量"
  ],
  "11 sensor/environment signals": [
    "11 项传感器与环境信号",
    "11 項感測器與環境訊號"
  ],
  "Split": [
    "划分",
    "劃分"
  ],
  "6,139 train / 1,535 test": [
    "6,139 条训练／1,535 条测试",
    "6,139 條訓練／1,535 條測試"
  ],
  "Imputation": [
    "缺失值插补",
    "缺失值插補"
  ],
  "KNN k=5 · fit on train": [
    "KNN k=5 · 仅在训练集拟合",
    "KNN k=5 · 僅在訓練集擬合"
  ],
  "Scaling": [
    "缩放",
    "縮放"
  ],
  "StandardScaler · fit on train": [
    "StandardScaler · 仅在训练集拟合",
    "StandardScaler · 僅在訓練集擬合"
  ],
  "Analytical boundary": [
    "分析范围",
    "分析範圍"
  ],
  "The rows are time-indexed observations, but the recorded workflow uses a random 80/20 split. That does not establish performance under future-time or site shift; a temporal evaluation is the safer deployment test.": [
    "记录带有时间索引，但原流程采用随机 80/20 划分。这不足以证明模型应对未来时段或场地变化的能力；时间切分评估更适合部署验证。",
    "記錄帶有時間索引，但原流程採用隨機 80/20 劃分。這不足以證明模型應對未來時段或場地變化的能力；時間切分評估更適合部署驗證。"
  ],
  "Source-recorded profile": [
    "原始数据概况",
    "原始資料概況"
  ],
  "Missingness before imputation": [
    "插补前的缺失比例",
    "插補前的缺失比例"
  ],
  "10 of 11 predictors shown": [
    "显示 11 项预测变量中的 10 项",
    "顯示 11 項預測變量中的 10 項"
  ],
  "Why it matters:": [
    "为什么重要：",
    "為什麼重要："
  ],
  "imputation and scaling are learned from the training partition and reused on test. The portfolio does not rerun or redistribute the original observations.": [
    "插补和缩放均从训练集学习，再应用于测试集。本页面不重新运行或分发原始观测。",
    "插補和縮放均從訓練集學習，再應用於測試集。本頁面不重新執行或分發原始觀測。"
  ],
  "Browser decision rule": [
    "浏览器决策规则",
    "瀏覽器決策規則"
  ],
  "Choose the trade-off": [
    "选择权衡",
    "選擇權衡"
  ],
  "Interpretability priority": [
    "可解释性优先程度",
    "可解釋性優先程度"
  ],
  "Current browser rank": [
    "当前浏览器排名",
    "當前瀏覽器排名"
  ],
  "· test R²": [
    "· 测试集 R²",
    "· 測試集 R²"
  ],
  "features": [
    "项特征",
    "項特徵"
  ],
  "Source-recorded results": [
    "原项目报告结果",
    "原專案報告結果"
  ],
  "Five model families": [
    "五类模型",
    "五類模型"
  ],
  "RANDOM 80/20 TEST": [
    "随机 80/20 测试集",
    "隨機 80/20 測試集"
  ],
  "Scrollable air-quality model comparison": [
    "可滚动的空气质量模型比较表",
    "可滾動的空氣品質模型比較表"
  ],
  "Test R²": [
    "测试集 R²",
    "測試集 R²"
  ],
  "Test RMSE": [
    "测试集 RMSE",
    "測試集 RMSE"
  ],
  "Features": [
    "特征",
    "特徵"
  ],
  "Browser score": [
    "浏览器得分",
    "瀏覽器得分"
  ],
  "The RBF kernel reports the strongest recorded fit, while the linear models retain interpretability. The source results are historical coursework outputs, not a fresh reproducibility run.": [
    "RBF 核在原报告中拟合最强，而线性模型保留可解释性。这些是历史课程输出，并非新一次复现结果。",
    "RBF 核在原報告中擬合最強，而線性模型保留可解釋性。這些是歷史課程輸出，並非新一次復現結果。"
  ],
  "Design control": [
    "设计控制",
    "設計控制"
  ],
  "Set a hardware ceiling": [
    "设置硬件预算上限",
    "設定硬體預算上限"
  ],
  "Available sensor budget": [
    "可用传感器预算",
    "可用感測器預算"
  ],
  "Best reported fit": [
    "报告中最好的拟合",
    "報告中最好的擬合"
  ],
  "Cost": [
    "成本",
    "成本"
  ],
  "Headroom": [
    "预算余量",
    "預算餘量"
  ],
  "Included signals": [
    "纳入信号",
    "納入訊號"
  ],
  "to unlock": [
    "可解锁",
    "可解鎖"
  ],
  "All reported predictors fit inside this ceiling.": [
    "预算足以覆盖全部报告中的预测变量。",
    "預算足以覆蓋全部報告中的預測變量。"
  ],
  "Reported snapshots": [
    "已报告结果",
    "已報告結果"
  ],
  "Cost–accuracy frontier": [
    "成本—准确率比较",
    "成本—準確率比較"
  ],
  "Lower RMSE is better": [
    "RMSE 越低越好",
    "RMSE 越低越好"
  ],
  "Scrollable cost–accuracy frontier chart": [
    "可滚动的成本—准确率图",
    "可滾動的成本—準確率圖"
  ],
  "Reported error falls from 0.9211 at 2500 pounds to 0.8286 at 3500 pounds. A methodologically separate full model reports 0.3874 at 10700 pounds.": [
    "报告误差从 2,500 英镑方案的 0.9211 降至 3,500 英镑方案的 0.8286。采用不同评估方法的完整模型在 10,700 英镑下报告 0.3874。",
    "報告誤差從 2,500 英鎊方案的 0.9211 降至 3,500 英鎊方案的 0.8286。採用不同評估方法的完整模型在 10,700 英鎊下報告 0.3874。"
  ],
  "Same cross-validation comparison": [
    "同类交叉验证比较",
    "同類交叉驗證比較"
  ],
  "Different evaluation result": [
    "不同评估的结果",
    "不同評估的結果"
  ],
  "Methodology caveat": [
    "方法注意事项",
    "方法注意事項"
  ],
  "The £2,500 and £3,500 designs report five-fold cross-validation RMSE. The £10,700 point matches the full KRR-RBF test RMSE, so the dashed connection is context—not a controlled like-for-like frontier. Repeated nested validation would be needed for procurement.": [
    "2,500 与 3,500 英镑方案报告五折交叉验证 RMSE；10,700 英镑点对应完整 KRR-RBF 的测试 RMSE。因此虚线只是背景连接，并非同等条件的受控前沿。采购判断还需要重复嵌套验证。",
    "2,500 與 3,500 英鎊方案報告五折交叉驗證 RMSE；10,700 英鎊點對應完整 KRR-RBF 的測試 RMSE。因此虛線只是背景連接，並非同等條件的受控前沿。採購判斷還需要重複嵌套驗證。"
  ],
  "% of class": [
    "%（占该类别）",
    "%（佔該類別）"
  ],
  "Threshold Workbench": [
    "阈值工作台",
    "閾值工作臺"
  ],
  "Cyber-risk cost simulator": [
    "网络风险成本模拟器",
    "網路風險成本模擬器"
  ],
  "Synthetic scenario": [
    "合成场景",
    "合成場景"
  ],
  "Source audit: 10,000 labelled rows": [
    "原数据检查：10,000 条标签记录",
    "原資料檢查：10,000 條標籤記錄"
  ],
  "Historical metric withheld pending leakage-safe rerun": [
    "历史指标待无泄漏复测后再报告",
    "歷史指標待無洩漏複測後再報告"
  ],
  "Do not read this as validation": [
    "示例不能作为验证结果",
    "示例不能作為驗證結果"
  ],
  "The adjustable confusion matrix is a deterministic teaching scenario, not a replay of held-out predictions. The coursework data include 4,904 duplicate rows beyond the first; 1,084 of 2,000 seeded test rows exactly recur in training. Its transform also fits during use and the threshold was selected on the test set. A grouped or deduplicated rerun with train-only preprocessing, validation selection and an untouched final test is required before reporting performance.": [
    "可调混淆矩阵是确定性的教学场景，不是留出预测回放。课程数据在首次出现之外还有 4,904 条重复记录；固定种子的 2,000 条测试记录中，有 1,084 条在训练集中完全重现。此外，变换在使用时仍拟合，阈值也在测试集上选择。报告性能前，需要分组或去重后重新运行，采用仅训练集预处理、验证集选择及独立最终测试。",
    "可調混淆矩陣是確定性的教學場景，不是留出預測回放。課程資料在首次出現之外還有 4,904 條重複記錄；固定種子的 2,000 條測試記錄中，有 1,084 條在訓練集中完全重現。此外，變換在使用時仍擬合，閾值也在測試集上選擇。報告性能前，需要分組或去重後重新執行，採用僅訓練集預處理、驗證集選擇及獨立最終測試。"
  ],
  "What-if controls": [
    "假设控制",
    "假設控制"
  ],
  "Choose the operating point": [
    "选择运行点",
    "選擇執行點"
  ],
  "Alert threshold": [
    "告警阈值",
    "告警閾值"
  ],
  "Cost of one missed attack": [
    "一次漏报攻击的成本",
    "一次漏報攻擊的成本"
  ],
  "Cost of one false alarm": [
    "一次误报的成本",
    "一次誤報的成本"
  ],
  "Reset teaching scenario": [
    "重置教学场景",
    "重置教學場景"
  ],
  "FN:FP =": [
    "漏报:误报 =",
    "漏報:誤報 ="
  ],
  "Synthetic 2,000-flow cohort": [
    "合成的 2,000 条流量记录",
    "合成的 2,000 條流量記錄"
  ],
  "Confusion matrix": [
    "混淆矩阵",
    "混淆矩陣"
  ],
  "HYPOTHETICAL": [
    "假设",
    "假設"
  ],
  "Predict benign": [
    "预测为正常",
    "預測為正常"
  ],
  "Predict attack": [
    "预测为攻击",
    "預測為攻擊"
  ],
  "Actual benign": [
    "实际正常",
    "實際正常"
  ],
  "Actual attack": [
    "实际攻击",
    "實際攻擊"
  ],
  "True negative": [
    "真负例",
    "真負例"
  ],
  "False positive": [
    "假正例",
    "假正例"
  ],
  "False negative": [
    "假负例",
    "假負例"
  ],
  "True positive": [
    "真正例",
    "真正例"
  ],
  "Total scenario cost": [
    "场景总成本",
    "場景總成本"
  ],
  "misses ×": [
    "次漏报 ×",
    "次漏報 ×"
  ],
  "false alarms ×": [
    "次误报 ×",
    "次誤報 ×"
  ],
  "Scrollable threshold-cost chart": [
    "可滚动的阈值—成本图",
    "可滾動的閾值—成本圖"
  ],
  "Relative shape · current cost assumptions": [
    "相对曲线 · 当前成本假设",
    "相對曲線 · 當前成本假設"
  ],
  "Cost by threshold": [
    "不同阈值的成本",
    "不同閾值的成本"
  ],
  "Synthetic cost curve. Current threshold {0} has total scenario cost {1}.": [
    "合成成本曲线。当前阈值 {0} 下的场景总成本为 {1}。",
    "合成成本曲線。當前閾值 {0} 下的場景總成本為 {1}。"
  ],
  "THRESHOLD 0.5": [
    "阈值 0.5",
    "閾值 0.5"
  ],
  "Current scenario": [
    "当前场景",
    "當前場景"
  ],
  "Historical test-optimised threshold (not validation)": [
    "历史测试集优化阈值（非验证）",
    "歷史測試集最佳化閾值（非驗證）"
  ],
  "Traffic proxy": [
    "交通代理变量",
    "交通代理變量"
  ],
  "Humidity": [
    "湿度",
    "溼度"
  ],
  "Noise feature": [
    "噪声特征",
    "雜訊特徵"
  ],
  "Shrinkage Lab": [
    "收缩实验室",
    "收縮實驗室"
  ],
  "Ridge & LASSO coefficient paths": [
    "岭回归与 LASSO 系数路径",
    "嶺迴歸與 LASSO 係數路徑"
  ],
  "Concept explorer": [
    "概念探索器",
    "概念探索器"
  ],
  "Real in-browser closed-form calculations": [
    "浏览器中实时闭式计算",
    "瀏覽器中實時閉式計算"
  ],
  "Orthonormal toy design · no fitted personal data": [
    "正交教学设计 · 无个人数据拟合",
    "正交教學設計 · 無個人資料擬合"
  ],
  "A mathematical miniature": [
    "数学微型例子",
    "數學微型例子"
  ],
  "This is a newly authored concept explorer, not the coursework fit. It assumes standardised, orthogonal features so shrinkage has a closed form; real correlated data requires fitting and validation.": [
    "这是新编写的概念探索器，并非课程中的拟合结果。它假设特征已标准化且相互正交，使收缩具备闭式解；真实相关数据仍需拟合与验证。",
    "這是新編寫的概念探索器，並非課程中的擬合結果。它假設特徵已標準化且相互正交，使收縮具備閉式解；真實相關資料仍需擬合與驗證。"
  ],
  "Model control": [
    "模型控制",
    "模型控制"
  ],
  "Apply a penalty": [
    "施加惩罚",
    "施加懲罰"
  ],
  "Penalty family": [
    "惩罚类型",
    "懲罰類型"
  ],
  "Ridge · L2": [
    "岭回归 · L2",
    "嶺迴歸 · L2"
  ],
  "LASSO · L1": [
    "LASSO · L1",
    "LASSO · L1"
  ],
  "Penalty strength (λ)": [
    "惩罚强度（λ）",
    "懲罰強度（λ）"
  ],
  "Orthonormal closed form": [
    "正交条件下的闭式解",
    "正交條件下的閉式解"
  ],
  "L2 continuously shrinks every signal, but does not set one exactly to zero.": [
    "L2 连续收缩每个信号，但不会将其精确置零。",
    "L2 連續收縮每個訊號，但不會將其精確置零。"
  ],
  "L1 uses soft-thresholding, so weaker signals can become exactly zero.": [
    "L1 使用软阈值，因此较弱信号可能精确变为零。",
    "L1 使用軟閾值，因此較弱訊號可能精確變為零。"
  ],
  "Live client-side calculation": [
    "客户端实时计算",
    "客戶端實時計算"
  ],
  "Coefficient path": [
    "系数路径",
    "係數路徑"
  ],
  "Scrollable regularisation coefficient-path chart": [
    "可滚动的正则化系数路径图",
    "可滾動的正則化係數路徑圖"
  ],
  "{0} coefficient paths at lambda {1}. {2} of 4 coefficients are zero.": [
    "λ = {1} 时的{0}系数路径。4 个系数中有 {2} 个为零。",
    "λ = {1} 時的{0}係數路徑。4 個係數中有 {2} 個為零。"
  ],
  "/4 exactly zero.": [
    "/4 个精确为零。",
    "/4 個精確為零。"
  ],
  "The active set changes at each soft-threshold.": [
    "活跃集在每个软阈值处改变。",
    "活躍集在每個軟閾值處改變。"
  ],
  "Ridge retains the full set.": [
    "岭回归保留全部特征。",
    "嶺迴歸保留全部特徵。"
  ],
  "Experience (Z) · confounder": [
    "经验（Z）· 混杂变量",
    "經驗（Z）· 混雜變量"
  ],
  "Treatment (T)": [
    "处理（T）",
    "處理（T）"
  ],
  "Outcome (Y)": [
    "结果（Y）",
    "結果（Y）"
  ],
  "Response flag (C) · collider": [
    "回应标记（C）· 碰撞变量",
    "回應標記（C）· 碰撞變量"
  ],
  "Uniform policy": [
    "均匀策略",
    "均勻策略"
  ],
  "Conservative policy": [
    "保守策略",
    "保守策略"
  ],
  "Challenger policy": [
    "挑战者策略",
    "挑戰者策略"
  ],
  "Counterfactual policy": [
    "反事实策略",
    "反事實策略"
  ],
  "Logged-policy replay": [
    "日志策略回放",
    "日誌策略回放"
  ],
  "LOCAL CSV ROWS": [
    "本地 CSV 记录",
    "本地 CSV 記錄"
  ],
  "Evaluation policy": [
    "评估策略",
    "評估策略"
  ],
  "Logger overlap quality": [
    "日志策略重叠程度",
    "日誌策略重疊程度"
  ],
  "SWITCH-DR threshold τ": [
    "SWITCH-DR 阈值 τ",
    "SWITCH-DR 閾值 τ"
  ],
  "Clip importance weights": [
    "截断重要性权重",
    "截斷重要性權重"
  ],
  "A bias–variance sensitivity control, not a free stability improvement.": [
    "这是偏差—方差敏感性控制，稳定性的改善有其代价。",
    "這是偏差—方差敏感性控制，穩定性的改善有其代價。"
  ],
  "Maximum applied weight": [
    "最大应用权重",
    "最大應用權重"
  ],
  "Lower Available sensor budget from £3,500 to £2,500. See which signal remains and how prediction error changes.": ["把可用传感器预算从 £3,500 降到 £2,500，查看还保留了哪个信号，以及预测误差怎样变化。", "把可用感測器預算從 £3,500 降到 £2,500，查看還保留了哪個訊號，以及預測誤差怎樣變化。"],
  "Policy estimates": [
    "策略估计",
    "策略估計"
  ],
  "Same log, five estimators": [
    "同一日志，五种估计量",
    "同一日誌，五種估計量"
  ],
  "ESS": [
    "ESS",
    "ESS"
  ],
  "reward model only": [
    "仅奖励模型",
    "僅獎勵模型"
  ],
  "estimated value": [
    "估计价值",
    "估計價值"
  ],
  "Max raw weight": [
    "最大原始权重",
    "最大原始權重"
  ],
  "ESS share": [
    "ESS 比例",
    "ESS 比例"
  ],
  "PROPENSITY < 0.20": [
    "倾向概率 < 0.20",
    "傾向機率 < 0.20"
  ],
  "Clipped rows": [
    "已截断行",
    "已截斷記錄"
  ],
  "Scrollable synthetic logged-policy evidence table": [
    "可滚动的合成策略日志证据表",
    "可滾動的合成策略日誌證據表"
  ],
  "Log": [
    "日志",
    "日誌"
  ],
  "Seg.": [
    "分组",
    "分組"
  ],
  "Raw weight {0}": [
    "原始权重 {0}",
    "原始權重 {0}"
  ],
  "Source mechanic:": [
    "原始机制：",
    "原始機制："
  ],
  "the audited Week 11 code consumes (context, action, reward, recorded behaviour propensity), fits one ridge reward model per arm, and evaluates IPS, SNIPS, Direct, DR and SWITCH-DR. This deterministic browser log is loaded from a schema-checked local CSV; it demonstrates estimator mechanics, not a deployed policy result.": [
    "第 11 周代码读取上下文、动作、奖励和记录的行为倾向概率，为每个臂拟合岭回归奖励模型，并评估 IPS、SNIPS、Direct、DR 和 SWITCH-DR。浏览器从经过结构检查的本地 CSV 读取确定性日志，用于展示估计机制，不代表已部署策略的效果。",
    "第 11 周程式碼讀取上下文、動作、獎勵和記錄的行為傾向機率，為每個臂擬合嶺迴歸獎勵模型，並評估 IPS、SNIPS、Direct、DR 和 SWITCH-DR。瀏覽器從經過結構檢查的本地 CSV 讀取確定性日誌，用於展示估計機制，不代表已部署策略的效果。"
  ],
  "Collider opened": [
    "碰撞路径已打开",
    "碰撞路徑已打開"
  ],
  "Backdoor blocked": [
    "后门路径已阻断",
    "後門路徑已阻斷"
  ],
  "Backdoor remains open": [
    "后门路径仍开放",
    "後門路徑仍開放"
  ],
  "Decision Lab": [
    "决策实验室",
    "決策實驗室"
  ],
  "Causal adjustment & off-policy evaluation": [
    "因果调整与离策略评估",
    "因果調整與離策略評估"
  ],
  "Interactive examples": [
    "互动示例",
    "互動範例"
  ],
  "Two distinct chapters · causal adjustment + OPE": [
    "两个独立章节 · 因果调整与 OPE",
    "兩個獨立章節 · 因果調整與 OPE"
  ],
  "No assessed text, private logs or real decisions": [
    "不使用考核文本、私有日志或真实决策",
    "不使用考核文本、私有日誌或真實決策"
  ],
  "Two ways to study decisions": [
    "研究决策的两种方式",
    "研究決策的兩種方式"
  ],
  "The causal chapter asks whether an adjustment set blocks the displayed backdoor path. The OPE chapter asks what a counterfactual policy would have earned from logged bandit feedback. Both use synthetic browser fixtures and keep their assumptions visible.": [
    "因果章节检验调整集合是否阻断图中的后门路径。OPE 章节估计反事实策略在已记录的多臂老虎机反馈下会获得多少奖励。两者均采用合成浏览器样例，并公开假设。",
    "因果章節檢驗調整集合是否阻斷圖中的後門路徑。OPE 章節估計反事實策略在已記錄的多臂老虎機回饋下會獲得多少獎勵。兩者均採用合成瀏覽器樣例，並公開假設。"
  ],
  "Decision evidence lab chapter": [
    "决策证据实验章节",
    "決策證據實驗章節"
  ],
  "01 · Causal adjustment": [
    "01 · 因果调整",
    "01 · 因果調整"
  ],
  "02 · Off-policy evaluation": [
    "02 · 离策略评估",
    "02 · 離策略評估"
  ],
  "Clickable graph": [
    "可点击关系图",
    "可點擊關係圖"
  ],
  "Backdoors & colliders": [
    "后门与碰撞变量",
    "後門與碰撞變量"
  ],
  "Clear set": [
    "清空集合",
    "清空集合"
  ],
  "causal effect": [
    "因果效应",
    "因果效應"
  ],
  "backdoor": [
    "后门路径",
    "後門路徑"
  ],
  "collider path": [
    "碰撞路径",
    "碰撞路徑"
  ],
  "ADJUSTING": [
    "已调整",
    "已調整"
  ],
  "CONFOUNDER": [
    "混杂变量",
    "混雜變量"
  ],
  "Treatment": [
    "处理",
    "處理"
  ],
  "EXPOSURE": [
    "暴露",
    "暴露"
  ],
  "Outcome": [
    "结果",
    "結果"
  ],
  "RESPONSE": [
    "回应",
    "回應"
  ],
  "Response flag": [
    "回应标记",
    "回應標記"
  ],
  "COLLIDER": [
    "碰撞变量",
    "碰撞變量"
  ],
  "Selected node": [
    "所选节点",
    "所選節點"
  ],
  "IPW diagnostic": [
    "IPW 诊断",
    "IPW 診斷"
  ],
  "Overlap stress test": [
    "重叠压力测试",
    "重疊壓力測試"
  ],
  "Toy data": [
    "教学数据",
    "教學資料"
  ],
  "Propensity overlap quality": [
    "倾向概率重叠程度",
    "傾向機率重疊程度"
  ],
  "Clip applied weights at 10": [
    "将应用权重截断于 10",
    "將應用權重截斷於 10"
  ],
  "Reduces variance, but changes the estimand and may add bias.": [
    "可减少方差，但会改变估计目标，并可能引入偏差。",
    "可減少方差，但會改變估計目標，並可能引入偏差。"
  ],
  "Hájek ATE toy": [
    "Hájek ATE 教学例",
    "Hájek ATE 教學例"
  ],
  "outcome units": [
    "结果单位",
    "結果單位"
  ],
  "Weight variance": [
    "权重方差",
    "權重方差"
  ],
  "lower is steadier": [
    "越低越稳定",
    "越低越穩定"
  ],
  "EFFECTIVE N": [
    "有效样本数",
    "有效樣本數"
  ],
  "Applied inverse-propensity weights for 12 synthetic units": [
    "12 个合成个体的逆倾向概率权重",
    "12 個合成個體的逆傾向機率權重"
  ],
  "Treated": [
    "处理组",
    "處理組"
  ],
  "Control": [
    "对照组",
    "對照組"
  ],
  "max w": [
    "最大权重",
    "最大權重"
  ],
  "Unit {0}: weight {1}": [
    "个体 {0}：权重 {1}",
    "個體 {0}：權重 {1}"
  ],
  "Calculation:": [
    "计算：",
    "計算："
  ],
  "stabilised (Hájek) treated mean minus control mean using inverse observed-action propensities. Exchangeability, positivity and consistency remain identification assumptions; a tidy ATE number does not verify them.": [
    "使用实际动作倾向概率的倒数，计算稳定化的 Hájek 处理组均值减去对照组均值。可交换性、正值性和一致性仍是识别假设；整齐的 ATE 数值并不能验证这些假设。",
    "使用實際動作傾向機率的倒數，計算穩定化的 Hájek 處理組均值減去對照組均值。可交換性、正值性和一致性仍是識別假設；整齊的 ATE 數值並不能驗證這些假設。"
  ],
  "5-fold cross-validation RMSE": [
    "五折交叉验证 RMSE",
    "五折交叉驗證 RMSE"
  ],
  "reported test RMSE": [
    "报告的测试 RMSE",
    "報告的測試 RMSE"
  ],
  "Turn source data quality and model evidence into an explicit trade-off between sensor cost, predictive value and interpretability.": [
    "根据原始数据质量与模型证据，明确权衡传感器成本、预测价值和可解释性。",
    "根據原始資料品質與模型證據，明確權衡感測器成本、預測價值和可解釋性。"
  ],
  "Change the sensor budget and interpretability preference, then compare the feasible choices.": [
    "改变传感器预算与可解释性偏好，再比较可行选择。",
    "改變感測器預算與可解釋性偏好，再比較可行選擇。"
  ],
  "The browser-only recommendation moves along a constrained frontier; it is not a live procurement or deployment decision.": [
    "浏览器建议沿受约束的比较范围移动；它不是实时采购或部署决策。",
    "瀏覽器建議沿受約束的比較範圍移動；它不是實時採購或部署決策。"
  ],
  "The ranking blends source-recorded test R² with an explicitly authored transparency score. It is not source model selection.": [
    "排名将原项目报告的测试 R² 与本页面定义的透明度分数结合，不代表原项目的模型选择。",
    "排名將原專案報告的測試 R² 與本頁面定義的透明度分數結合，不代表原專案的模型選擇。"
  ],
  "The planner selects the lowest-error reported configuration that fits this ceiling.": [
    "规划器从预算内的已报告配置中选择误差最低的一项。",
    "規劃器從預算內的已報告配置中選擇誤差最低的一項。"
  ],
  "Show how false-positive and false-negative costs change a classifier threshold—and why leaked historical evidence cannot validate it.": [
    "展示误报和漏报成本如何影响分类阈值，并解释存在数据泄漏的历史证据为何不能验证性能。",
    "展示誤報和漏報成本如何影響分類閾值，並解釋存在資料洩漏的歷史證據為何不能驗證性能。"
  ],
  "Change the cost assumptions and threshold, then inspect the audit and rerun requirements.": [
    "调整成本假设与阈值，再查看数据检查结果和重新评估要求。",
    "調整成本假設與閾值，再查看資料檢查結果和重新評估要求。"
  ],
  "The hypothetical cost balance changes, while the performance claim remains withheld until a leakage-safe evaluation exists.": [
    "假设成本平衡会变化；在无泄漏评估完成之前，不报告性能结论。",
    "假設成本平衡會變化；在無洩漏評估完成之前，不報告性能結論。"
  ],
  "Lower values flag more traffic; higher values suppress alerts.": [
    "阈值较低时标记更多流量；阈值较高时减少告警。",
    "閾值較低時標記更多流量；閾值較高時減少告警。"
  ],
  "Make regularisation visible: Ridge continuously shrinks coefficients, while LASSO can remove them from the active model.": [
    "直观展示正则化：岭回归连续收缩系数，LASSO 则可将特征移出活跃模型。",
    "直觀展示正則化：嶺迴歸連續收縮係數，LASSO 則可將特徵移出活躍模型。"
  ],
  "Raise lambda and switch between Ridge and LASSO.": [
    "增大 λ，并切换岭回归与 LASSO。",
    "增大 λ，並切換嶺迴歸與 LASSO。"
  ],
  "Coefficient magnitudes and the active set change through real in-browser toy calculations, not a replay of the source notebook fit.": [
    "系数大小和活跃集由浏览器中的教学计算实时改变，不是原笔记本拟合的回放。",
    "係數大小和活躍集由瀏覽器中的教學計算實時改變，不是原筆記本擬合的回放。"
  ],
  "Move λ right to penalise larger coefficients more strongly.": [
    "将 λ 向右移动，加大对较大系数的惩罚。",
    "將 λ 向右移動，加大對較大系數的懲罰。"
  ],
  "A common cause of treatment and outcome. Adjusting for Z blocks the backdoor path T ← Z → Y in this toy graph.": [
    "处理与结果的共同原因。在这个简化关系图中，调整 Z 会阻断后门路径 T ← Z → Y。",
    "處理與結果的共同原因。在這個簡化關係圖中，調整 Z 會阻斷後門路徑 T ← Z → Y。"
  ],
  "The intervention or policy whose effect is being estimated. Its direct arrow points toward the outcome.": [
    "需要估计效应的干预或策略。它的直接箭头指向结果。",
    "需要估計效應的干預或策略。它的直接箭頭指向結果。"
  ],
  "The measured response. Causal interpretation needs assumptions beyond any weighting calculation.": [
    "测量得到的响应。因果解释需要加权计算之外的假设。",
    "測量得到的響應。因果解釋需要加權計算之外的假設。"
  ],
  "A shared effect of treatment and outcome. Conditioning on C opens T → C ← Y and can introduce bias.": [
    "处理与结果的共同结果。以 C 为条件会打开 T → C ← Y，可能引入偏差。",
    "處理與結果的共同結果。以 C 為條件會打開 T → C ← Y，可能引入偏差。"
  ],
  "Assigns each of the two synthetic actions with probability 0.5. This is the easiest overlap check.": [
    "以 0.5 的概率分配两种合成动作，适合首先检查重叠。",
    "以 0.5 的機率分配兩種合成動作，適合首先檢查重疊。"
  ],
  "Moves gradually toward action 1 as the context segment increases, staying relatively close to the logger.": [
    "随着上下文分组增加，逐步偏向动作 1，同时与日志策略保持相对接近。",
    "隨著上下文分組增加，逐步偏向動作 1，同時與日誌策略保持相對接近。"
  ],
  "Reverses the logger’s broad preference. Importance weights expose where the log has little support for that change.": [
    "反转日志策略的总体偏好。重要性权重显示日志在哪些位置缺乏支持这一变化的证据。",
    "反轉日誌策略的總體偏好。重要性權重顯示日誌在哪些位置缺乏支持這一變化的證據。"
  ],
  "Lower overlap makes some logged actions unlikely under the behaviour policy, increasing importance weights.": [
    "重叠较低时，某些已记录动作在行为策略下较不可能，从而增大重要性权重。",
    "重疊較低時，某些已記錄動作在行為策略下較不可能，從而增大重要性權重。"
  ],
  "Use the DR correction at or below τ; fall back to the direct reward model above it.": [
    "权重不超过 τ 时使用 DR 修正；超过时退回直接奖励模型。",
    "權重不超過 τ 時使用 DR 修正；超過時退回直接獎勵模型。"
  ],
  "{0}/{1} rows are currently clipped; report this fraction with the estimate.": [
    "当前有 {0}/{1} 行被截断；请与估计值一起报告这一比例。",
    "目前有 {0}/{1} 筆記錄被截斷；請與估計值一起報告這個比例。"
  ],
  "Conditioning on C creates a non-causal association. Remove C from the adjustment set.": [
    "以 C 为条件会制造非因果关联。请将 C 移出调整集合。",
    "以 C 為條件會製造非因果關聯。請將 C 移出調整集合。"
  ],
  "Z blocks the displayed backdoor path. This is a graphical criterion, not proof of identification.": [
    "Z 阻断图中的后门路径。这是图结构准则，并非识别成立的证明。",
    "Z 阻斷圖中的後門路徑。這是圖結構準則，並非識別成立的證明。"
  ],
  "T ← Z → Y can confound the observed treatment–outcome association.": [
    "T ← Z → Y 可能混杂观测到的处理—结果关联。",
    "T ← Z → Y 可能混雜觀測到的處理—結果關聯。"
  ],
  "Separate two often-confused questions: estimating an intervention effect and evaluating a new policy from logged decisions.": [
    "区分两个常混淆的问题：估计干预效应，以及根据决策日志评估新策略。",
    "區分兩個常混淆的問題：估計干預效應，以及根據決策日誌評估新策略。"
  ],
  "Open a causal path, then switch to OPE and reduce overlap for the challenger policy.": [
    "打开一条因果路径，再切换至 OPE，降低挑战者策略的重叠。",
    "打開一條因果路徑，再切換至 OPE，降低挑戰者策略的重疊。"
  ],
  "Invalid adjustment paths, effective sample size and estimator disagreement reveal when a decision claim loses support.": [
    "无效的调整路径、有效样本量和估计量间的分歧揭示了决策结论何时失去支持。",
    "無效的調整路徑、有效樣本量和估計量間的分歧揭示了決策結論何時失去支持。"
  ],
  "Poor overlap makes the observed action unlikely for some units and inflates inverse weights.": [
    "重叠较差时，部分个体的观测动作较不可能出现，逆倾向权重随之增大。",
    "重疊較差時，部分個體的觀測動作較不可能出現，逆傾向權重隨之增大。"
  ],
  "kernel": [
    "核方法",
    "核方法"
  ],
  "full research model": [
    "完整研究模型",
    "完整研究模型"
  ],
  "IPS": [
    "逆倾向评分（IPS）",
    "逆傾向評分（IPS）"
  ],
  "SNIPS": [
    "自归一化 IPS",
    "自歸一化 IPS"
  ],
  "Direct": [
    "直接法",
    "直接法"
  ],
  "DR": [
    "双重稳健（DR）",
    "雙重穩健（DR）"
  ],
  "SWITCH-DR": [
    "切换双重稳健（SWITCH-DR）",
    "切換雙重穩健（SWITCH-DR）"
  ],
  "I made a small calculator to show how a model can rely less on noisy inputs. Ridge reduces every input's weight; LASSO can remove weak inputs completely.": ["我制作了一个小计算器，展示模型如何减少对含噪输入的依赖。Ridge 会降低每个输入的权重；LASSO 可以完全去掉较弱的输入。", "我製作了一個小計算器，展示模型如何減少對含雜訊輸入的依賴。Ridge 會降低每個輸入的權重；LASSO 可以完全移除較弱的輸入。"],
  "Select LASSO and move Penalty strength (λ) to the right. Watch coefficients reach zero as weak inputs disappear.": ["选择 LASSO，把惩罚强度（λ）向右调，观察较弱的输入消失时系数降至零。", "選擇 LASSO，把懲罰強度（λ）向右調，觀察較弱的輸入消失時係數降至零。"],
  "RMSE measures carbon-monoxide prediction error in mg/m³. Lower is closer to the measured concentration.": ["RMSE 以 mg/m³ 衡量一氧化碳预测误差。数值越低，预测越接近实测浓度。", "RMSE 以 mg/m³ 衡量一氧化碳預測誤差。數值越低，預測越接近實測濃度。"],
  "Raise Alert threshold to suppress more alerts. Compare the missed attacks and false alarms below.": ["提高警报阈值以减少警报，再比较下方漏报攻击和误报的数量。", "提高警報閾值以減少警報，再比較下方漏報攻擊和誤報的數量。"],
  "A zero coefficient means an input is unused. These are exact calculations on a simple teaching example; my air-quality coursework fit is a separate result.": ["系数为零表示该输入不再使用。这里是一个简单教学示例的精确计算；我的空气质量课程研究拟合是另一个结果。", "係數為零表示該輸入不再使用。這裡是一個簡單教學範例的精確計算；我的空氣品質課程研究擬合是另一個結果。"],
  "I built two worked examples: finding whether a treatment causes an outcome, and estimating how a new decision rule might perform using old decisions.": ["我建立了两个完整示例：判断处理是否引起结果，以及利用以往决策估计新决策规则的表现。", "我建立了兩個完整範例：判斷處理是否引起結果，以及利用以往決策估計新決策規則的表現。"],
  "Click Experience (Z) in the causal graph to account for a factor that affects both treatment and outcome.": ["点击因果图中的经验（Z），考虑这个同时影响处理与结果的因素。", "點選因果圖中的經驗（Z），考慮這個同時影響處理與結果的因素。"],
  "A valid comparison closes the shared-cause path without opening the response-flag path. The policy chapter separately tests whether old decisions cover a new rule.": ["有效比较会关闭共同原因路径，同时避免打开响应标记路径。策略章节另外检查以往决策是否足以涵盖新规则。", "有效比較會關閉共同原因路徑，同時避免開啟回應標記路徑。策略章節另外檢查以往決策是否足以涵蓋新規則。"],
  "Switch off the CO sensor. Watch the balanced monitor fall back to the benzene-only design, then restore the sensor.": ["关闭 CO 传感器，观察均衡方案退回仅使用苯信号的方案，再恢复传感器。", "關閉 CO 感測器，觀察均衡方案退回只使用苯訊號的方案，再恢復感測器。"],
  "What if a sensor stops reporting?": ["如果传感器停止提供读数呢？", "如果感測器停止提供讀值呢？"],
  "All signals available": ["所有信号可用", "所有訊號可用"],
  "CO sensor offline": ["CO 传感器离线", "CO 感測器離線"],
  "Benzene signal offline": ["苯信号离线", "苯訊號離線"],
  "Reset monitor": ["重置监测方案", "重設監測方案"],
  "Reported designs available under this outage": ["当前故障下仍可使用的已记录方案", "目前故障下仍可使用的已記錄方案"],
  "No recorded design can run": ["没有可运行的已记录方案", "沒有可執行的已記錄方案"],
  "Every recorded design needs the benzene signal. I have not measured a replacement configuration, so no prediction error is shown.": ["每个已记录方案都需要苯信号。我尚未测量替代配置，因此不显示预测误差。", "每個已記錄方案都需要苯訊號。我尚未量測替代設定，因此不顯示預測誤差。"],
  "The outage experiment checks which recorded inputs are still present. It does not refit a model or estimate failure-time accuracy.": ["故障实验检查哪些已记录输入仍然可用，不会重新拟合模型或估计故障期间的准确率。", "故障實驗檢查哪些已記錄輸入仍然可用，不會重新擬合模型或估計故障期間的準確率。"],
  "Choose a rare-attack day. The detector has the same rate functions, but far fewer alerts now correspond to real attacks.": ["选择攻击罕见的一天。检测器的检出率和误报率函数不变，但警报中真正的攻击占比会大幅下降。", "選擇攻擊罕見的一天。偵測器的檢出率和誤報率函數不變，但警報中真正的攻擊占比會大幅下降。"],
  "Balanced test cohort": ["均衡测试样本", "均衡測試樣本"],
  "Rare-attack day": ["攻击罕见的一天", "攻擊罕見的一天"],
  "Attack prevalence": ["攻击比例", "攻擊比例"],
  "Change how many of the 2,000 flows are attacks. The detector's rate functions stay the same.": ["改变 2,000 条流量中攻击的数量。检测器的检出率和误报率函数保持不变。", "改變 2,000 筆流量中攻擊的數量。偵測器的檢出率和誤報率函數保持不變。"],
  "alerts ·": ["条警报 ·", "筆警報 ·"],
  "% actually attacks": ["% 为真正攻击", "% 為真正攻擊"],
  "attack alerts /": ["条攻击警报／", "筆攻擊警報／"],
  "false alarms": ["条误报", "筆誤報"],
  "attacks among 2,000 flows. This is a fictional base-rate experiment.": ["次攻击，来自 2,000 条流量。这是虚构的基础比例实验。", "次攻擊，來自 2,000 筆流量。這是虛構的基礎比例實驗。"],
  "{0} alerts · {1}% actually attacks": ["{0} 条警报 · {1}% 为真正攻击", "{0} 筆警報 · {1}% 為真正攻擊"],
  "{0} attack alerts / {1} false alarms": ["{0} 条攻击警报／{1} 条误报", "{0} 筆攻擊警報／{1} 筆誤報"],
  "{0} attacks among 2,000 flows. This is a fictional base-rate experiment.": ["2,000 条流量中有 {0} 次攻击。这是虚构的基础比例实验。", "2,000 筆流量中有 {0} 次攻擊。這是虛構的基礎比例實驗。"],
  "Move Noise feature in the prediction desk. Compare its effect before and after LASSO removes that input; then switch to Ridge.": ["在预测台调整噪声特征，比较 LASSO 移除该输入前后的影响，再切换到岭回归。", "在預測台調整雜訊特徵，比較 LASSO 移除該輸入前後的影響，再切換到嶺迴歸。"],
  "Try a new observation": ["尝试新的观测值", "嘗試新的觀測值"],
  "How much can a noisy input move the prediction?": ["含噪输入能让预测改变多少？", "含雜訊輸入能讓預測改變多少？"],
  "Reset prediction desk": ["重置预测台", "重設預測台"],
  "Noise uncertainty ±": ["噪声不确定范围 ±", "雜訊不確定範圍 ±"],
  "Prediction = the sum of each input × its coefficient. The interval varies only the noise feature; it is a sensitivity range, not a confidence interval.": ["预测值等于各输入与其系数乘积的总和。区间只改变噪声特征；这是敏感度范围，而非置信区间。", "預測值等於各輸入與其係數乘積的總和。區間只改變雜訊特徵；這是敏感度範圍，而非信賴區間。"],
  "Model without penalty": ["无惩罚模型", "無懲罰模型"],
  "Model with penalty": ["当前惩罚模型", "目前懲罰模型"],
  "to": ["至", "至"],
  "· span": ["· 幅度", "· 幅度"],
  "{0} to {1} · span {2}": ["{0} 至 {1} · 幅度 {2}", "{0} 至 {1} · 幅度 {2}"],
  "Noise is unused: changing it cannot move this prediction.": ["噪声输入未被使用：改变它不会影响此预测。", "雜訊輸入未被使用：改變它不會影響此預測。"],
  "Noise still contributes: changing it moves this prediction.": ["噪声仍有贡献：改变它会影响此预测。", "雜訊仍有貢獻：改變它會影響此預測。"],
  "Reset policy experiment": ["重置策略实验", "重設策略實驗"],
  "Reward-model bias": ["奖励模型偏差", "獎勵模型偏差"],
  "Shift both predicted rewards and keep them within 0–1. IPS uses observed rewards, so it does not change; Direct and DR respond differently.": ["同时调整两个预测奖励，并将它们限制在 0–1。IPS 使用观测奖励，因此不变；直接法和 DR 的响应不同。", "同時調整兩個預測獎勵，並將它們限制在 0–1。IPS 使用觀測獎勵，因此不變；直接法和 DR 的反應不同。"],
  "Inspect one logged decision": ["检查一条已记录决策", "檢查一筆已記錄決策"],
  "DR contribution:": ["DR 贡献：", "DR 貢獻："],
  "Target prediction": ["目标策略预测", "目標策略預測"],
  "+ correction": ["＋修正项", "＋修正項"],
  "Observed reward": ["观测奖励", "觀測獎勵"],
  "− predicted logged reward": ["－该决策的预测奖励", "－該決策的預測獎勵"],
  ", multiplied by weight": ["，乘以权重", "，乘以權重"],
  "DR contribution: {0}": ["DR 贡献：{0}", "DR 貢獻：{0}"],
  "Target prediction {0} + correction {1}": ["目标策略预测 {0} ＋修正项 {1}", "目標策略預測 {0} ＋修正項 {1}"],
  "Observed reward {0} − predicted logged reward {1}, multiplied by weight {2}.": ["观测奖励 {0} －该决策的预测奖励 {1}，再乘以权重 {2}。", "觀測獎勵 {0} －該決策的預測獎勵 {1}，再乘以權重 {2}。"],
  "Try a positive model bias. The residual correction can offset the optimistic prediction, but weak overlap and finite data still limit the estimate.": ["尝试正向模型偏差。残差修正可以抵消乐观预测，但重叠不足与有限数据仍限制估计。", "嘗試正向模型偏差。殘差修正可以抵消樂觀預測，但重疊不足與有限資料仍限制估計。"],
  "A fictional 200-person cohort": ["虚构的 200 人样本", "虛構的 200 人樣本"],
  "Can a helpful treatment look harmful?": ["有效的处理会看起来有害吗？", "有效的處理會看起來有害嗎？"],
  "Reset cohort": ["重置样本", "重設樣本"],
  "Experienced share in treatment": ["处理组中经验较多者的比例", "處理組中經驗較多者的比例"],
  "Lower the share to send treatment mainly to less-experienced people. The control changes group composition, not the within-group success rates.": ["降低比例，让处理主要集中于经验较少的人。此控件改变组别构成，不会改变组内的成功率。", "降低比例，讓處理主要集中於經驗較少的人。此控制項改變組別組成，不會改變組內的成功率。"],
  "Less experienced": ["经验较少", "經驗較少"],
  "More experienced": ["经验较多", "經驗較多"],
  "treated ·": ["人接受处理 ·", "人接受處理 ·"],
  "% chance of success": ["% 成功率", "% 成功率"],
  "controls ·": ["人作为对照 ·", "人作為對照 ·"],
  "{0} treated · {1}% chance of success": ["{0} 人接受处理 · {1}% 成功率", "{0} 人接受處理 · {1}% 成功率"],
  "{0} controls · {1}% chance of success": ["{0} 人作为对照 · {1}% 成功率", "{0} 人作為對照 · {1}% 成功率"],
  "No valid adjusted estimate": ["没有有效的调整估计", "沒有有效的調整估計"],
  "Compare within experience groups": ["在相同经验组内比较", "在相同經驗組內比較"],
  "Pooled comparison": ["合并比较", "合併比較"],
  "Remove the response flag from the adjustment set.": ["从调整集合中移除响应标记。", "從調整集合中移除回應標記。"],
  "{0} percentage points": ["{0} 个百分点", "{0} 個百分點"],
  "The response flag is affected by both treatment and outcome. Conditioning on it can create a misleading association.": ["响应标记同时受处理与结果影响。以它为条件可能产生误导关联。", "回應標記同時受處理與結果影響。以它為條件可能產生誤導關聯。"],
  "Treatment helps by 10 points in both groups. Equal group weighting recovers that constructed effect.": ["两组的处理都提高了 10 个百分点。采用相等的组权重可以恢复这个预设效果。", "兩組的處理都提高了 10 個百分點。採用相等的組權重可以恢復這個預設效果。"],
  "The pooled rates mix different experience levels. This association can reverse the within-group effect.": ["合并比率混合了不同经验水平，因此关联方向可能与组内效果相反。", "合併比率混合了不同經驗水準，因此關聯方向可能與組內效果相反。"],
  "I constructed these success rates to demonstrate confounding. They are not measured treatment results; the graph below states the required assumptions.": ["我构造这些成功率来演示混杂现象。它们不是实测处理结果；下方图示列出所需假设。", "我建構這些成功率來展示混雜現象。它們不是實測處理結果；下方圖示列出所需假設。"],
  "Compare the pooled result with the experience groups. A negative pooled difference becomes positive when the shared cause is accounted for.": ["比较合并结果与经验分组。考虑共同原因后，负向的合并差异会变为正向。", "比較合併結果與經驗分組。考慮共同原因後，負向的合併差異會變為正向。"],
  "Restore the missing signal to make the other designs available.": ["恢复缺失信号，其他方案才会重新可用。", "恢復缺失訊號，其他方案才會重新可用。"],
  "Change the cost assumptions": ["调整成本假设", "調整成本假設"],
  "Change the other inputs": ["调整其他输入", "調整其他輸入"],
  "Prediction:": ["预测：", "預測："],
  "· without penalty": ["· 无惩罚", "· 無懲罰"],
  "Prediction: {0} · without penalty {1}": ["预测：{0} · 无惩罚 {1}", "預測：{0} · 無懲罰 {1}"],
  "Effect of model bias": ["模型偏差的影响", "模型偏差的影響"],
  "The observed rewards stay fixed. Direct follows the model; DR also adds the residual correction.": ["观测奖励保持不变。直接法随模型变化；DR 还加入残差修正。", "觀測獎勵保持不變。直接法隨模型變化；DR 還加入殘差修正。"],
  "Move Reward-model bias. Compare Direct and DR with the unchanged IPS estimate, then select L-01 to inspect the correction.": ["调整奖励模型偏差。比较直接法、DR 与保持不变的 IPS 估计，然后选择 L-01 查看修正过程。", "調整獎勵模型偏差。比較直接法、DR 與保持不變的 IPS 估計，然後選擇 L-01 查看修正過程。"],
  "Observed rewards stay fixed. Direct follows the model, while DR adds a weighted residual correction; these fictional logs cannot establish a real policy's performance.": ["观测奖励保持不变。直接法随模型变化，DR 则加入加权残差修正；这些虚构记录不能确定真实策略的表现。", "觀測獎勵保持不變。直接法隨模型變化，DR 則加入加權殘差修正；這些虛構紀錄不能確定真實策略的表現。"],
  "In my coursework I chose two signals for £3,500, under a hypothetical £4,000 limit. Their five-fold cross-validation RMSE was 0.829, compared with 0.921 for the £2,500 single-signal option. In this planner you can see what happens if one of those inputs goes missing.": ["在课程作业中，假设预算上限是 4,000 英镑，我选了总价 3,500 英镑的两种信号。五折交叉验证 RMSE 为 0.829，2,500 英镑的单信号方案则为 0.921。你可以用这个规划工具看看缺少其中一种输入会发生什么。", "在課堂作業中，假設預算上限是 4,000 英鎊，我選了總價 3,500 英鎊的兩種訊號。五折交叉驗證 RMSE 為 0.829，2,500 英鎊的單訊號方案則為 0.921。你可以用這個規劃工具看看少了其中一種輸入會怎樣。"],
  "I compared the £2,500 and £3,500 designs with five-fold cross-validation. The £10,700 point comes from a separate RBF kernel ridge test. The dashed line connects results measured in different ways. Before buying sensors I would test every proposed configuration under the same conditions.": ["我用五折交叉验证比较了 2,500 英镑和 3,500 英镑的方案。10,700 英镑的点来自单独的径向基核岭回归测试。虚线连接的是用不同方法测得的结果。如果要买传感器，我会先在相同条件下测试所有备选方案。", "我用五折交叉驗證比較 2,500 英鎊和 3,500 英鎊的方案。10,700 英鎊的點來自另一項徑向基核嶺迴歸測試。虛線連接的是用不同方式量得的結果。如果要買感測器，我會先用相同條件測試所有備選方案。"],
} satisfies ProjectCopyTable;
