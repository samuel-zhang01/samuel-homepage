import type { ProjectCopyTable } from "@/lib/projectCopy";

/** Reviewed project descriptions and career context; names and scientific quantities stay intact. */
export const projectNarrativeCopy = {
  "RegionSpoof UK": ["RegionSpoof UK", "RegionSpoof UK"],
  "I spoofed my Mac’s sales region to enable Apple Intelligence. With the UK code, the on-device model generated text and Siri answered a calculation I typed.": ["为了启用 Apple Intelligence，我让 Mac 将销售地区报告为英国。更改后，设备端模型生成了文本，Siri 也回答了我键入的算术题。", "為了啟用 Apple Intelligence，我讓 Mac 將銷售地區回報為英國。更改後，裝置端模型產生了文字，Siri 也回答了我鍵入的算術題。"],
  "APPLE INTELLIGENCE ON A MAC": ["Mac 上的 Apple Intelligence", "Mac 上的 Apple Intelligence"],
  "The extension changes the sales code in memory from CH/A to B/A. It leaves the manufacturing country, firmware and Apple Account alone. On my M4 Pro, the experiment came at a security cost. I ran the test with kernel extension signing and kernel integrity checks disabled.": ["扩展把内存中的销售代码从 CH/A 改为 B/A，制造国、固件和 Apple 账户保持不变。这项实验有安全代价。我的 M4 Pro 在测试时关闭了内核扩展签名和内核完整性检查，削弱了系统保护。", "延伸功能把記憶體中的銷售代碼從 CH/A 改為 B/A，製造國、韌體和 Apple 帳號維持不變。這項實驗有安全代價。我的 M4 Pro 在測試時關閉了核心延伸功能簽章和核心完整性檢查，降低了系統防護。"],
  "Only the UK sales code is built into version 1.0.1. The installer checks the Mac’s architecture and macOS build before it proceeds.": ["1.0.1 版只内置了英国销售代码。安装程序会先检查 Mac 的架构和 macOS 构建版本。", "1.0.1 版只內建英國銷售代碼。安裝程式會先檢查 Mac 的架構和 macOS 建置版本。"],
  "The checker reads all three eligibility answers and asks the local model whether it is ready.": ["检查工具读取三项资格检查的结果，并查询本地模型是否就绪。", "檢查工具讀取三項資格檢查的結果，並查詢本機模型是否就緒。"],
  "The removal tool checks the installed binary against the archived copy and stops if they differ.": ["移除工具会比对已安装的程序和存档版本，发现不一致就停止。", "移除工具會比對已安裝的程式與封存版本，發現不一致就停止。"],
  "You’re comparing two recorded runs on one M4 Pro with UK English and macOS build 26C91. The demo leaves your device alone. I didn’t test voice activation or every cloud feature.": ["这里对比的是同一台 M4 Pro 的两次测试记录，系统为 macOS 构建版本 26C91，语言为英国英语。演示不会更改你的设备。我没有测试语音唤醒，也没有逐项验证所有云端功能。", "這裡比較的是同一台 M4 Pro 的兩次測試紀錄，系統為 macOS 建置版本 26C91，語言為英式英文。示範不會變更你的裝置。我沒有測試語音喚醒，也沒有逐項驗證所有雲端功能。"],
  "Region codes and test results": ["地区代码与测试结果", "地區代碼與測試結果"],
  "Original extension by SkyBlue997": ["SkyBlue997 编写的原始扩展", "SkyBlue997 編寫的原始延伸功能"],
  "My Mac reported CH/A, the sales code for mainland China. One Apple Intelligence check already said yes, yet the local model said the device was ineligible. I wanted to see whether reporting the UK sales code would change what I could actually use.": ["我的 Mac 报告的销售代码是中国大陆的 CH/A。Apple Intelligence 有一项检查已经通过，本地模型却仍然提示设备不符合条件。我想看看，如果让系统读到英国销售代码，实际能用的功能会有什么变化。", "我的 Mac 回報的銷售代碼是中國大陸的 CH/A。Apple Intelligence 有一項檢查已經通過，本機模型卻仍然提示裝置不符合資格。我想看看，如果讓系統讀到英國銷售代碼，實際能用的功能會有什麼變化。"],
  "I adapted SkyBlue997’s enableMacosAI kernel extension for the UK. I narrowed it to one property, checked that the write succeeded and added tools to install, check and remove this build.": ["我基于 SkyBlue997 的 enableMacosAI 内核扩展制作了英国版。我让它只修改一项属性，确认写入成功，并为这个版本编写了安装、检查和移除工具。", "我以 SkyBlue997 的 enableMacosAI 核心延伸功能為基礎製作了英國版。我讓它只修改一項屬性，確認寫入成功，並為這個版本編寫了安裝、檢查和移除工具。"],
  "Read the sales code → compare three checks → wait for the download → test the model and Siri": ["读取销售代码 → 对比三项检查 → 等待下载完成 → 测试模型和 Siri", "讀取銷售代碼 → 比較三項檢查 → 等待下載完成 → 測試模型和 Siri"],
  "Start with GREYMATTER alone. Both runs pass. Add Foundation Models and see which prediction now agrees with the Mac’s actual response.": ["先只看 GREYMATTER，两次测试都能通过。再加上基础模型检查，看看哪个预测结果与 Mac 的实际表现相符。", "先只看 GREYMATTER，兩次測試都能通過。再加上基礎模型檢查，看看哪個預測結果與 Mac 的實際表現相符。"],
  "C++": ["C++", "C++"],
  "IOKit": ["IOKit", "IOKit"],
  "Foundation Models": ["Foundation Models", "Foundation Models"],
  "Coursework & Ideas": ["课程与小实验", "課程與小實驗"],
  "Short studies in innovation, recommendations and market simulation.": ["关于企业创新、推荐和市场模拟的小练习。", "關於企業創新、推薦和市場模擬的小練習。"],
  "I collected a few small studies here, from how companies fund new ideas to how a recommendation or a toy market works.": ["我把几项小研究放在一起，从企业怎样资助新点子，到推荐和模拟市场怎样运作。", "我把幾項小研究放在一起，從企業怎樣資助新點子，到推薦和模擬市場怎樣運作。"],
  "The PhD students in my spectroscopy group used this tool to look through measurement traces. I built it in MATLAB App Designer to make three repeated steps quicker. Move to a frequency window, set the labels and export the figure. The browser uses a generated spectrum so you can try the same controls.": ["光谱研究组的博士生用这个工具查看测量谱线。我用 MATLAB App Designer 做它，是为了省掉三个来回重复的步骤：移到指定频率范围、设置标签、导出图表。浏览器使用生成的光谱，你可以试用同样的操作。", "光譜研究組的博士生用這個工具查看量測譜線。我用 MATLAB App Designer 做它，是為了讓三個反覆操作的步驟更快：移到指定頻率區間、設定標籤、匯出圖表。瀏覽器使用產生的光譜，你可以試同樣的操作。"],
  "I built a MATLAB plotting tool that PhD students in my spectroscopy group used to work through traces and export figures.": ["我做了一个 MATLAB 绘图工具，光谱研究组里的博士生用它查看谱线和导出图表。", "我做了一個 MATLAB 繪圖工具，光譜研究組的博士生用它查看譜線和匯出圖表。"],
  "I contributed data to this King’s College London study and am named as a co-author on the ISMS 2025 conference abstract. Our group combined conformer searches with 2–8 GHz microwave measurements to distinguish shapes of Exaltenone and Muscone. I made a small browser example with simulated lines so you can see what changes when you require several matches for a candidate shape.": ["我为伦敦国王学院的这项研究提供了数据，并在 ISMS 2025 的会议摘要中列为共同作者。我们把构象搜索和 2–8 GHz 微波测量结合起来，区分 Exaltenone 和 Muscone 的不同构象。我做了一个使用模拟谱线的浏览器示例，让你看看要求一项候选构象匹配多条谱线会带来什么变化。", "我為倫敦國王學院的這項研究提供了資料，並在 ISMS 2025 的會議摘要中列為共同作者。我們把構形搜尋和 2–8 GHz 微波量測結合，區分 Exaltenone 和 Muscone 的不同構形。我做了個使用模擬譜線的瀏覽器範例，讓你看看要求一個候選構形符合多條譜線會帶來什麼變化。"],
  "I contributed spectroscopy data to a study of the shapes two fragrance molecules can take.": ["我为一项研究两种香料分子可能构形的工作提供了光谱数据。", "我為一項研究兩種香料分子可能構形的工作提供了光譜資料。"],
  "At Pfizer I was responsible for checking the calculations against solubility measurements from the lab. I compared model curves with those measurements and explored how to fit the model’s parameters. I built this smaller example to let you repeat the calculation and check the fit against measurements you haven’t used to tune it.": ["在辉瑞时，我负责用实验室测得的溶解度核对计算。我把模型曲线和测量结果对照，也研究了如何拟合模型参数。我做了这个较小的示例，让你重做计算，再用没有参与调参的测量值检查拟合结果。", "在輝瑞時，我負責用實驗室量到的溶解度核對計算。我把模型曲線和量測結果對照，也研究如何擬合模型參數。我做了這個較小的範例，讓你重做計算，再用沒有拿來調參的量測值檢查擬合結果。"],
  "I ran calculations in Julia with Clapeyron.jl, then compared the predicted curves with measurements from the lab. I checked where the method agreed with those measurements and explored fitting parameters when it diverged. This browser example uses invented compounds. You can change the temperature, view the answer in a unit a lab uses and see how a fit to one set of measurements behaves on the ones held back.": ["我在 Julia 中用 Clapeyron.jl 做计算，再把预测曲线和实验室测量结果对照。我检查哪些地方吻合、哪些地方偏离，并尝试在偏离时拟合参数。浏览器示例采用虚构化合物。你可以调节温度、用实验室常用的单位查看结果，再看看用一组测量值拟合后，模型在预留的数据上表现如何。", "我在 Julia 中用 Clapeyron.jl 做計算，再把預測曲線和實驗室量測結果對照。我檢查哪些地方吻合、哪些地方偏離，也嘗試在偏離時擬合參數。瀏覽器範例使用虛構化合物。你可以調整溫度、以實驗室常用的單位查看結果，再看看用一組量測值擬合後，模型在預留的資料上表現如何。"],
  "At Pfizer I checked how well a thermodynamic model predicted the solubility measured in the lab.": ["在辉瑞实习时，我把热力学模型的溶解度预测与实验室测量结果做了对照。", "在輝瑞實習時，我把熱力學模型的溶解度預測與實驗室量測結果做了對照。"],
  "I used a collaborator’s Julia implementation to work through the calculations and check the results. I made this browser model to isolate one thing I kept coming back to. Change the attraction between two example fluids and the pressure curve moves.": ["我用合作者编写的 Julia 实现做计算、核对结果。我做了这个浏览器模型，把一个反复遇到的现象单独拿出来看。改变两种示例流体之间的吸引力，压力曲线就会移动。", "我用合作者寫的 Julia 實作做計算、核對結果。我把一個反覆遇到的現象單獨做成瀏覽器模型。改變兩種範例流體之間的吸引力，壓力曲線就會移動。"],
  "I used the Julia library Clapeyron.jl and a collaborator’s implementation to calculate fluid properties and phase equilibrium. My work was to run the calculations and validate them. Here I use two invented fluids to show why molecular size and attraction change the pressure at the same density. The solubility case shows what I did with the method in the lab setting.": ["我用 Julia 的 Clapeyron.jl 程序库和合作者编写的实现，计算流体性质和相平衡。我负责运行计算和验证结果。在这里，我用两种虚构流体展示：在密度相同的情况下，为什么分子大小和相互吸引会改变压力。溶解度项目介绍了我怎样把这个方法用到实验室场景中。", "我用 Julia 的 Clapeyron.jl 函式庫和合作者寫的實作，計算流體性質與相平衡。我負責跑計算和驗證結果。在這裡，我用兩種虛構流體展示：密度相同時，為什麼分子大小和相互吸引會改變壓力。溶解度專案介紹我如何將這個方法用於實驗室情境。"],
  "I used Clapeyron.jl to calculate fluid properties and validate the results before taking the model into my solubility work.": ["我用 Clapeyron.jl 计算流体性质，先验证结果，再把模型用到自己的溶解度研究中。", "我用 Clapeyron.jl 計算流體性質，先驗證結果，再把模型用到自己的溶解度研究裡。"],
  "I used an Imperial coursework reflection to ask who gets to try a new idea at work. I compared four ways to give someone ownership and money, then tested what the framework left out against what I had seen at Pfizer.": ["我在帝国理工的课程反思里问了一个问题：在工作中，谁有机会尝试一个新点子？我比较了分配负责人和预算的四种方式，再结合自己在辉瑞看到的情况，看看框架里少了什么。", "我在帝國理工的課堂反思裡問了一個問題：工作上，誰有機會試一個新點子？我比較了分配負責人和預算的四種方式，再用我在輝瑞看到的情況檢視框架漏了哪些事。"],
  "I built the architecture so I could change the review rule without retraining the classifier. That let us compare how often the model could make its own decision against the cost of leaving difficult cases in its hands. We used a simulated reviewer for those comparisons.": ["我搭建的架构允许我在不重新训练分类器的情况下调整复核规则。这样我们就能比较，模型可以独立判断多少案件，以及把难判断的案件留给模型会付出什么代价。比较中使用的是模拟复核员。", "我搭建的架構讓我不必重訓分類器就能調整複查規則。這樣我們就能比較，模型能獨立判斷多少案件，以及把難判斷的案件留給模型會有什麼代價。比較時用的是模擬複查者。"],
  "I led the underlying architecture and co-authored this study with Miltiades Georgantzis and Sulieman Ibsais. I separated training the XGBoost classifier from deciding which cases it should hand over. The review rule can send a claim for a second look when the classifier is unsure or the Bayesian check finds high uncertainty. With simulated reviewer decisions, our combined system reached 89.5% accuracy and handled 64% of claims automatically. I built the browser example so you can change the review capacity and see how many claims build up in the queue.": ["我主导了底层架构，与 Miltiades Georgantzis 和 Sulieman Ibsais 共同完成这项研究。我把训练 XGBoost 分类器和决定哪些案件该转交复核分成了两步。分类器把握不大，或贝叶斯检查发现不确定性较高时，规则会把案件送去复核。在由模拟复核员作判断的实验中，系统准确率为 89.5%，自动处理了 64% 的理赔案件。我做了这个浏览器示例，让你调整复核处理能力，看看队列会积压多少案件。", "我主導了底層架構，與 Miltiades Georgantzis 和 Sulieman Ibsais 共同完成這項研究。我把訓練 XGBoost 分類器和決定哪些案件要轉交複查分成兩步。分類器把握不足，或貝氏檢查發現不確定性較高時，規則會轉交案件。在由模擬複查者作判斷的實驗中，系統準確率為 89.5%，自動處理了 64% 的理賠案件。我做了這個瀏覽器範例，讓你調整複查處理量，看看隊列會累積多少案件。"],
  "I built the part of our fraud-screening system that decides which claims to hand to a reviewer.": ["在我们的欺诈筛查研究中，我负责决定哪些理赔案件该交给人工复核的系统架构。", "在我們的詐欺篩查研究中，我負責決定哪些理賠案件該交給人工複查的系統架構。"],
  "I wanted to see what confidence still tells me after the inputs change. In these exercises I tried bootstrap and Bayesian uncertainty, then temperature scaling and conformal prediction. In the original exercise the prediction sets covered 95.75% of outcomes under the stated exchangeability assumption. The browser lets me save a baseline and compare what happens when I shift the inputs.": ["我想知道输入发生变化后，模型的置信度还能告诉我什么。在这些练习中，我先试了自助采样和贝叶斯不确定性，再试了温度缩放和共形预测。在原练习明确给出的可交换性假设下，预测集合覆盖了 95.75% 的结果。你可以在浏览器里先保存基线，再移动输入分布，比较变化。", "我想知道輸入變了之後，模型的信心還能告訴我什麼。在這些練習中，我先試了拔靴法和貝氏不確定性，再試了溫度縮放和共形預測。在原練習寫明的可交換性假設下，預測集合涵蓋 95.75% 的結果。你可以在瀏覽器先儲存基準，再改變輸入分布，比較差異。"],
  "I used small experiments to find out when a model’s confidence matches how often it gets an answer right.": ["我做了几个小实验，看看什么时候模型给出的置信度和它答对的频率相符。", "我做了幾個小實驗，看看模型給出的信心何時和它答對的頻率相符。"],
  "I needed to see what I would lose when a sensor had to come out of my budget. I compared how Ridge and LASSO adjust the same set of coefficients. I made this smaller example so you can increase the penalty and catch the moment LASSO sets a coefficient to zero.": ["我需要弄清楚，为了控制预算少用一个传感器会损失什么。我比较了岭回归和 LASSO 怎样调整同一组系数，并做了这个小例子。你可以逐步加大惩罚，看看 LASSO 什么时候把某项系数压到零。", "我需要弄清楚，為了控制預算少用一個感測器會損失什麼。我比較了嶺迴歸和 LASSO 怎麼調整同一組係數，也做了這個小例子。你可以慢慢加重懲罰，看看 LASSO 何時把某項係數降到零。"],
  "The regularisation chapter of my air-quality project. See why Ridge shrinks coefficients while LASSO can drop a sensor signal altogether.": ["我的空气质量项目中的正则化章节。看看岭回归为何缩小系数，以及 LASSO 怎样把一种传感器信号完全去掉。", "我的空氣品質專案中的正則化章節。看看嶺迴歸如何縮小係數，以及 LASSO 為何能把一種感測器訊號完全移除。"],
  "My recommendation was to use an interpretable first check and give the analyst a second opinion from a kernel classifier. I also wanted to watch when the models disagreed and when the traffic changed. I found repeated records across the original split during a later review. The browser uses a separate example to let you work through the decision again with your own costs.": ["我建议先做一次能解释的筛查，再用核分类器为分析员提供第二个判断。我还想观察两个模型何时意见不同、流量何时发生变化。后来检查时，我发现原始训练集和测试集之间有重复记录。浏览器用另一个例子，让你按自己的代价设定重新做一遍取舍。", "我建議先做一次能解釋的篩查，再用核分類器給分析人員第二個判斷。我也想知道兩個模型何時意見不同，以及流量何時變化。後來檢查時，我發現原始訓練集和測試集之間有重複紀錄。瀏覽器用另一個例子，讓你依自己的代價設定再做一次取捨。"],
  "In the second half of my coursework I compared classifiers on 10,000 labelled network flows. I recommended starting with a logistic model an analyst could interpret, then using a kernel SVM as a second opinion. I also recommended tracking input drift and where the two models disagreed. A later check found 4,904 repeated rows beyond their first occurrence and 54.2% exact overlap from test to training, alongside leakage in preprocessing and threshold selection. I treat the work as an offline design exercise. In the browser you can change what misses and false alarms cost and see how that affects the review queue.": ["在课程作业的后半部分，我用 10,000 条带标签的网络流量比较分类器。我建议先用分析员能解释的逻辑回归筛查，再用核 SVM 提供第二判断，并跟踪输入漂移和两个模型意见不一致的情况。后续检查发现，除首次出现之外还有 4,904 条重复记录，测试数据中有 54.2% 与训练数据完全相同，预处理和阈值选择也存在数据泄漏。我把它当作离线设计练习。你可以在浏览器里改变漏报和误报的代价，看看复核工作量如何变化。", "在課堂作業的後半部分，我用 10,000 筆帶標籤的網路流量比較分類器。我建議先用分析人員能解釋的邏輯迴歸篩查，再用核 SVM 提供第二個判斷，並追蹤輸入漂移及兩個模型意見不同的情況。後續檢查發現，扣除首次出現的資料，還有 4,904 筆重複紀錄，測試資料有 54.2% 與訓練資料完全相同，前處理和門檻選擇也有資料洩漏。我把它當成離線設計練習。你可以在瀏覽器改變漏報和誤報的代價，看看複查工作量如何變動。"],
  "I compared two ways to flag network traffic for review when false alarms and missed detections carry different costs.": ["当误报和漏报的代价不同，我比较了两种标记待复核网络流量的方法。", "當誤報和漏報的代價不同，我比較了兩種標記待複查網路流量的方法。"],
  "The part I cared about was the decision at the end of the report. I would spend the extra £1,000 to get a second signal under the study’s £4,000 cap. I used LASSO to see which measurements could drop out and a separate model comparison to see what I gained by keeping every signal. Try the sensor controls, then open the regularisation chapter to see how Ridge and LASSO treat the coefficients.": ["我最在意的是报告最后的取舍。在作业给出的 4,000 英镑上限内，我愿意多花 1,000 英镑来增加第二种信号。我用 LASSO 看哪些测量可以去掉，又另做模型对比，看看保留全部信号能多带来多少好处。你可以先调整传感器，再打开正则化章节，看看岭回归和 LASSO 怎样改变各项系数。", "我最在意的是報告最後的取捨。在作業給的 4,000 英鎊上限內，我願意多花 1,000 英鎊增加第二種訊號。我用 LASSO 看哪些量測可以去掉，再另外比較模型，看看保留全部訊號能多帶來多少好處。你可以先調整感測器，再打開正則化章節，看看嶺迴歸和 LASSO 怎麼改變各項係數。"],
  "In my coursework I used 7,674 ambient observations to predict carbon monoxide. I fitted missing-value handling and scaling on the training set, then compared five regressions. For the £4,000 design exercise I favoured a £3,500 pair of signals. It reduced cross-validated RMSE from 0.921 for the £2,500 one-signal option to 0.829. In a separate comparison using all available signals, kernel ridge regression with an RBF kernel came out best on the test split, with RMSE 0.387. The original split was random, so I would run a new evaluation before recommending a design for a different site or time.": ["在课程作业中，我用 7,674 条环境观测预测一氧化碳浓度。缺失值处理和缩放只在训练集上拟合，随后我比较了五种回归模型。在 4,000 英镑的方案练习中，我倾向于选用总价 3,500 英镑的两种信号。它的交叉验证 RMSE 为 0.829，而 2,500 英镑的单信号方案为 0.921。另一次使用全部可用信号的比较中，径向基核岭回归在测试集上的 RMSE 最低，为 0.387。原始划分是随机的。如果换一个地点或时间，我会重新评估后再推荐方案。", "在課堂作業中，我以 7,674 筆環境觀測預測一氧化碳濃度。缺值處理和縮放只在訓練集上擬合，接著我比較了五種迴歸模型。在 4,000 英鎊的設計練習中，我傾向選用總價 3,500 英鎊的兩種訊號。其交叉驗證 RMSE 為 0.829，2,500 英鎊的單訊號方案則是 0.921。另一次採用全部可用訊號的比較中，徑向基核嶺迴歸在測試集上的 RMSE 最低，為 0.387。原始切分是隨機的。換了地點或時間，我會重新評估再提出建議。"],
  "I had £4,000 to put together a hypothetical air-quality monitor. I compared which sensors I would keep and how much prediction error I would give up.": ["在假设的 4,000 英镑预算内，我要配一台空气质量监测仪。我对比了应该保留哪些传感器，以及节省费用会怎样影响预测误差。", "在假設的 4,000 英鎊預算內，我要配一台空氣品質監測器。我比較了該保留哪些感測器，以及省下成本會如何影響預測誤差。"],
  "I trained three ways to predict flow around the same cylinder. The Fourier model worked on a grid, MeshGraphNet used the original mesh, and U-Net read a rasterised field. I tried a deeper residual Fourier model and checked what each test actually measured before comparing the numbers. Play my saved MeshGraphNet sequence to follow the wake, or look at the still forecasts from the other two models.": ["我训练了三种模型，预测同一个圆柱周围的流动。傅里叶模型在网格上计算，MeshGraphNet 使用原始网格连接，U-Net 读取栅格化的流场。我试了更深的残差傅里叶模型，在比较数字前先核对每次测试测的是什么。你可以播放我保存的 MeshGraphNet 序列观察尾流，也可以查看另外两个模型的静态预测图。", "我訓練了三種模型，預測同一個圓柱周圍的流動。傅立葉模型在網格上計算，MeshGraphNet 使用原始網格連結，U-Net 讀取柵格化的流場。我試了更深的殘差傅立葉模型，在比較數字前先確認每次測試量的是什麼。你可以播放我存下的 MeshGraphNet 序列觀察尾流，也能查看另外兩個模型的靜態預測圖。"],
  "I prepared cardiac images from the MM-WHS research dataset, removed measurements in software and trained a U-Net to reconstruct the images. I used ten Bayesian tuning trials to choose the settings. I compared the reconstructions with their references, then checked whether a segmentation model could still pick out the heart structures. Looking at the image and its downstream result side by side was the part I wanted to make visible.": ["我整理了 MM-WHS 研究数据集中的心脏图像，在软件里去掉部分测量数据，再训练 U-Net 进行重建。我做了十轮贝叶斯调参来选定训练设置，先把重建图像和参考图像对照，再检查分割模型还能否辨认心脏结构。我想让读者同时看到图像本身以及它进入下一步分析后的结果。", "我整理了 MM-WHS 研究資料集中的心臟影像，在軟體中去掉部分量測資料，再訓練 U-Net 重建。我做了十輪貝氏調參來挑選訓練設定，先把重建影像和參考影像對照，再看分割模型能否辨認心臟結構。我想讓讀者同時看到影像本身，以及它用於下一步分析的結果。"],
  "I most enjoyed putting together the transformer layers, but MobileNetV3 was the run that surprised me. The compact model worked better than I expected, so I kept testing it alongside the architectures I was more excited to build. I prepared the images, trained the pose and depth models and compared their predictions on the same data. That was how I decided where another round of tuning was worth my time.": ["我最喜欢动手搭建 Transformer 层，但最让我意外的是 MobileNetV3。这个紧凑模型比我预想的表现好，所以我把它和那些更想亲手搭建的架构放在一起继续测试。从准备图像、训练姿态与深度模型，到用同一批数据比较预测，都是我做的。这样我才知道哪些模型值得再调一轮。", "我最喜歡動手搭建 Transformer 層，但最讓我意外的是 MobileNetV3。這個輕量模型比我預期的表現好，所以我把它和那些更想親手搭建的架構放在一起繼續測試。從準備影像、訓練姿態和深度模型，到用同一批資料比較預測，都是我做的。這樣我才知道哪些模型值得再調一輪。"],
  "I compared my CNN with ResNet18, ResNet34, MobileNetV3 and a vision transformer on about 2,000 microscope images. The models estimated one of 40 orientations or a continuous depth from 224×224 images. I ran a learning-rate grid search and checked how the runs converged. For my final ResNet34 depth run I combined training and validation data, keeping the test set separate. Its results table gives an RMSE of 0.0204 and an MAE of 0.0141 on the normalised depth scale. Because the original split was by image, neighbouring frames can end up on both sides of it.": ["我用约 2,000 张显微图像，将自己搭建的 CNN 与 ResNet18、ResNet34、MobileNetV3 以及视觉 Transformer 进行比较。模型从 224×224 图像中判断 40 种方向之一，或估计连续的深度值。我用网格搜索调整学习率，并查看各轮训练如何收敛。在最后一轮 ResNet34 深度训练中，我合并了训练集和验证集，仍将测试集单独保留。结果表给出的归一化深度 RMSE 为 0.0204，MAE 为 0.0141。原始划分以图像为单位，相邻帧可能分到两侧。", "我用約 2,000 張顯微影像，將自己搭建的 CNN 與 ResNet18、ResNet34、MobileNetV3 和視覺 Transformer 比較。模型從 224×224 影像判斷 40 種方向之一，或估計連續的深度值。我用網格搜尋調整學習率，並觀察各次訓練如何收斂。最後一輪 ResNet34 深度訓練合併了訓練集和驗證集，測試集仍獨立保留。結果表給出的正規化深度 RMSE 為 0.0204，MAE 為 0.0141。原始切分以影像為單位，相鄰影格可能分到兩側。"],
  "I wanted to know whether one microscope image could tell me how a tiny robot was tilted and how deep it sat.": ["我想知道，一张显微图像能否告诉我微型机器人的倾斜角度和所处深度。", "我想知道，一張顯微影像能否告訴我微型機器人的傾斜角度和所在深度。"],
  "BROWSER GUI FOR HEADLESS LINUX": ["无显示器 Linux 主机上的浏览器界面", "無顯示器 Linux 主機上的瀏覽器介面"],
  "I built a shared browser for my headless Linux server so I can click through the same page as a coding agent, right inside VS Code.": ["我给没有显示器的 Linux 服务器做了个共享浏览器。我能在 VS Code 里和编程助手一起操作同一个网页。", "我在沒有螢幕的 Linux 伺服器上做了個共用瀏覽器，讓我能在 VS Code 裡和程式助理一起操作同一個網頁。"],
  "I run code-server on my own Linux box. When an agent opened a website there, I wanted to see the page and take over without leaving the editor. Browser View runs Chromium on a virtual display and streams it into VS Code or code-server. The agent can inspect or control that same browser. I can step in to click and type, and closing the viewer leaves the browser running.": ["我在自己的 Linux 主机上运行 code-server。编程助手打开网页时，我想不离开编辑器就能看到页面并接手。Browser View 让 Chromium 在虚拟显示器上运行，把画面送到 VS Code 或 code-server。助手可以检查和操作同一个浏览器，我也能接手点击和输入。关闭查看器后，浏览器会继续运行。", "我在自己的 Linux 主機上執行 code-server。程式助理開啟網頁時，我想留在編輯器裡看畫面並接手。Browser View 讓 Chromium 在虛擬顯示器上執行，再把畫面傳到 VS Code 或 code-server。助理可以檢查和操作同一個瀏覽器，我也能接手點選和輸入。關閉檢視器後，瀏覽器會繼續執行。"],
  "Run a graphical browser on a headless Linux host": ["在无显示器的 Linux 主机上运行图形浏览器", "在無顯示器的 Linux 主機上執行圖形瀏覽器"],
  "Let agents view and control websites": ["让智能体查看和控制网站", "讓代理查看和控制網站"],
  "Let humans click and type in the same browser": ["让人在同一个浏览器中点击和输入", "讓人在同一個瀏覽器中點擊和輸入"],
  "Runs on a Linux extension host. The screenshots show the installed extension. Its streamed canvas does not expose remote page content to a local screen reader.": ["在 Linux 扩展主机上运行。截图展示已安装的真实扩展。传输画面的画布无法向本地屏幕阅读器提供远程网页内容。", "在 Linux 擴充套件主機上執行。截圖展示已安裝的實際擴充套件。傳送畫面的畫布無法向本機螢幕閱讀器提供遠端網頁內容。"],
  "I can open my development environment from a browser, but my Linux server has no screen. I wanted to see the exact Chromium window my coding agent was working in, and click through the same page if it needed me.": ["我能从浏览器打开开发环境，但我的 Linux 服务器没有显示器。我想看到编程助手正在使用的那个 Chromium 窗口，需要时就能帮它点同一个页面。", "我能從瀏覽器打開開發環境，但我的 Linux 伺服器沒有螢幕。我想看到程式助理正在操作的同一扇 Chromium 視窗，需要時就能接手操作同一個網頁。"],
  "I built a viewer that shares one Chromium session with my coding agent. I open my code-server workspace through my VPN, see the same page the agent sees and can take over with my keyboard and mouse. That lets me work with the browser on my headless server from any machine I’m using.": ["我做了一个查看器，让我和编程助手共用同一个 Chromium 会话。我通过自己的 VPN 打开 code-server 工作区，看到助手正在看的页面，也能随时用键盘和鼠标接手。这样，无论换到哪台电脑，我都能操作那台没有显示器的服务器上的浏览器。", "我做了一個檢視器，讓我和程式助理共用同一個 Chromium 工作階段。我透過自己的 VPN 開啟 code-server 工作區，看到助理正在看的頁面，也能隨時用鍵盤和滑鼠接手。這樣不管換到哪台電腦，我都能操作那台沒有螢幕的伺服器上的瀏覽器。"],
  "Headless Linux host → Chromium on a virtual display → browser GUI in code-server or VS Code; agents inspect and control the same browser": ["无显示器 Linux 主机 → 虚拟显示器上的 Chromium → code-server 或 VS Code 内的浏览器界面；智能体检查和控制同一个浏览器", "無顯示器 Linux 主機 → 虛擬顯示器上的 Chromium → code-server 或 VS Code 內的瀏覽器介面；代理檢查和控制同一個瀏覽器"],
  "View the actual editor screenshots, then follow the installation guide to run Browser View on a Linux host.": ["查看真实编辑器截图，然后按照安装指南在 Linux 主机上运行 Browser View。", "查看實際編輯器截圖，然後依照安裝指南在 Linux 主機上執行 Browser View。"],
  "Browser View": ["Browser View · 共享浏览器", "Browser View · 共用瀏覽器"],
  "Download the VSIX": ["下载 VSIX 扩展包", "下載 VSIX 擴充套件"],
  "Installation and setup": ["安装与设置", "安裝與設定"],
  "Validation and known limits": ["验证范围与已知限制", "驗證範圍與已知限制"],
  "JavaScript": ["JavaScript", "JavaScript"],
  "noVNC": ["noVNC", "noVNC"],
  "Playwright": ["Playwright", "Playwright"],

  "CV Studio": ["CV Studio · 简历工作台", "CV Studio · 履歷工作台"],
  "FROM JOB DESCRIPTION TO APPLICATION": ["从岗位描述到求职申请", "從職位描述到求職申請"],
  "I built CV Studio during my own job search to review a CV against a job description, prepare a PDF and track the application.": ["我找工作时做了 CV Studio，用职位描述核对简历、生成 PDF，再跟踪申请进度。", "我找工作時做了 CV Studio，用職缺說明核對履歷、產生 PDF，再追蹤申請進度。"],
  "I connected a browser-based CV review to Jacques-Oeuf’s document builder and application tracker. You can import TXT, Markdown, PDF or DOCX, review the terms you want to cover, then carry your draft into one of eight layouts. Review happens in your browser. The document builder and tracker use a separate server workspace for each browser. Optional AI features use your own Anthropic key.": ["我把浏览器里的简历检查和 Jacques-Oeuf 的文档生成器、申请跟踪器接了起来。可导入 TXT、Markdown、PDF 或 DOCX，检查准备涵盖的用词，再把草稿放进八种排版中的一种。检查在浏览器里运行，文档生成和跟踪使用服务器上按浏览器分开的工作区。可选的 AI 功能使用你自己的 Anthropic 密钥。", "我把瀏覽器裡的履歷檢查接上 Jacques-Oeuf 的文件產生器和申請追蹤器。可以匯入 TXT、Markdown、PDF 或 DOCX，檢查你想涵蓋的用詞，再把草稿套進八種版型之一。檢查在瀏覽器裡執行，文件產生和追蹤使用伺服器上依瀏覽器分開的工作區。選用的 AI 功能使用你自己的 Anthropic 金鑰。"],
  "Local analysis with TXT, Markdown, PDF and DOCX imports": ["支持 TXT、Markdown、PDF 和 DOCX 导入的本地分析", "支援 TXT、Markdown、PDF 和 DOCX 匯入的本機分析"],
  "Reviewed keywords carried into eight CV styles": ["将已审阅关键词带入八种简历样式", "將已審閱關鍵詞帶入八種履歷樣式"],
  "Application dates, notes, timelines and CSV export": ["申请日期、备注、时间线与 CSV 导出", "申請日期、備註、時間軸與 CSV 匯出"],
  "Separate visitor profiles, documents and tracking": ["各访客独立的资料、文档和申请记录", "各訪客獨立的資料、文檔與申請紀錄"],
  "The public site starts with an empty profile and its own templates. Server data is removed after 30 days without use; browser cookies are needed to return. AI requests use an optional visitor-owned key. Original personal documents and operator credentials remain private.": ["公开网站提供空白个人资料和独立模板。服务器数据在 30 天未使用后删除；返回工作区需要保留浏览器 Cookie。AI 请求使用访客自行提供的可选密钥。原有个人文档和运营凭据始终保持私密。", "公開網站提供空白個人資料與獨立範本。伺服器資料在 30 天未使用後刪除；返回工作區需要保留瀏覽器 Cookie。AI 請求使用訪客自行提供的可選金鑰。原有個人文檔與營運憑證始終保持私密。"],
  "I linked keyword review, PDF generation and application tracking so I could carry the same draft from one step to the next. It later gave me a starting point for my first startup idea, which began on the candidate side.": ["我把关键词检查、PDF 生成和申请跟踪连了起来，让同一份草稿能直接进入下一步。它后来也成了我第一个创业想法的起点，那时我想先帮求职者。", "我把關鍵字檢查、PDF 產生和申請追蹤接起來，讓同一份草稿直接帶到下一步。這也成了我第一個創業想法的起點，當時我想先幫求職者。"],
  "CV and job description → local keyword review → visitor-owned text and selected layout → PDF → application timeline": ["简历与岗位描述 → 本地关键词审阅 → 访客文字与所选版式 → PDF → 申请时间线", "履歷與職位描述 → 本機關鍵詞審閱 → 訪客文字與所選版式 → PDF → 申請時間軸"],
  "Open CV Studio, paste a CV and job description into Keyword studio, and review their keyword coverage. Send the reviewed draft to Document builder for a CV without an AI call, or track the application with its dates and notes.": ["打开 CV Studio，在关键词工作室粘贴简历与岗位描述，检查关键词覆盖情况。将审阅后的草稿发送到文档生成器，无需调用 AI 即可生成简历；也可以记录申请日期与备注。", "開啟 CV Studio，在關鍵詞工作室貼上履歷與職位描述，檢查關鍵詞涵蓋情況。將審閱後的草稿傳送到文檔產生器，無需呼叫 AI 即可產生履歷；也可以記錄申請日期與備註。"],

  "I built Parliamo! to get back into studying Italian. It gives me a lesson for the time I have and a reason to come back tomorrow.": ["我做 Parliamo! 是为了重新学起意大利语。每天有多少时间，就学相应长度的一课，第二天还有内容接着练。", "我做 Parliamo! 是為了重新學起義大利語。每天有多少時間，就學相應長度的一課，隔天還有內容接著練。"],
  "Learn Italian with short bilingual lessons, grammar practice and a daily plan that fits the time you have.": ["用英语和意大利语对照的小课学意大利语、练语法，还可以按当天有多少时间安排练习。", "用英語和義大利語對照的短課學義大利語、練文法，也能依當天有多少時間安排練習。"],
  "After a break from Italian classes, I wanted to sit down and do more of my homework. I turned that pile of material into a daily plan with seven study routes and lessons in English and Italian. In Word Quest I type a word from a clue, check what I got on my first try and see when it comes up again. The guided sessions add short listening and speaking exercises. I’ve added weeks six to nine of Course 3, and I can download lessons for offline study. The two workbooks below are from an earlier edition.": ["我暂停上意大利语课后，想把手头的作业好好补一补。我把这一摞材料整理成每日计划，有七条学习路线和英意双语课程。在 Word Quest 里，我根据提示输入单词，查看第一次答得怎样、下次什么时候复习。引导练习还包括短篇听力和口语。我加上了第三门课程的第六至第九周内容，也可以下载课程离线学。下面两份练习册来自早期版本。", "我暫停上義大利語課後，想把手邊的作業好好補一補。我把這一疊材料整理成每日計畫，有七條學習路線和英義雙語課程。在 Word Quest 裡，我根據提示輸入單字，查看第一次答得怎樣、下次什麼時候複習。引導練習還包括短篇聽力和口說。我加上了第三門課程的第六至第九週內容，也可以下載課程離線學。下面兩份練習冊來自早期版本。"],
  "I built Parliamo! around my Italian classes. Choose a course or set aside 5 to 60 minutes for a daily lesson. You can practise grammar, listen to a short scene or recall words from your personal word bank. When you correct a grammar answer, you can still see how you did on your first try. The companion notes link to the relevant page or slide in your own class materials. You assess your own writing, and your progress stays in this browser.": ["我围绕自己的意大利语课程开发了 Parliamo!。你可以选一门课程，也可以每天留出 5 到 60 分钟上一节短课。既能练语法、听情景对话，也能复习个人词库里的单词。订正语法题后，仍然可以查看第一次作答的情况。配套笔记会指向你手头教材中对应的页面或幻灯片。写作由你自行评估，学习进度保存在当前浏览器中。", "我依照自己上的義大利語課開發了 Parliamo!。你可以選一門課，也可以每天留 5 到 60 分鐘上一堂短課。既能練文法、聽情境對話，也能複習個人詞庫裡的單字。訂正文法題後，仍可查看第一次作答的情形。配套筆記會標出你手邊教材中對應的頁面或投影片。寫作由你自行評量，學習進度存在目前的瀏覽器裡。"],
  "91 short lessons and 65 grammar units": ["91 节短课和 65 个语法单元", "91 堂短課和 65 個文法單元"],
  "Daily plans from 5 to 60 minutes": ["每天可安排 5 到 60 分钟", "每天可安排 5 到 60 分鐘"],
  "Companion notes for 1,752 pages and slides": ["1,752 页教材和幻灯片的配套笔记", "1,752 頁教材與投影片的配套筆記"],
  "3,109 vocabulary entries across 78 word banks": ["78 个词库，共 3,109 个词条", "78 個詞庫，共 3,109 個詞條"],
  "When I took a break from Italian classes, I still had a pile of homework. I wanted to get back into it without deciding from scratch what to study each day.": ["我暂停上意大利语课时，还有一摞作业待补。我想重新学起来，又不想每天都从头决定学什么。", "我暫停上義大利語課時，還有一疊作業待補。我想重新學起來，又不想每天都從頭決定學什麼。"],
  "At mid-A1, a grammar slide often needs a simpler explanation, a worked example and several chances to use the pattern. Learners also need a realistic route through their materials when daily study time changes.": ["在 A1 中段，语法幻灯片往往需要配上更简单的解释、例题，以及多次运用句型的机会。每天能投入的时间变化时，学习者也需要切实可行的教材学习路线。", "在 A1 中段，文法投影片往往需要配上更簡單的解釋、例題，以及多次運用句型的機會。每天能投入的時間改變時，學習者也需要切實可行的教材學習路線。"],
  "I built a daily plan that points me to one lesson and brings words back when it’s time to review. It grew into seven study routes, 91 short lessons and Word Quest. I can read or listen to a short scene, practise a response, and save lessons for a day when I’m offline.": ["我做了一个每日计划，每天给自己安排一节课，到复习时间就再练词汇。后来它扩展为七条学习路线、91 节短课和 Word Quest。我可以读或听一段短对话，练习怎么回应，也可以先下载课程，没网时再学。", "我做了一個每日計畫，每天給自己安排一堂課，到複習時間就再練單字。後來它擴充成七條學習路線、91 堂短課和 Word Quest。我可以讀或聽一段短對話，練習怎麼回應，也可以先下載課程，沒網路時再學。"],
  "I built grammar lessons tied to my class materials, seven study routes and a personal word bank. The portal saves unfinished exercises, keeps your first answer alongside any prompted corrections, and schedules review. Older saved progress still works in the expanded course.": ["我做了与课堂教材对应的语法课、七条学习路线和个人词库。网站会保存做了一半的练习，保留首次作答和提示后修改的答案，并安排复习。扩充课程后，原来保存的学习进度仍可使用。", "我做了與課堂教材對應的文法課、七條學習路線和個人單字庫。網站會儲存尚未完成的練習，保留第一次作答和提示後的訂正，並安排複習。擴充課程後，先前儲存的學習進度仍可使用。"],
  "reviewed page or slide → bilingual explanation and original practice → first-attempt or supported answer → personal use and delayed recall": ["已审阅的教材页或幻灯片 → 双语解释与原创练习 → 首次或提示辅助作答 → 个人运用与延后回忆", "已審閱的教材頁或投影片 → 雙語解釋與原創練習 → 首次或提示輔助作答 → 個人運用與延後回想"],
  "Open Today to see what fits your time, or choose Study Weeks 6–9 for the latest Course 3 lessons. In Practice, Word Quest starts with a clue and keeps your first answer even after you correct it.": ["打开「今天」看看你的时间够学什么，也可以选择「学习第 6–9 周」，进入第三门课程的最新课节。在「练习」里，Word Quest 先给提示，答错后即使订正也会保留第一次的答案。", "開啟「今天」看看你的時間夠學什麼，也可以選擇「學習第 6–9 週」，進入第三門課程的最新課節。在「練習」裡，Word Quest 先給提示，答錯後即使訂正也會保留第一次的答案。"],
  "Open Today for a short Italian lesson, or try Word Quest under Practice. Type a word from its English clue, check your first answer and see when it comes up for review.": [
    "打开 Today 上一节意大利语短课，或在 Practice 中尝试 Word Quest。根据英语提示输入单词，查看第一次作答和下次复习日期。",
    "打開 Today 上一堂義大利語短課，或在 Practice 中試試 Word Quest。根據英文提示輸入單字，查看第一次作答與下次複習日期。"
  ],
  "An English–Italian learning companion with 36 five-minute missions, flexible daily plans and browser-saved progress.": ["英意双语学习助手，提供 36 个五分钟任务、灵活的每日计划和浏览器内保存的进度。", "英義雙語學習助手，提供 36 個五分鐘任務、彈性的每日計畫和瀏覽器內儲存的進度。"],
  "I reread 47 supplied lesson PDFs and presentations and built 36 original missions around selected learning outcomes. Each mission moves from noticing a pattern to two recall checks and a short personal response, with references to the source pages. Learners choose a 5-, 10- or 15-minute budget and their study days; reviews take priority and missed days carry forward. First-attempt results stay visible after retries. Progress, drafts and plans stay in the browser, with validated backup import and export. The public portal runs as a static site on my VPS. Its English and Italian interfaces include the teaching content. It complements the materials; writing is self-assessed and the path does not certify language proficiency.": ["我重新阅读了 47 份课程 PDF 和演示文稿，围绕选定的学习目标设计了 36 个原创任务。每项任务从观察规律开始，接着完成两道回忆题和简短的个人表达，并注明教材页码。学习者可以选择每天 5、10 或 15 分钟及学习日；优先安排复习，错过的任务顺延。重试后仍保留首次作答的结果。进度、草稿和计划保存在浏览器中，支持经过格式校验的备份导入和导出。公开网站以静态站点运行在我的 VPS 上，界面和教学内容均提供英语与意大利语。它用于配合教材学习；写作由学习者自评，学习路径不提供语言能力认证。", "我重新閱讀了 47 份課程 PDF 和簡報，圍繞選定的學習目標設計了 36 個原創任務。每項任務從觀察規律開始，接著完成兩道回想題和簡短的個人表達，並註明教材頁碼。學習者可以選擇每天 5、10 或 15 分鐘及學習日；優先安排複習，錯過的任務順延。重試後仍保留首次作答的結果。進度、草稿和計畫儲存在瀏覽器中，支援經過格式驗證的備份匯入和匯出。公開網站以靜態站點運行在我的 VPS 上，介面和教學內容均提供英語與義大利語。它用於配合教材學習；寫作由學習者自評，學習路徑不提供語言能力認證。"],
  "The portal saves progress on your device and opens your own PDFs locally. The two downloadable workbooks are earlier practice materials. The public source has no explicit licence.": ["学习进度保存在你的设备上。你也可以在本地打开自己的 PDF。这里提供下载的两本练习册是我早期编写的练习材料。公开源码未注明许可证。", "學習進度存在你的裝置上。你也可以在本機開啟自己的 PDF。這裡提供下載的兩本練習冊是我早期編寫的練習材料。公開原始碼未註明授權條款。"],
  "I turned a review of 47 lesson files into 36 original bilingual missions, a flexible daily planner and delayed recall. Stable lesson IDs preserve progress as new PDFs are added; a repository-scoped new-material workflow guides future updates.": ["我审阅了 47 份课程文件，并据此设计了 36 个原创双语任务、灵活的每日计划和延后复习。固定的课程编号让新增 PDF 时仍能保留进度；仓库内的 new-material 工作流指导后续更新。", "我審閱了 47 份課程檔案，並據此設計了 36 個原創雙語任務、彈性的每日計畫和延後複習。固定的課程編號讓新增 PDF 時仍能保留進度；儲存庫內的 new-material 工作流程指導後續更新。"],
  "lesson pages → original five-minute mission → first-attempt recall and personal output → browser progress and delayed review": ["教材页码 → 原创五分钟任务 → 首次回忆与个人表达 → 浏览器进度与延后复习", "教材頁碼 → 原創五分鐘任務 → 首次回想與個人表達 → 瀏覽器進度與延後複習"],
  "Change the daily time budget, try a greeting mission and deliberately retry one answer. Complete the self-check, then advance the simulated review day to see the interval change.": ["调整每天的时间预算，试做问候任务，并故意答错一次再重试。完成自评后，前进到模拟复习日，观察复习间隔的变化。", "調整每天的時間預算，試做問候任務，並故意答錯一次再重試。完成自評後，前進到模擬複習日，觀察複習間隔的變化。"],
  "36 original five-minute missions": ["36 个原创五分钟任务", "36 個原創五分鐘任務"],
  "Flexible 5-, 10- or 15-minute daily plans": ["每天灵活安排 5、10 或 15 分钟", "每天彈性安排 5、10 或 15 分鐘"],
  "First-attempt recall and delayed review": ["首次回忆记录与延后复习", "首次回想紀錄與延後複習"],
  "Browser progress with backup and restore": ["浏览器进度、备份与恢复", "瀏覽器進度、備份與還原"],
  "Browser storage": ["浏览器存储", "瀏覽器儲存"],
  "Vite": ["Vite", "Vite"],

  "Compare a spending increase with the next milestone": ["比较支出增加对下一里程碑的影响", "比較支出增加對下一里程碑的影響"],
  "Save a funding plan and replay monthly cash": ["保存融资计划并播放每月现金", "儲存融資計畫並播放每月現金"],
  "Test venture assumptions against customers and costs": ["用客户与成本检验创业假设", "用客戶與成本檢驗創業假設"],
  "Step through how repeated predictions grow error": ["逐步观察反复预测如何增加误差", "逐步觀察反覆預測如何增加誤差"],
  "Compare wave, mesh and image-based models": ["比较波、网格和图像模型", "比較波、網格與影像模型"],
  "Play saved flow predictions around a cylinder": ["播放保存的圆柱周围流场预测", "播放儲存的圓柱周圍流場預測"],
  "Compare measurement budgets and remaining errors": ["比较测量预算与剩余误差", "比較量測預算與剩餘誤差"],
  "Inspect saved reconstructions with a movable divider": ["用可移动分隔线检查保存的重建图", "用可移動分隔線檢查儲存的重建圖"],
  "Recover heart structures from fewer measurements": ["用更少测量恢复心脏结构", "用較少量測復原心臟結構"],
  "Compare compact models with larger image networks": ["比较紧凑模型与大型图像网络", "比較精簡模型與大型影像網路"],
  "Inspect real microscope images and model responses": ["查看真实显微镜图像与模型响应", "檢視真實顯微鏡影像與模型反應"],
  "Estimate 40 orientations and a normalised depth": ["估计 40 种方向与归一化深度", "估計 40 種方向與正規化深度"],
  "Microscope image": ["显微镜图像", "顯微鏡影像"],
  "Model response": ["模型响应", "模型反應"],
  "The microscope image I used to estimate a robot’s orientation": ["我用于估计机器人方向的显微镜图像", "我用於估計機器人方向的顯微鏡影像"],
  "My saved microscope example, labelled 30° pitch and 45° roll. Open the demo to compare the image with the model’s response.": ["我保存的显微镜示例，标注为俯仰 30°、横滚 45°。打开演示，可将图像与模型响应比较。", "我儲存的顯微鏡範例，標註為俯仰 30°、橫滾 45°。開啟示範，可將影像與模型反應比較。"],
  "My saved pose-classification response map for the same microscope image": ["同一显微镜图像的已保存姿态分类响应图", "同一顯微鏡影像的已儲存姿態分類反應圖"],
  "The saved Grad-CAM response for that orientation estimate. It shows where the model responded, not a guarantee of a correct prediction.": ["该方向估计的已保存 Grad-CAM 响应，显示模型响应的位置，并不保证预测正确。", "該方向估計的已儲存 Grad-CAM 反應，顯示模型反應的位置，並不保證預測正確。"],
  "My saved cardiac MRI reference, reconstructions and error maps": ["我保存的心脏 MRI 参考图、重建图和误差图", "我儲存的心臟 MRI 參考圖、重建圖與誤差圖"],
  "My saved cardiac MRI comparison: fewer measurements, reconstructed heart structures and remaining errors. The demo lets you inspect one slice at a readable size.": ["我保存的心脏 MRI 比较：更少的测量、重建的心脏结构和剩余误差。演示可用清晰的尺寸检查单张切片。", "我儲存的心臟 MRI 比較：更少的量測、重建的心臟結構與剩餘誤差。示範可用清晰的尺寸檢查單張切片。"],
  "My Fourier model’s saved horizontal-velocity forecast around a cylinder.": ["我的傅里叶模型保存的圆柱周围水平速度预测。", "我的傅立葉模型儲存的圓柱周圍水平速度預測。"],

  "For jobs that keep coming back, I save a rule in the folder editor. I join the blocks in order so the app knows which new files to pick up, what to convert them to and how to name the copies. A batch can save the copies beside the originals or to a folder I choose. When a name is already taken, the app adds a number to the new file.": ["反复要做的转换，我会在文件夹编辑器里存成规则。我把积木按顺序拼起来，告诉应用要处理哪些新文件、转成什么格式、转换副本叫什么名字。批量转换的副本可以放在原文件旁边，也可以存到我指定的文件夹。如果名称已被占用，应用会给新文件加上编号。", "反覆要做的轉換，我會在資料夾編輯器裡存成規則。我把積木依序組起來，告訴 App 要處理哪些新檔案、轉成什麼格式、轉換副本要叫什麼名字。批次轉換的副本可以放在原始檔旁邊，也可以存到我指定的資料夾。如果檔名已被使用，App 會替新檔案加上編號。"],
  "Convert a mixed Finder selection in one batch": ["在同一批次转换 Finder 中的混合文件", "在同一批次轉換 Finder 中的混合檔案"],
  "Build puzzle-style rules: match → convert → rename": ["积木式规则：匹配 → 转换 → 重命名", "積木式規則：匹配 → 轉換 → 重新命名"],
  "Watch folders for new arrivals; keep originals and avoid overwrites": ["监控新文件；保留原始文件并避免覆盖", "監看新檔案；保留原始檔案並避免覆寫"],
  "Rules and Finder actions use example files. The image tab really converts PNG, JPEG and WebP in your browser; your image stays on this device. Install the Mac app for other formats and folder automation.": ["规则与 Finder 操作用示例文件。图片标签可在浏览器中真正转换 PNG、JPEG 和 WebP；图片始终保留在此设备。其他格式和文件夹自动处理需要安装 Mac 应用。", "規則與 Finder 操作使用範例檔案。圖片分頁可在瀏覽器中實際轉換 PNG、JPEG 與 WebP；圖片始終留在此裝置。其他格式與資料夾自動處理需安裝 Mac 應用程式。"],
  "VideoMate checks what plays, tries repairs and verifies each new copy before adding it to a collection. It can rebuild some broken container indexes without re-encoding, keep recoverable frames in FFV1 with PCM audio, or make an MP4. I kept originals in place because a new copy still needs to earn my trust. The development preview and setup instructions are on GitHub.": ["VideoMate 会检查哪些视频能正常播放，尝试修复，并验证新副本，再把它加入整理后的片库。有些损坏的容器索引可以在不重新编码的情况下修复；应用也能用 FFV1 和 PCM 音频保留能恢复的画面，或另存为 MP4。我让原文件留在原处，因为新副本值得先查一遍。开发预览和安装说明在 GitHub 上。", "VideoMate 會檢查哪些影片能正常播放、嘗試修復，並驗證新副本，再把它加入整理後的片庫。有些損壞的容器索引可以在不重編碼的情況下修復；也能用 FFV1 和 PCM 音訊保存可復原的畫面，或另存成 MP4。我把原始檔留在原位，因為新副本值得先檢查一遍。開發預覽及安裝說明在 GitHub。"],
  "Inspect the whole video; verify each new copy before publishing": ["检查完整视频；发布前验证每个新副本", "檢查完整影片；發佈前驗證每個新副本"],
  "Repair a broken index or recover readable frames": ["修复损坏索引或恢复可读取画面", "修復損壞索引或復原可讀取畫面"],
  "Move a collection with copy, exclude and review decisions": ["通过复制、排除和复核整理新集合", "透過複製、排除與複核整理新集合"],
  "Pause and resume local work while preserving originals": ["暂停和继续本地处理，同时保留原始文件", "暫停與繼續本機處理，同時保留原始檔案"],
  "The playground animates five example files and their checks; it does not run FFmpeg or process your videos. The desktop app works locally and is available as a source preview.": ["演示展示五个示例文件及其检查过程；不会运行 FFmpeg 或处理你的影片。桌面应用在本地运行，目前提供源代码预览。", "示範呈現五個範例檔案及其檢查流程；不會執行 FFmpeg 或處理你的影片。桌面應用程式在本機運作，目前提供原始碼預覽。"],
  "Individual, round-robin, collective and first-available meetings": ["单人、轮询、集体和优先可用会议", "單人、輪詢、集體與優先可用會議"],
  "Show the same meeting in each guest’s time zone": ["按每位访客的时区显示同一场会议", "依每位訪客的時區顯示同一場會議"],
  "Reserve a time, answer booking questions and recheck conflicts": ["预留时间、回答预约问题，再次检查冲突", "保留時段、回答預約問題，再次檢查衝突"],
  "Download an ICS invitation, reschedule or cancel": ["下载 ICS 邀请、改期或取消", "下載 ICS 邀請、改期或取消"],
  "Change the puzzle rule, save it and drop a new example file into the watched folder. Reorder Convert and Rename to see why action order matters. Try Finder actions, or convert and download an image in the image tab.": ["修改积木规则，保存后向监控文件夹投放新示例文件。调整转换与重命名顺序，查看操作顺序的作用。试用 Finder 操作，或在图片标签中转换并下载图片。", "修改積木規則，儲存後向監看資料夾放入新範例檔案。調整轉換與重新命名順序，查看操作順序的影響。試用 Finder 操作，或在圖片分頁轉換並下載圖片。"],
  "Select Broken MP4 index and play the repair. Step through inspection, the candidate and verification: the new collection stays empty until the copy passes. Try damaged frames with remux, or adjust the shortening limit for an incomplete recording.": ["选择损坏的 MP4 索引并播放修复流程。逐步检查、生成候选副本并验证：副本通过前，新集合保持为空。尝试用重新封装修复损坏画面，或调整不完整录制的缩短限制。", "選擇損壞的 MP4 索引並播放修復流程。逐步檢查、產生候選副本並驗證：副本通過前，新集合保持空白。嘗試以重新封裝修復損壞畫面，或調整不完整錄製的縮短限制。"],
  "Open my booking page and choose your time zone to see the available times. Confirming the form books a meeting with me.": [
    "打开我的预约页，选择自己的时区，即可查看可约时段。确认表单后，系统会与我安排一次会议。",
    "打開我的預約頁，選擇自己的時區，即可查看可預約時段。確認表單後，系統會安排和我的會議。"
  ],
  "Batch converter": ["批量转换器", "批次轉換器"],
  "Folder rules": ["文件夹规则", "資料夾規則"],
  "Ultra Convert’s real Mac window with a photo, recording and document ready to convert": ["Ultra Convert 的真实 Mac 窗口，已准备好转换图片、录音和文档", "Ultra Convert 的真實 Mac 視窗，已準備好轉換圖片、錄音與文件"],
  "The real Mac app, using three generated example files. Choose formats and review the destination before converting.": ["真实 Mac 应用，使用三个生成的示例文件。转换前选择格式并检查保存位置。", "真實 Mac 應用程式，使用三個產生的範例檔案。轉換前選擇格式並檢查儲存位置。"],
  "Ultra Convert’s real puzzle rule editor with Convert and Rename action blocks": ["Ultra Convert 的真实积木规则编辑器，包含转换与重命名操作", "Ultra Convert 的真實積木規則編輯器，包含轉換與重新命名操作"],
  "The real folder-rule editor: match images, convert to WebP, then rename. This sample rule is disabled and uses a temporary folder.": ["真实文件夹规则编辑器：匹配图片、转换为 WebP，再重命名。此示例规则已停用，并使用临时文件夹。", "真實資料夾規則編輯器：匹配圖片、轉換為 WebP，再重新命名。此範例規則已停用，並使用暫存資料夾。"],
  "YASA’s live booking page showing a meeting calendar and available times": ["YASA 在线预约页面，显示会议日历和可用时间", "YASA 線上預約頁面，顯示會議行事曆與可用時段"],
  "My live YASA booking page, captured on 11 October 2026.": ["我的在线 YASA 预约页面，截图于 2026 年 10 月 11 日。", "我的線上 YASA 預約頁面，截圖於 2026 年 10 月 11 日。"],

  "VideoMate": ["VideoMate", "VideoMate"],
  "LOCAL VIDEO REPAIR AND RE-ENCODING": ["本地视频修复与重新编码", "本機影片修復與重新編碼"],
  "VideoMate is a native, offline GUI and CLI for inspecting damaged video, recovering readable material and building verified mixed-folder migrations. It preserves originals, checks integrity with software decoding and publishes candidates only after independent verification. Eligible repairs and HEVC migration use qualified GPU encoders with software fallback. The browser companion models these choices with fictional inputs; no visitor media is uploaded or processed.": ["VideoMate 是本地离线图形界面与命令行工具，用于检查受损视频、恢复可读取内容并构建经过验证的混合文件夹迁移。它保留原始文件，通过软件解码检查完整性，并且只在独立验证后发布候选结果。符合条件的修复和 HEVC 迁移会使用合格的 GPU 编码器，并提供软件回退。浏览器演示用虚构输入展示这些选择；不会上传或处理访客媒体。", "VideoMate 是本機離線圖形介面與命令列工具，用於檢查受損影片、復原可讀取內容並建立經過驗證的混合資料夾遷移。它保留原始檔案，透過軟體解碼檢查完整性，且只在獨立驗證後發佈候選結果。符合條件的修復與 HEVC 遷移會使用合格的 GPU 編碼器，並提供軟體備援。瀏覽器示範用虛構輸入展示這些選擇；不會上傳或處理訪客媒體。"],
  "Tkinter": ["Tkinter 图形界面", "Tkinter 圖形介面"],
  "FFmpeg / FFprobe": ["FFmpeg / FFprobe 媒体工具", "FFmpeg / FFprobe 媒體工具"],
  "Hardware encoding": ["硬件编码", "硬體編碼"],
  "Offline desktop app": ["离线桌面应用", "離線桌面應用程式"],
  "Software-decoded inspection and independent output verification": ["软件解码检查与独立的输出验证", "軟體解碼檢查與獨立的輸出驗證"],
  "GPU-qualified HEVC migration with software fallback": ["经 GPU 资格检查的 HEVC 迁移及软件回退", "經 GPU 資格檢查的 HEVC 遷移及軟體備援"],
  "Original-preserving recovery, migration and private resume": ["保留原始文件的修复、迁移和私有续传", "保留原始檔案的修復、遷移與私人續傳"],
  "Native GUI and CLI; platform qualification is still in progress": ["原生图形界面和命令行；平台验证仍在进行中", "原生圖形介面與命令列；平台驗證仍在進行中"],
  "local selection → full software decode → copy, remux or qualified encode → independent output verification → published result or review": ["本地选择 → 完整软件解码 → 复制、重新封装或合格编码 → 独立输出验证 → 发布结果或交由复核", "本機選擇 → 完整軟體解碼 → 複製、重新封裝或合格編碼 → 獨立輸出驗證 → 發佈結果或交由複核"],
  "CONNECTED ACCOUNTS, A CLEARER FINANCIAL PICTURE": ["连接账户，清晰掌握财务","連接帳戶，清晰掌握財務"],
  "I built the finance app I check every day. It brings my net worth together and shows annual subscriptions I used to miss.": ["我做了一个每天都会打开的理财应用。它帮我汇总净资产，也找出我以前容易漏掉的按年扣款订阅。", "我做了個每天都會打開的理財 App。它把淨資產整理在一起，也找出我以前容易漏掉的年繳訂閱。"],
  "I wrote imports and checks for bank feeds, read-only brokerage connections and PDF or CSV statements. I use exchange rates to put balances and investments across currencies on the same timeline. The recurring payments view groups bills by merchant and shows the gaps between payments, which makes annual renewals easier to spot.": ["我为银行流水、只读券商连接和 PDF 或 CSV 账单写了导入和核对功能。我按汇率把不同币种的余额和投资放在同一条时间线上。定期付款页面把账单按商家分组，再显示扣款之间隔了多久，因此按年扣款也更容易发现。", "我為銀行交易明細、唯讀券商連線和 PDF 或 CSV 帳單寫了匯入和核對功能。我用匯率把不同幣別的餘額和投資放在同一條時間軸上。定期付款頁面按商家整理帳單，再顯示扣款間隔，讓年繳續訂比較容易看出來。"],
  "Five example bank and credit accounts": ["五个示例银行和信用卡账户", "五個範例銀行和信用卡帳戶"],
  "Sample Trading 212 and Moomoo portfolios": ["Trading 212 和 Moomoo 示例投资组合", "Trading 212 和 Moomoo 範例投資組合"],
  "Recurring bills, price changes and spending review": ["定期账单、价格变化和支出复核","定期帳單、價格變化和支出複核"],
  "Fictional data with interactive account and investment filters": ["虚构数据与交互式账户及投资筛选","虛構資料與互動式帳戶及投資篩選"],
  "Orbital Lab": [
    "原子轨道实验室",
    "原子軌域實驗室"
  ],
  "A SMALL QUANTUM LABORATORY": [
    "一间小型量子实验室",
    "一間小型量子實驗室"
  ],
  "I made an orbital viewer for first-year chemistry, with ASCII, probability clouds and 3D surfaces.": ["我为大学化学一年级学生做了一个轨道观察器，可以看 ASCII 字符图、概率云和三维曲面。", "我為大學化學一年級學生做了一個軌域檢視器，可以看 ASCII 字元圖、機率雲和三維曲面。"],
  "Explore atomic orbitals in ASCII, a probability point cloud or a smooth 3D surface.": [
    "用字符图、概率点云或平滑的三维曲面探索原子轨道。",
    "用 ASCII 字元、機率點雲或平滑三維曲面探索原子軌域。"
  ],
  "I had already built a probability cloud in MATLAB when I saw someone draw orbitals in ASCII with C. I wanted first-year chemistry students to get the same feeling I had watching a shape emerge. Start with hydrogen and switch between the ASCII view, the sampled probability cloud and the surface. Phase colours show the sign of the wavefunction. The element table shows configurations for all 118 elements. The shapes use a hydrogen-like model.": ["我先用 MATLAB 做过概率云，后来看到有人用 C 把轨道画成 ASCII 字符图。我也想让大学化学一年级学生体会到亲眼看见形状浮现的乐趣。可以先选氢，在字符图、概率采样云和曲面之间切换。颜色标记波函数的正负号。元素表给出 118 种元素的电子排布，轨道形状采用类氢模型。", "我先用 MATLAB 做過機率雲，後來看到有人用 C 把軌域畫成 ASCII 字元圖。我也想讓大學化學一年級學生體會到親眼看見形狀浮現的樂趣。可以先選氫，在字元圖、機率取樣雲和曲面之間切換。顏色標記波函數的正負號。元素表給出 118 種元素的電子組態，軌域形狀採用類氫模型。"],
  "Browse all 118 elements and explore their electron configurations through real angular orbital components. Phase colours show the wavefunction sign, while point clouds sample probability density. Radial plots and central slices connect the 3D shapes to the mathematics. The hydrogen-like model is educational; it does not calculate a full many-electron atom.": [
    "浏览全部 118 种元素，通过实角向轨道分量探索电子排布。相位颜色表示波函数的正负号，点云则按概率密度采样。径向曲线和中心切片把三维形状与数学联系起来。这是用于教学的类氢原子模型，不计算完整的多电子原子。",
    "瀏覽全部 118 種元素，透過實角向軌域分量探索電子組態。相位顏色表示波函數的正負號，點雲則按機率密度取樣。徑向曲線和中央切片把三維形狀與數學聯繫起來。這是用於教學的類氫原子模型，不計算完整的多電子原子。"
  ],
  "TypeScript": [
    "TypeScript",
    "TypeScript"
  ],
  "WebGL": [
    "WebGL",
    "WebGL"
  ],
  "Web Workers": [
    "Web Workers",
    "Web Workers"
  ],
  "Hydrogen-like orbitals": [
    "类氢原子轨道",
    "類氫原子軌域"
  ],
  "118 elements with electron configurations": [
    "118 种元素及其电子排布",
    "118 種元素及其電子組態"
  ],
  "ASCII, density and surface views": [
    "字符、概率密度与曲面视图",
    "ASCII 字元、機率密度與曲面視圖"
  ],
  "Radial probability and model caveats": [
    "径向概率和模型适用范围",
    "徑向機率和模型適用範圍"
  ],
  "Calculations run in this browser. This is an educational atomic model, not a quantum-chemistry solver.": [
    "计算在浏览器内完成。这是原子结构教学模型，不是量子化学求解器。",
    "計算在瀏覽器內完成。這是原子結構教學模型，不是量子化學求解器。"
  ],
  "Education": [
    "教育",
    "教育"
  ],
  "Active": [
    "持续开发",
    "持續開發"
  ],
  "Note Pad": [
    "记事本",
    "記事本"
  ],
  "EIGHT QUICK PAGES": [
    "随手记，八页就够",
    "隨手記，八頁就夠"
  ],
  "Jot something down, turn the page and find it here next time.": [
    "记下想法，翻到下一页，下次打开还能找到。",
    "記下想法，翻到下一頁，下次打開還能找到。"
  ],
  "I made this eight-page notepad for quick thoughts at the desk. Insert the date, turn the page or export your notes as text.": ["我做了这本八页便笺，让桌面上有个随手记事的地方。插入日期、翻页，或者把笔记导出为文本。", "我做了這本八頁便條，讓桌面上有個隨手記東西的地方。插入日期、翻頁，或把筆記匯出成文字。"],
  "Local storage": [
    "本地存储",
    "本機儲存"
  ],
  "Text export": [
    "文本导出",
    "文字匯出"
  ],
  "Eight ruled pages": [
    "八页横线笔记纸",
    "八頁橫線筆記紙"
  ],
  "Date insertion and text export": [
    "插入日期与文本导出",
    "插入日期與文字匯出"
  ],
  "Saved locally in this browser; no account or cloud synchronisation. Export a backup before clearing browser data.": [
    "内容保存在此浏览器本地，无须账号，也不与云端同步。清除浏览器数据前请先导出备份。",
    "內容保存在此瀏覽器本地，無須帳號，也不與雲端同步。清除瀏覽器資料前請先匯出備份。"
  ],
  "Products": [
    "产品",
    "產品"
  ],
  "Shipped": [
    "已交付",
    "已交付"
  ],
  "Sketch Pad": [
    "绘图板",
    "繪圖板"
  ],
  "INK WITHOUT THE MESS": [
    "随手画，不留墨迹",
    "隨手畫，不留墨跡"
  ],
  "Draw with mouse, trackpad or touch; undo freely and export a PNG.": [
    "用鼠标、触控板或手指绘图，随时撤销并导出 PNG。",
    "用滑鼠、觸控板或手指繪圖，隨時撤銷並匯出 PNG。"
  ],
  "I wanted a little space to draw on the desktop. Pick an ink colour and line width, draw with a pointer or your finger, and save a sketch as a PNG.": ["我想在桌面上留块地方随手画两笔。选个颜色和线宽，用指针或手指画起来，再把草图存成 PNG。", "我想在桌面上留塊地方隨手畫幾筆。選個墨色和線寬，用指標或手指畫起來，再把草圖存成 PNG。"],
  "Canvas 2D": [
    "Canvas 2D",
    "Canvas 2D"
  ],
  "Pointer Events": [
    "Pointer Events",
    "Pointer Events"
  ],
  "Mouse and touch drawing": [
    "鼠标与触摸绘图",
    "滑鼠與觸控繪圖"
  ],
  "Undo and PNG export": [
    "撤销与 PNG 导出",
    "撤銷與 PNG 匯出"
  ],
  "Quick List": [
    "快速清单",
    "快速清單"
  ],
  "A TINY COMMAND CENTRE": [
    "小小的任务指挥台",
    "小小的任務指揮台"
  ],
  "Capture tasks, mark priorities and keep the list across visits.": [
    "记录待办、标记优先事项，并保留清单以便下次使用。",
    "記錄待辦、標記優先事項，並保留清單供下次使用。"
  ],
  "I made this for the next few things I need to do. Mark priorities, tick off a task and filter the list when it gets long.": ["我做这个清单来记接下来要做的几件事。标出优先级，完成一项就勾掉，清单太长时可以筛选。", "我做這份清單是為了記下接著要做的幾件事。標記優先順序，做完一件就勾掉，清單太長時可以篩選。"],
  "Accessible forms": [
    "无障碍表单",
    "無障礙表單"
  ],
  "Priorities and completion filters": [
    "优先级与完成状态筛选",
    "優先級與完成狀態篩選"
  ],
  "Local task persistence": [
    "本地保存任务",
    "本地保存任務"
  ],
  "Focus Clock": [
    "专注时钟",
    "專注時鐘"
  ],
  "A FRIENDLIER ALARM CLOCK": [
    "更贴心的专注时钟",
    "更貼心的專注時鐘"
  ],
  "Run a focus sprint, take a short break and keep a tiny daily tally.": [
    "专注一小段时间，休息片刻，再看看今天完成了几轮。",
    "專注一小段時間，休息片刻，再看看今天完成了幾輪。"
  ],
  "I made a timer for a short stretch of work and a break afterwards. Pause or reset it whenever you need, and keep a tally for the day. A background tab can delay the sound.": ["我做了一个计时器，提醒自己专注工作一会儿，再休息一下。随时暂停或重置，也可以看看今天完成了几轮。浏览器标签页在后台时，提示音可能会延迟。", "我做了個計時器，提醒自己專心工作一陣子，再休息一下。隨時暫停或重設，也能看看今天完成了幾輪。瀏覽器分頁在背景時，提示音可能會延遲。"],
  "Web Audio": [
    "Web Audio",
    "Web Audio"
  ],
  "Deadline-based timing": [
    "基于结束时刻的计时",
    "基於結束時刻的計時"
  ],
  "Focus and break presets": [
    "专注与休息预设",
    "專注與休息預設"
  ],
  "Pause, resume and daily tally": [
    "暂停、继续与每日计数",
    "暫停、繼續與每日計數"
  ],
  "Pocket Calendar": [
    "便携日历",
    "隨身日曆"
  ],
  "DATES WITH A MEMORY": [
    "为每个日子留一笔",
    "為每個日子留一筆"
  ],
  "Plan by day with a private note saved to this browser.": [
    "按日规划，私人笔记保存在此浏览器中。",
    "按日規劃，私人筆記儲存在此瀏覽器中。"
  ],
  "I made a little day notebook. Flip between months, jump back to today and leave a note attached to a date in this browser.": ["我做了一本小小的日历本。翻到其他月份，也能一键回到今天，并在这个浏览器里给某一天留条笔记。", "我做了一本小小的行事曆。翻到其他月份，也能跳回今天，並在這個瀏覽器裡替某一天留張便條。"],
  "Local dates": [
    "本地日期",
    "本機日期"
  ],
  "Month navigation and today shortcut": [
    "月份导航与返回今天",
    "月份導覽與返回今天"
  ],
  "Notes attached to local dates": [
    "与本地日期关联的笔记",
    "與本地日期關聯的筆記"
  ],
  "Desk Calculator": [
    "桌面计算器",
    "桌面計算器"
  ],
  "WITH PAPER TAPE": [
    "附带计算纸带",
    "附帶計算紙帶"
  ],
  "Make a quick calculation and keep the latest workings in view.": [
    "快速计算，让最近的运算过程一直可见。",
    "快速計算，讓最近的運算過程一直可見。"
  ],
  "I wanted a calculator that kept the workings in sight. Use the keyboard or buttons for basic arithmetic, recall a saved value and copy the result from the recent tape.": ["我想要一台能随时翻看计算过程的计算器。用键盘或按钮做四则运算，调出存储的数值，也可以从近期的计算纸带复制结果。", "我想要一台能看見計算過程的計算機。用鍵盤或按鈕做四則運算，叫出儲存的數值，也能從最近的計算紙帶複製結果。"],
  "Keyboard input": [
    "键盘输入",
    "鍵盤輸入"
  ],
  "Keyboard and memory controls": [
    "键盘输入与记忆功能",
    "鍵盤輸入與記憶功能"
  ],
  "Paper tape and result copying": [
    "计算纸带与结果复制",
    "計算紙帶與結果複製"
  ],
  "Unit Converter": [
    "单位换算器",
    "單位換算器"
  ],
  "MEASURE TWICE": [
    "单位换算，心中有数",
    "單位換算，心中有數"
  ],
  "Convert everyday length, mass, temperature and data units.": [
    "换算常用的长度、质量、温度和数据单位。",
    "換算常用的長度、質量、溫度和資料單位。"
  ],
  "I made a converter for quick checks. Choose the units, swap direction and copy the answer. Data sizes use decimal units, so one kilobyte is 1,000 bytes.": ["我做了个单位换算器，方便随手查一下。选好单位就能交换方向、复制结果。数据大小按十进制换算，一千字节等于 1,000 字节。", "我做了個單位換算器，方便隨手查一下。選好單位即可對調方向、複製結果。資料大小用十進位換算，一個 KB 等於 1,000 位元組。"],
  "Unit conversion": [
    "单位换算",
    "單位換算"
  ],
  "Accessible controls": [
    "无障碍控件",
    "無障礙控制項"
  ],
  "Length, mass, temperature and data": [
    "长度、质量、温度与数据",
    "長度、質量、溫度與資料"
  ],
  "Explicit decimal data units": [
    "明确采用十进制数据单位",
    "明確採用十進制資料單位"
  ],
  "Colour Studio": [
    "色彩工作室",
    "色彩工作室"
  ],
  "COLOUR WITH CONTRAST": [
    "让颜色与对比度一起工作",
    "讓顏色與對比度一起工作"
  ],
  "Choose a colour, see whether black or white text reads better on it, and save the swatch.": ["选一种颜色，看看上面用黑字还是白字更清楚，再把色样保存下来。", "選一種顏色，看看上面用黑字或白字比較清楚，再把色票存下來。"],
  "I made this to check how text reads on a colour. Pick a swatch or type a hex code. It compares black and white text, shows the better contrast ratio and saves up to twelve swatches.": ["我做这个小工具，是为了看看文字放在不同底色上好不好读。选个色样或输入十六进制色值，就能比较黑白文字的对比度，看到较好的比值，并保存最多十二个色样。", "我做這個小工具，是為了看看文字在不同底色上好不好讀。選一個色票或輸入十六進位色碼，就能比較黑白文字的對比度、查看較高的比值，並儲存最多十二個色票。"],
  "Relative luminance": [
    "相对亮度",
    "相對亮度"
  ],
  "Black or white text on your chosen colour": ["在所选颜色上比较黑字和白字", "在所選顏色上比較黑字和白字"],
  "Contrast ratio and saved swatches": [
    "对比度与色样保存",
    "對比度與色樣保存"
  ],
  "coverd.ai": [
    "coverd.ai",
    "coverd.ai"
  ],
  "RESPONSIBLE RECRUITMENT INTELLIGENCE": [
    "负责任的招聘智能",
    "負責任的招募智能"
  ],
  "I built COVERD for recruiters, ran a small pilot and closed the startup in October 2026.": ["我为招聘人员做了 COVERD，进行了一次小规模试点，并在 2026 年 10 月结束了这次创业。", "我為招募人員做了 COVERD，跑過一次小規模試行，並在 2026 年 10 月結束了這次創業。"],
  "I built COVERD to tie each shortlist decision back to the application. It reviewed skills, experience, domain knowledge, career trajectory, communication and culture. I added optional voice follow-ups for questions the application left open. The recruiter made the final call. The small pilot taught me more about how hard it is to reach the right users and whether I was the right founder for the market.": ["我开发 COVERD，是为了让入围理由可以追溯到求职申请。它审阅技能、经历、领域知识、职业发展、沟通和文化契合度。我还加了可选的语音追问，补充申请里没说清楚的信息。最终决定由招聘人员作出。小规模试点让我认识到，找到合适的用户有多难，也让我重新想了想自己适不适合做这个市场。", "我做了 COVERD，讓入選理由能對回求職申請。它審閱技能、經歷、領域知識、職涯發展、溝通和文化契合度。我也加了可選的語音追問，補上申請資料沒說清楚的地方。最後由招募人員決定。小規模試行讓我體會到，要接觸合適的使用者有多難，也讓我重新想了想自己是否適合做這個市場。"],
  "Multi-agent AI": [
    "多智能体 AI",
    "多智慧代理 AI"
  ],
  "ATS integration": [
    "ATS 集成",
    "ATS 集成"
  ],
  "Automated voice interviews": [
    "自动语音面试",
    "自動語音面試"
  ],
  "Application review": ["申请材料评估", "應徵資料評估"],
  "Responsible AI": [
    "负责任的 AI",
    "負責任的 AI"
  ],
  "Six specialist review dimensions": [
    "六个专业审阅维度",
    "六個專業審閱維度"
  ],
  "CV review with optional voice interviews": [
    "简历审阅与可选语音面试",
    "履歷審閱與可選語音面試"
  ],
  "Reasoned shortlists within existing ATS workflows": [
    "在现有 ATS 流程中提供有理由的候选名单",
    "在現有 ATS 流程中提供有理由的候選名單"
  ],
  "Recruiters retain decision authority": [
    "招聘人员保留决策权",
    "招募人員保留決策權"
  ],
  "Candidate records, production prompts and internal implementation remain private.": [
    "候选人记录、生产提示词和内部实现均保持私密。",
    "候選人記錄、生產提示詞和內部實現均保持私密。"
  ],
  "GROWMAT": [
    "GROWMAT",
    "GROWMAT"
  ],
  "INTERNAL ENTERPRISE PRODUCT": [
    "企业内部产品",
    "企業內部產品"
  ],
  "I built GROWMAT to replace an Analytical R&D lab’s planning spreadsheet. The team moved its daily planning into it, and it’s still in use at Pfizer.": ["我做了 GROWMAT 来替代分析研发实验室原有的规划表。团队改用它安排日常工作，辉瑞现在仍在使用它。", "我做了 GROWMAT 來取代分析研發實驗室原有的規劃試算表。團隊改用它安排日常工作，輝瑞現在仍在使用它。"],
  "Analysts used to recalculate workloads by hand each week. I built a Next.js scheduler and a Julia service that reads PostgreSQL and estimates workloads and due dates. In the published showcase, Spotfire refreshes every two hours so team leads can see which jobs are likely to stretch capacity. Pfizer’s contractors kept building on my code after I handed it over.": ["分析人员原先每周都要手动重算工作量。我做了一个 Next.js 排程工具和 Julia 服务，从 PostgreSQL 读取数据，估算工作量和到期日。公开的项目介绍里，Spotfire 每两小时刷新一次，让组长看出哪些任务可能导致人手不足。交接之后，辉瑞的承包团队继续在我的代码基础上开发。", "分析人員原本每週都要手動重算工作量。我做了 Next.js 排程工具和 Julia 服務，從 PostgreSQL 讀取資料，推估工作量和到期日。公開的專案簡介裡，Spotfire 每兩小時更新一次，讓組長看出哪些工作可能超出團隊負荷。交接後，輝瑞的承包團隊繼續用我的程式碼開發。"],
  "Next.js": [
    "Next.js",
    "Next.js"
  ],
  "Julia": [
    "Julia",
    "Julia"
  ],
  "PostgreSQL": [
    "PostgreSQL",
    "PostgreSQL"
  ],
  "Docker": [
    "Docker",
    "Docker"
  ],
  "Dataiku": [
    "Dataiku",
    "Dataiku"
  ],
  "Spotfire": [
    "Spotfire",
    "Spotfire"
  ],
  "Ofelia": [
    "Ofelia",
    "Ofelia"
  ],
  "7 interlinked components": [
    "七个互相连接的组件",
    "七個互相連接的元件"
  ],
  "10 source datasets into 11 governed tables": [
    "十个来源数据集汇入十一张受控数据表",
    "十個來源資料集匯入十一張受控資料表"
  ],
  "Two-hour calculation and visualisation refresh": [
    "每两小时刷新计算与可视化",
    "每兩小時刷新計算與可視化"
  ],
  "Daily backup schedule with 180-day retention": ["每日备份计划，保留 180 天", "每日備份排程，保留 180 天"],
  "The original product showcase is available here. Live business data, credentials and source code remain private.": [
    "这里提供原始产品展示。实时业务数据、凭据和源代码均保持私密。",
    "這裡提供原始產品展示。實時業務資料、憑據和原始碼均保持私密。"
  ],
  "Open the original GROWMAT showcase PDF": [
    "打开 GROWMAT 原始展示 PDF",
    "打開 GROWMAT 原始展示 PDF"
  ],
  "Insurance Lead-Market Matching": [
    "保险承保市场匹配",
    "保險承保市場匹配"
  ],
  "APPLIED AI FOR INSURANCE PLACEMENT": [
    "面向保险承保安排的应用 AI",
    "面向保險承保安排的應用 AI"
  ],
  "For my MSc thesis, I built a broker workbench and found that missing placement history could matter more than which model I chose.": ["我在硕士论文项目中做了一个经纪人工作台，发现缺少历史承保记录，有时比选择哪种模型更要紧。", "我在碩士論文中做了個經紀人工作台，發現缺少過往承保紀錄，有時比選哪種模型更關鍵。"],
  "LightGBM / LambdaRank": [
    "LightGBM / LambdaRank",
    "LightGBM / LambdaRank"
  ],
  "Python + FastAPI": [
    "Python + FastAPI",
    "Python + FastAPI"
  ],
  "React + TypeScript": [
    "React + TypeScript",
    "React + TypeScript"
  ],
  "Node / Express": [
    "Node / Express",
    "Node / Express"
  ],
  "Temporal validation": [
    "按时间切分验证",
    "按時間切分驗證"
  ],
  "Empirical Bayes": [
    "经验贝叶斯",
    "經驗貝氏"
  ],
  "Temporal learning-to-rank for risk and market pairs": [
    "针对风险与市场组合的时间序列学习排序",
    "針對風險與市場組合的時間序列學習排序"
  ],
  "Historical placement context and cold-start fallbacks": [
    "历史承保背景与冷启动处理",
    "歷史承保背景與冷啟動處理"
  ],
  "Market-specific wording comparison": [
    "面向具体市场的条款比较",
    "面向具體市場的條款比較"
  ],
  "Confidence, missing information and broker review": [
    "置信度、缺失信息与经纪人审阅",
    "信心度、缺失資訊與經紀人審閱"
  ],
  "All displayed risks, markets and scores are fictional. Client placements, policy documents and trained models remain private.": [
    "显示的风险、市场和分数均为虚构。客户承保记录、保单文件和训练后的模型保持私密。",
    "顯示的風險、市場和分數均為虛構。客戶承保記錄、保單文件和訓練後的模型保持私密。"
  ],
  "Applied AI": [
    "应用人工智能",
    "應用人工智慧"
  ],
  "Research": [
    "研究",
    "研究"
  ],
  "CV Keyword Automator": [
    "简历关键词自动化",
    "履歷關鍵詞自動化"
  ],
  "DOCUMENT INTELLIGENCE WORKFLOW": [
    "智能文档工作流",
    "智能文檔工作流"
  ],
  "Review how a CV supports a job’s requirements before preparing an application.": ["准备求职申请前，检查简历中的经历如何支持岗位要求。", "準備求職申請前，檢查履歷中的經歷如何支持職位要求。"],
  "I built a Python workflow that extracts job requirements, selects a pre-authored CV template and compiles a PDF with LaTeX. The browser demo uses fictional text to show which suggested changes the sample CV supports.": ["我开发了 Python 工作流，提取岗位要求、选择预先编写的简历模板，并用 LaTeX 编译 PDF。浏览器演示使用虚构文本，展示示例简历支持哪些修改建议。", "我開發了 Python 工作流程，擷取職位要求、選擇預先編寫的履歷範本，並用 LaTeX 編譯 PDF。瀏覽器示範使用虛構文字，展示範例履歷支持哪些修改建議。"],
  "Python": [
    "Python",
    "Python"
  ],
  "NLP": [
    "NLP",
    "NLP"
  ],
  "LaTeX": [
    "LaTeX",
    "LaTeX"
  ],
  "Document generation": [
    "文档生成",
    "文檔生成"
  ],
  "Role-specific CV templates": [
    "针对不同岗位的简历模板",
    "針對不同職缺的履歷模板"
  ],
  "Job-language extraction and document compilation": [
    "岗位用语提取与文档编译",
    "職缺用語提取與文檔編譯"
  ],
  "Interactive review of supporting experience": [
    "交互核对相关经历",
    "互動核對相關經歷"
  ],
  "The demo uses invented text. Original CVs, applications and personal files are never shipped.": [
    "演示使用虚构文本，不包含原始简历、申请材料或个人文件。",
    "示範使用虛構文字，不包含原始履歷、申請材料或個人檔案。"
  ],
  "Am I Broke?": [
    "Am I Broke?",
    "Am I Broke?"
  ],
  "FastAPI": [
    "FastAPI",
    "FastAPI"
  ],
  "React": [
    "React",
    "React"
  ],
  "SQLite": [
    "SQLite",
    "SQLite"
  ],
  "Statement parsers": [
    "账单解析器",
    "帳單解析器"
  ],
  "Reconciliation": [
    "账目核对",
    "帳目核對"
  ],
  "Transfer matching": [
    "转账匹配",
    "轉帳匹配"
  ],
  "The full app is open source under AGPL-3.0, with setup and self-hosting guides on GitHub. The demo uses fictional transactions and account labels. No personal statements or bank identifiers are published.": [
    "完整应用以 AGPL-3.0 许可证开源，GitHub 提供安装与自托管指南。演示使用虚构交易和账户名称，不发布个人账单或银行标识。",
    "完整應用程式以 AGPL-3.0 授權條款開源，GitHub 提供安裝與自行架設指南。示範使用虛構交易和帳戶名稱，不發佈個人帳單或銀行識別資訊。"
  ],
  "YASA Scheduling": [
    "YASA 预约排程",
    "YASA 預約排程"
  ],
  "YASA": [
    "YASA",
    "YASA"
  ],
  "TEAM SCHEDULING AND BOOKING": [
    "团队排期与预约",
    "團隊排期與預約"
  ],
  "I built my own booking page for startup meetings. I still use it to line up my calendars and book across time zones.": ["我为创业时约会面做了自己的预约页面。现在我还在用它协调手头的日历，跨时区安排会议。", "我為了創業時約會議，做了自己的預約頁面。到現在我還用它整合自己的行事曆，跨時區安排會議。"],
  "I built YASA as a standalone scheduler. It checks working hours, calendar conflicts and buffers, then rechecks availability when a guest confirms. Teams can share bookings by weight, offer the first available host, or meet with everyone who needs to attend. Guests can add the event to their calendar and use their booking link to make changes.": ["我把 YASA 做成了独立的预约工具。它会检查工作时段、日历冲突和缓冲时间，在访客确认时再核对是否仍有空。团队可以按权重分配会议、安排最先有空的主持人，或让所有必须出席的人一起参加。访客可以把活动加到自己的日历，再通过预约链接修改。", "我把 YASA 做成獨立的預約工具。它會檢查工作時段、行事曆衝突和緩衝時間，在訪客確認時再核對是否仍有空。團隊可以依權重分配會議、安排最先有空的主持人，或讓所有必要人員一起參加。訪客可以把活動加進自己的行事曆，並用預約連結修改。"],
  "Microsoft Graph": [
    "Microsoft Graph",
    "Microsoft Graph"
  ],
  "Redis": [
    "Redis",
    "Redis"
  ],
  "Four host-allocation modes": [
    "四种主持人分配方式",
    "四種主持人分配方式"
  ],
  "Time-zone, daylight-saving and buffer-aware availability": [
    "考虑时区、夏令时和缓冲的可用时间",
    "考慮時區、夏令時和緩衝的可用時間"
  ],
  "Reservations and final overlap checks": [
    "时间预留与最终重叠检查",
    "時間預留與最終重疊檢查"
  ],
  "Calendar events, invitations and booking-management links": [
    "日历事件、邀请和预约管理链接",
    "日曆事件、邀請和預約管理連結"
  ],
  "The link opens my live calendar. You can browse available times freely. Confirming a booking makes a real appointment with me.": ["链接会打开我的预约页面。你可以先查看空闲时段；确认预约后，我们就约好了。", "連結會開啟我的預約頁面。你可以先查看空檔；確認預約後，我們就約好了。"],
  "Systems": [
    "系统",
    "系統"
  ],
  "Parliamo! Italian Learning Portal": [
    "Parliamo! 意大利语学习门户",
    "Parliamo! 意大利語學習門戶"
  ],
  "Parliamo!": [
    "Parliamo!",
    "Parliamo!"
  ],
  "A DAILY ITALIAN LEARNING ROUTINE": [
    "每天都能坚持的意大利语学习",
    "每天都能堅持的意大利語學習"
  ],
  "A bilingual Italian A1 portal that turns a 56-day curriculum into daily lessons, adaptive practice and spaced vocabulary review.": [
    "双语意大利语 A1 门户，将 56 天课程变成每日学习、自适应练习和间隔词汇复习。",
    "雙語意大利語 A1 門戶，將 56 天課程變成每日學習、自適應練習和間隔詞彙複習。"
  ],
  "I organised a 5,070-minute study plan into 56 daily agendas and 28 lesson hubs, supported by a 753-record content library. The portal combines exercises, vocabulary recall, writing, speech and recording work with progress across listening, reading, interaction, spoken production and writing. Local caching keeps practice usable offline, while revision checks help recover synchronisation conflicts. The browser uses example attempts to demonstrate the learning and recovery workflows; its task-coverage feedback is not a judgement of language correctness. The full product records actual study time, confidence and checkpoints alongside seven mastery dimensions. Four-way recall feedback updates review intervals, and a recoverable HTTP 409/rebase flow protects offline edits; daily SQLite backups and integrity checks support persistence.": [
    "我将 5,070 分钟学习计划编排为 56 份每日安排和 28 个课程中心，并建立包含 753 条记录的内容库。门户将练习、词汇复习、写作、口语和录音任务结合起来，分别跟踪听力、阅读、互动、口语表达和写作。本地缓存支持离线练习，版本检查帮助恢复同步冲突。浏览器以示例作答展示学习与恢复流程；任务覆盖反馈不等同于语言正确性判断。完整产品还记录实际学习时长、信心和检查点，并维护七个掌握度维度。四档回忆反馈更新复习间隔，可恢复的 HTTP 409 冲突与重新合并流程保护离线编辑；每日 SQLite 备份和完整性检查支持数据持久保存。",
    "我將 5,070 分鐘學習計劃編排為 56 份每日安排和 28 個課程中心，並建立包含 753 條記錄的內容庫。門戶將練習、詞彙複習、寫作、口語和錄音任務結合起來，分別跟蹤聽力、閱讀、互動、口語表達和寫作。本地快取支持離線練習，版本檢查幫助恢復同步衝突。瀏覽器以示例作答展示學習與恢復流程；任務覆蓋回饋不等同於語言正確性判斷。完整產品還記錄實際學習時長、信心和檢查點，並維護七個掌握度維度。四級回憶回饋更新複習間隔，可恢復的 HTTP 409 衝突與重新合併流程保護離線編輯；每日 SQLite 備份和完整性檢查支援資料持久保存。"
  ],
  "React 19": [
    "React 19",
    "React 19"
  ],
  "Vinext": [
    "Vinext",
    "Vinext"
  ],
  "Cloudflare D1": [
    "Cloudflare D1",
    "Cloudflare D1"
  ],
  "Drizzle ORM": [
    "Drizzle ORM",
    "Drizzle ORM"
  ],
  "Spaced repetition": [
    "间隔复习",
    "間隔複習"
  ],
  "56 days and 5,070 planned study minutes": [
    "56 天、5,070 分钟计划学习时间",
    "56 天、5,070 分鐘計劃學習時間"
  ],
  "753 content records, including 211 exercises and 360 vocabulary cards": [
    "753 条内容，包括 211 道练习和 360 张词汇卡",
    "753 條內容，包括 211 道練習和 360 張詞彙卡"
  ],
  "Progress across five language skills": [
    "五项语言技能的进度跟踪",
    "五項語言技能的進度跟蹤"
  ],
  "Offline practice and conflict recovery": [
    "离线练习与冲突恢复",
    "離線練習與衝突恢復"
  ],
  "The full app, setup instructions and original practice workbooks are available on GitHub. The example uses disposable learner state; study history, recordings and course archives stay local. The public code has no explicit licence.": ["完整应用、安装说明和原创练习册已在 GitHub 公开。演示使用临时学习状态；学习记录、录音和课程档案保存在本地。公开代码未声明明确的许可证。", "完整應用、安裝說明和原創練習冊已在 GitHub 公開。示範使用暫時的學習狀態；學習紀錄、錄音和課程檔案保存在本機。公開程式碼未聲明明確的授權條款。"],
  "Open the Italian practice workbook": [
    "打开意大利语练习册",
    "打開意大利語練習冊"
  ],
  "Open the bilingual reading workbook": [
    "打开双语阅读练习册",
    "打開雙語閱讀練習冊"
  ],
  "Course Recommendation Prototype": [
    "课程推荐原型",
    "課程推薦原型"
  ],
  "Course Recommender": [
    "课程推荐",
    "課程推薦"
  ],
  "PREFERENCE-BASED COURSE DISCOVERY": [
    "依据偏好的课程探索",
    "依據偏好的課程探索"
  ],
  "Redis / RQ": [
    "Redis / RQ",
    "Redis / RQ"
  ],
  "Docker Compose": [
    "Docker Compose",
    "Docker Compose"
  ],
  "Explainable scoring": [
    "可解释评分",
    "可解釋評分"
  ],
  "Four-step learner-preference flow": [
    "四步学习偏好流程",
    "四步學習偏好流程"
  ],
  "Six example courses with preference filters": [
    "六门示例课程与偏好筛选",
    "六門示例課程與偏好篩選"
  ],
  "Repeatable random and weighted comparisons": [
    "可重复的随机与加权比较",
    "可重複的隨機與加權比較"
  ],
  "Visible score contributions and sensitivity to one changed preference": [
    "可见的分数贡献及单项偏好敏感性",
    "可見的分數貢獻及單項偏好敏感性"
  ],
  "The demo uses example courses and non-identifying preferences. It does not save a learner profile; the linked public code has no explicit licence.": [
    "演示使用示例课程和不含身份信息的偏好，不保存学习者档案；链接的公开代码没有明确许可。",
    "演示使用示例課程和不含身份資訊的偏好，不保存學習者檔案；連結的公開程式碼沒有明確許可。"
  ],
  "Archive": [
    "已归档",
    "已歸檔"
  ],
  "STUDY-RL": [
    "STUDY-RL",
    "STUDY-RL"
  ],
  "REINFORCEMENT LEARNING + LLM POST-TRAINING": [
    "强化学习与大语言模型后训练",
    "強化學習與大語言模型後訓練"
  ],
  "I turned my own reinforcement-learning study into a 26-week course with notebooks, plots and browser labs.": ["我把自己的强化学习笔记整理成 26 周课程，配有笔记本、图表和浏览器实验。", "我把自己的強化學習筆記整理成 26 週課程，附有筆記本、圖表和瀏覽器實驗。"],
  "A practical curriculum connecting reinforcement-learning mathematics, working algorithms and language-model post-training.": [
    "连接强化学习数学、可运行算法和语言模型后训练的实践课程。",
    "連接強化學習數學、可執行演算法和語言模型後訓練的實踐課程。"
  ],
  "PyTorch": [
    "PyTorch",
    "PyTorch"
  ],
  "Jupyter": [
    "Jupyter",
    "Jupyter"
  ],
  "Gymnasium": [
    "Gymnasium",
    "Gymnasium"
  ],
  "LoRA": [
    "LoRA",
    "LoRA"
  ],
  "SFT": [
    "SFT",
    "SFT"
  ],
  "DPO": [
    "DPO",
    "DPO"
  ],
  "pytest": [
    "pytest",
    "pytest"
  ],
  "26-week public course; 25 modules in this atlas": ["公开课程共 26 周；图谱展示其中 25 个模块", "公開課程共 26 週；圖譜展示其中 25 個模組"],
  "64 worked examples and 75 self-checks": [
    "64 个例题与 75 项自测",
    "64 個例題與 75 項自測"
  ],
  "Live Q-learning, SARSA, LoRA and DPO exercises": [
    "实时 Q-learning、SARSA、LoRA 和 DPO 练习",
    "實時 Q-learning、SARSA、LoRA 和 DPO 練習"
  ],
  "32 recorded before-and-after fine-tuning answers": [
    "32 组微调前后的记录答案",
    "32 組微調前後的記錄答案"
  ],
  "Curriculum syllabus": [
    "课程大纲",
    "課程大綱"
  ],
  "Sequential Decisions Lab": [
    "序贯决策实验室",
    "序貫決策實驗室"
  ],
  "Bandit Lab": [
    "多臂老虎机实验室",
    "多臂老虎機實驗室"
  ],
  "EXPLORATION × EXPLOITATION": [
    "探索与利用",
    "探索與利用"
  ],
  "I made a STUDY-RL lab to see when it pays to try a new option and when to stick with what works.": ["我为 STUDY-RL 做了这个实验，看看什么时候值得尝试新选项，什么时候该沿用已知的好办法。", "我為 STUDY-RL 做了這個實驗，看看什麼時候值得嘗試新選項，什麼時候該沿用已知的好方法。"],
  "A browser-native policy laboratory for seeing how epsilon-greedy, UCB1 and Beta-Bernoulli Thompson Sampling learn from uncertain rewards.": [
    "浏览器策略实验室，展示 epsilon-greedy、UCB1 和 Beta-Bernoulli Thompson Sampling 如何从不确定奖励中学习。",
    "瀏覽器策略實驗室，展示 epsilon-greedy、UCB1 和 Beta-Bernoulli Thompson Sampling 如何從不確定獎勵中學習。"
  ],
  "This STUDY-RL companion lets you see which option a policy chooses and how its estimates change. Run twelve paired comparisons of epsilon-greedy, UCB1 and Thompson Sampling with binary rewards. In the Gaussian scenario, replay epsilon-greedy or the Gaussian UCB rule. Separate charts show the expected reward gap for the chosen actions and the gap in the sampled outcomes.": ["这个 STUDY-RL 配套实验可以查看策略选了哪个选项，以及估计值如何改变。用二元奖励做十二组配对实验，比较 ε 贪心、UCB1 和汤普森采样。在高斯场景中，可以重放 ε 贪心或高斯 UCB 策略。图表分别展示所选动作的预期奖励差距和样本中的实际差距。", "這個 STUDY-RL 配套實驗可以查看策略選了哪個選項，以及估計值如何改變。用二元獎勵做十二組配對實驗，比較 ε 貪婪、UCB1 和湯普森取樣。在高斯情境中，可以重播 ε 貪婪或高斯 UCB 策略。圖表分別呈現所選動作的預期獎勵差距和樣本中的實際差距。"],
  "Reinforcement learning": [
    "强化学习",
    "強化學習"
  ],
  "Epsilon-greedy": [
    "ε-贪心",
    "ε-貪心"
  ],
  "UCB1": [
    "UCB1",
    "UCB1"
  ],
  "Thompson Sampling": [
    "Thompson 采样",
    "Thompson 取樣"
  ],
  "Step through seeded policy decisions": [
    "逐步检查带种子的策略决策",
    "逐步檢查帶種子的策略決策"
  ],
  "Compare expected and realised reward gaps": [
    "比较期望奖励差距与实际奖励差距",
    "比較期望獎勵差距與實際獎勵差距"
  ],
  "Twelve paired comparisons with binary rewards": ["使用二元奖励的十二组配对比较", "使用二元獎勵的十二組配對比較"],
  "Inspect estimates and updates after each action": [
    "检查每次动作后的估计与更新",
    "檢查每次動作後的估計與更新"
  ],
  "All arms, probabilities and rewards are fictional and generated locally for learning.": [
    "所有选项、概率和奖励均为虚构，并在本地生成用于学习。",
    "所有選項、機率和獎勵均為虛構，並在本地生成用於學習。"
  ],
  "Microrobot Pose & Depth": [
    "微型机器人姿态与深度",
    "微型機器人姿態與深度"
  ],
  "COMPUTER VISION MODEL STUDY": [
    "计算机视觉模型研究",
    "計算機視覺模型研究"
  ],
  "I built a custom CNN and adapted ResNet18, ResNet34, MobileNetV3 and ViT to predict 40 pitch–roll classes or a continuous depth value from 224×224 images. The developed residual CNN has 4,154,856 pose-classification parameters. The interactive architecture view follows features through each model and changes the output head between tasks. Saved microscopy, pose predictions and Grad-CAM maps help explain the results. In a separate run I retrained ResNet34 on the combined training and validation sets. The final results table lists a test depth RMSE of 0.0204 and MAE of 0.0141 on the normalised depth scale. The original image-level split can mix related frames between training and testing; a fictional sequence exercise shows why unseen recordings provide a stronger evaluation. The model atlas distinguishes partially pretrained and newly initialised layers, and compares declared tensor shapes and parameter counts with older saved checkpoints.": [
    "我构建了自定义 CNN，并将 ResNet18、ResNet34、MobileNetV3 和 ViT 改造为从 224×224 图像预测 40 种俯仰—横滚类别或连续深度值。开发后的残差 CNN 姿态分类模型包含 4,154,856 个参数。交互架构视图沿各模型追踪特征，并可切换两种任务的输出头。保存的显微图像、姿态预测和 Grad-CAM 图帮助解释结果。我在另一轮实验中合并训练集与验证集，重新训练 ResNet34。最终结果表显示，在归一化深度尺度上，测试集的深度 RMSE 为 0.0204，MAE 为 0.0141。原有按图像切分可能把相关帧分散到训练集和测试集；虚构序列实验说明为何完整未见过的录像能提供更有力的评估。模型图谱区分部分预训练层与新初始化层，并将定义中的张量形状和参数量与较早保存的检查点比较。",
    "我建置了自訂 CNN，並將 ResNet18、ResNet34、MobileNetV3 和 ViT 改造為從 224×224 圖像預測 40 種俯仰—橫滾類別或連續深度值。開發後的殘差 CNN 姿態分類模型包含 4,154,856 個參數。互動架構視圖沿各模型追蹤特徵，並可切換兩種任務的輸出頭。儲存的顯微影像、姿態預測和 Grad-CAM 圖有助於解讀結果。我在另一輪實驗中合併訓練集與驗證集，重新訓練 ResNet34。最終結果表顯示，在正規化深度尺度上，測試集的深度 RMSE 為 0.0204，MAE 為 0.0141。原有按圖像切分可能把相關影格分散到訓練集和測試集；虛構序列實驗說明為何完整未見過的錄影能提供更有力的評估。模型圖譜區分部分預訓練層與新初始化層，並將定義中的張量形狀和參數量與較早保存的檢查點比較。"
  ],
  "ResNet": [
    "ResNet",
    "ResNet"
  ],
  "MobileNet": [
    "MobileNet",
    "MobileNet"
  ],
  "ViT": [
    "ViT",
    "ViT"
  ],
  "Grad-CAM": [
    "Grad-CAM",
    "Grad-CAM"
  ],
  "Custom residual CNN and four pretrained-model adaptations": [
    "自定义残差 CNN 与四种预训练模型改造",
    "自訂殘差 CNN 與四種預訓練模型改造"
  ],
  "40 orientation classes and continuous depth estimation": [
    "40 种方向类别与连续深度估计",
    "40 種方向類別與連續深度估計"
  ],
  "Interactive model stages, shapes and parameter counts": [
    "交互查看模型阶段、形状和参数数量",
    "互動查看模型階段、形狀和參數數量"
  ],
  "Same-image pose/depth Grad-CAM comparison": [
    "同一图像的姿态与深度 Grad-CAM 比较",
    "同一圖像的姿態與深度 Grad-CAM 比較"
  ],
  "Selected recorded microscopy and response maps are shown alongside illustrative diagrams. Full datasets and trained weights remain private.": [
    "展示部分记录的显微图像与响应图，并配合说明性示意图。完整数据集和训练权重保持私密。",
    "展示部分記錄的顯微圖像與響應圖，並配合說明性示意圖。完整資料集和訓練權重保持私密。"
  ],
  "Machine Learning": [
    "机器学习",
    "機器學習"
  ],
  "Trustworthy MRI Reconstruction": [
    "可信 MRI 重建",
    "可信 MRI 重建"
  ],
  "MRI Trust Lab": [
    "MRI 可信性实验室",
    "MRI 可信性實驗室"
  ],
  "UNCERTAINTY-AWARE MEDICAL IMAGING": [
    "考虑不确定性的医学影像",
    "考慮不確定性的醫學影像"
  ],
  "I designed a four-level residual U-Net with three learnable soft data-consistency steps for retrospectively undersampled cardiac MRI. The study compares MC-dropout and deep ensembles, tests adversarial perturbations and MR-to-CT shift, and measures the effect on eight-class segmentation. At R=4×, the reported reconstruction reaches 31.90 dB PSNR and 0.889 SSIM. Synthetic browser experiments connect acquisition budget, error distribution and uncertainty ranking to the resulting measures. Training used Optuna-selected loss and dropout settings; robustness tests include single-step FGSM and iterative PGD attacks, measured against the zero-filled baseline.": [
    "我为回顾性欠采样心脏 MRI 设计了四层残差 U-Net 和三个可学习的软数据一致性步骤。研究比较 MC-dropout 与深度集成，测试对抗扰动和 MR 到 CT 的分布变化，并衡量对八类分割的影响。在 R=4× 时，报告的重建结果达到 31.90 dB PSNR 和 0.889 SSIM。浏览器合成实验将采集预算、误差分布和不确定性排序与相应指标联系起来。训练采用 Optuna 选择的损失和 dropout 设置；稳健性测试包括单步 FGSM 与迭代 PGD 攻击，并与零填充基线比较。",
    "我為回顧性欠取樣心臟 MRI 設計了四層殘差 U-Net 和三個可學習的軟資料一致性步驟。研究比較 MC-dropout 與深度集成，測試對抗擾動和 MR 到 CT 的分布變化，並衡量對八類分割的影響。在 R=4× 時，報告的重建結果達到 31.90 dB PSNR 和 0.889 SSIM。瀏覽器合成實驗將採集預算、誤差分布和不確定性排序與相應指標聯繫起來。訓練採用 Optuna 選擇的損失和 dropout 設定；穩健性測試包括單步 FGSM 與迭代 PGD 攻擊，並與零填充基線比較。"
  ],
  "U-Net": [
    "U-Net",
    "U-Net"
  ],
  "FFT / k-space": [
    "FFT / k 空间",
    "FFT / k 空間"
  ],
  "MC Dropout": [
    "MC Dropout",
    "MC Dropout"
  ],
  "Deep Ensembles": [
    "深度集成",
    "深度集成"
  ],
  "Optuna": [
    "Optuna",
    "Optuna"
  ],
  "7,756,580-parameter residual U-Net + three soft-DC scalars": [
    "7,756,580 参数残差 U-Net 与三个软数据一致性标量",
    "7,756,580 參數殘差 U-Net 與三個軟資料一致性純量"
  ],
  "31.90 dB PSNR and 0.889 SSIM at R=4×": [
    "R=4× 时 PSNR 31.90 dB、SSIM 0.889",
    "R=4× 時 PSNR 31.90 dB、SSIM 0.889"
  ],
  "Soft-DC ablation causes an 8.1 dB collapse": [
    "移除软数据一致性后下降 8.1 dB",
    "移除軟資料一致性後下降 8.1 dB"
  ],
  "Ensemble ECE 0.017; MC Dropout error correlation r=0.590": [
    "集成 ECE 0.017；MC Dropout 误差相关系数 r=0.590",
    "集成 ECE 0.017；MC Dropout 誤差相關係數 r=0.590"
  ],
  "92% downstream Dice preservation at R=4×": [
    "R=4× 时保留下游 Dice 的 92%",
    "R=4× 時保留下游 Dice 的 92%"
  ],
  "The demo includes a saved reconstruction figure from the public study repository, reported aggregate results and synthetic illustrations. It does not load raw MRI datasets or trained model weights. This educational research demonstration is not a diagnostic tool. The linked public code has no explicit licence.": [
    "演示包含来自公开研究仓库的已保存重建图、报告中的汇总结果和合成示意。它不会加载原始 MRI 数据集或已训练模型的权重。这是教学研究演示，并非诊断工具。链接中的公开代码没有明确许可。",
    "示範包含來自公開研究儲存庫的已儲存重建圖、報告中的彙總結果和合成示意。它不會載入原始 MRI 資料集或已訓練模型的權重。這是教學研究示範，並非診斷工具。連結中的公開程式碼沒有明確授權。"
  ],
  "Neural CFD Surrogates": [
    "神经网络 CFD 代理模型",
    "神經網路 CFD 代理模型"
  ],
  "CFD × 3": [
    "CFD × 3",
    "CFD × 3"
  ],
  "FNO × MESHGRAPHNET × U-NET": [
    "FNO × MESHGRAPHNET × U-NET",
    "FNO × MESHGRAPHNET × U-NET"
  ],
  "I completed and trained three neural approaches to predicting velocity and pressure. The Fourier operator maps ten input frames to ten future frames, MeshGraphNet predicts repeatedly on the original mesh, and U-Net predicts the next rasterised field. The browser explains their representations with an animated Fourier walkthrough, graph processors and selectable skip connections. Saved GNN sequences include 20 rollout frames and 30 simulation frames showing horizontal velocity, vertical velocity and pressure. Runs use different evaluation conditions, including a shifted U-Net result, so they do not form a common accuracy ranking. The architecture atlas also reconciles tensor shapes and checkpoint compatibility, keeping saved results attached to the implementation and evaluation conditions that produced them.": [
    "我完成并训练了三种预测速度和压力的神经网络方法。Fourier 算子把十帧输入映射为未来十帧，MeshGraphNet 在原始网格上反复预测，U-Net 则预测下一帧栅格化场。浏览器通过 Fourier 动画、图处理模块和可选跳跃连接解释表示方式。保存的 GNN 序列包含 20 帧递推预测与 30 帧模拟，展示水平速度、垂直速度和压力。各实验评估条件不同，U-Net 还使用了发生分布变化的数据，因此这些结果不能构成统一的准确度排名。架构图谱还核对张量形状与检查点兼容性，使保存的结果始终对应到产生它们的实现和评估条件。",
    "我完成並訓練了三種預測速度和壓力的神經網路方法。Fourier 算子把十影格輸入映射為未來十影格，MeshGraphNet 在原始網格上反覆預測，U-Net 則預測下一影格柵格化場。瀏覽器透過 Fourier 動畫、圖處理模組和可選跳躍連接解釋表示方式。保存的 GNN 序列包含 20 個遞推預測影格與 30 個模擬影格，展示水平速度、垂直速度和壓力。各實驗評估條件不同，U-Net 還使用了發生分布變化的資料，因此這些結果不能構成統一的準確度排名。架構圖譜還核對張量形狀與檢查點相容性，使保存的結果始終對應到產生它們的實作和評估條件。"
  ],
  "FNO": [
    "FNO",
    "FNO"
  ],
  "MeshGraphNet": [
    "MeshGraphNet",
    "MeshGraphNet"
  ],
  "CFD": [
    "CFD",
    "CFD"
  ],
  "Baseline FNO: 3.99M parameters, relative L2 0.0163": [
    "基线 FNO：399 万参数，相对 L2 误差 0.0163",
    "基線 FNO：399 萬參數，相對 L2 誤差 0.0163"
  ],
  "MeshGraphNet: 8,323 parameters, relative L2 0.0165": [
    "MeshGraphNet：8,323 参数，相对 L2 误差 0.0165",
    "MeshGraphNet：8,323 參數，相對 L2 誤差 0.0165"
  ],
  "U-Net: 50.54M parameters and a separate shifted evaluation": [
    "U-Net：5,054 万参数，使用单独的分布变化评估",
    "U-Net：5,054 萬參數，使用單獨的分布變化評估"
  ],
  "Vertical-velocity playback and same-sequence frame comparison": [
    "垂直速度播放与同序列帧比较",
    "垂直速度播放與同序列影格比較"
  ],
  "Residual and multi-scale Fourier design experiments": [
    "残差与多尺度 Fourier 设计实验",
    "殘差與多尺度 Fourier 設計實驗"
  ],
  "Selected recorded fields and model diagrams are available here. Full simulation datasets and trained weights remain private.": [
    "这里提供部分记录场和模型示意图。完整模拟数据集和训练权重保持私密。",
    "這裡提供部分記錄場和模型示意圖。完整模擬資料集和訓練權重保持私密。"
  ],
  "Precomputed coloured flow field around a cylinder and downstream wake": [
    "预先计算的圆柱周围及下游尾流彩色流场",
    "預先計算的圓柱周圍及下游尾流彩色流場"
  ],
  "Precomputed cylinder-wake field from the FNO experiment · qualitative view": [
    "FNO 实验中预先计算的圆柱尾流场 · 定性视图",
    "FNO 實驗中預先計算的圓柱尾流場 · 定性視圖"
  ],
  "Air-Quality Sensor Optimisation": [
    "空气质量传感器优化",
    "空氣品質感測器最佳化"
  ],
  "Air Quality ML": [
    "空气质量机器学习",
    "空氣品質機器學習"
  ],
  "COST-AWARE REGRESSION": [
    "考虑成本的回归",
    "考慮成本的迴歸"
  ],
  "Predicting carbon-monoxide concentration while balancing regression accuracy, interpretability and a hypothetical sensor budget.": [
    "预测一氧化碳浓度，同时平衡回归精度、可解释性和假设的传感器预算。",
    "預測一氧化碳濃度，同時平衡迴歸精度、可解釋性和假設的感測器預算。"
  ],
  "I used 7,674 ambient observations to predict CO(GT) from eleven sensor and environmental signals. Imputation and scaling were fitted on the training partition before comparing OLS, Ridge, LASSO and polynomial and RBF kernel models. A later exercise connects selected signals with assumed hardware prices. The browser presents the five recorded models and lets visitors explore sensor-cost and interpretability choices. The random 80/20 split does not establish performance at a future time or a new site.": [
    "我使用 7,674 次环境观测，根据十一项传感器及环境信号预测 CO(GT)。在训练集上拟合缺失值填补与缩放，再比较 OLS、Ridge、LASSO、多项式和 RBF 核模型。后续练习将选定信号与假设硬件价格连接起来。浏览器展示五种记录模型，并支持探索传感器成本和可解释性选择。随机 80/20 切分不能证明未来时间或新地点的性能。",
    "我使用 7,674 次環境觀測，根據十一項感測器及環境訊號預測 CO(GT)。在訓練集上擬合缺失值填補與縮放，再比較 OLS、Ridge、LASSO、多項式和 RBF 核模型。後續練習將選定訊號與假設硬體價格連接起來。瀏覽器展示五種記錄模型，並支持探索感測器成本和可解釋性選擇。隨機 80/20 切分不能證明未來時間或新地點的性能。"
  ],
  "scikit-learn": [
    "scikit-learn",
    "scikit-learn"
  ],
  "KNN imputation": [
    "KNN 缺失值填补",
    "KNN 缺失值填補"
  ],
  "Ridge / LASSO": [
    "Ridge / LASSO",
    "Ridge / LASSO"
  ],
  "Kernel ridge": [
    "核岭回归",
    "核嶺迴歸"
  ],
  "Data preparation": [
    "数据准备",
    "資料準備"
  ],
  "7,674 observations: 6,139 training and 1,535 test": [
    "7,674 次观测：6,139 条训练、1,535 条测试",
    "7,674 次觀測：6,139 條訓練、1,535 條測試"
  ],
  "Training-only imputation and scaling": [
    "仅在训练集拟合填补与缩放",
    "僅在訓練集擬合填補與縮放"
  ],
  "Five regression-model comparisons": [
    "五种回归模型比较",
    "五種迴歸模型比較"
  ],
  "Illustrative sensor-cost and interpretability trade-offs": [
    "说明性的传感器成本与可解释性权衡",
    "說明性的感測器成本與可解釋性權衡"
  ],
  "Recorded coursework results and illustrative cost assumptions are labelled separately. Raw observations are not included.": [
    "课程记录结果与说明性成本假设分别标注，不包含原始观测数据。",
    "課程記錄結果與說明性成本假設分別標註，不包含原始觀測資料。"
  ],
  "Cost-Sensitive Cyber Detection": [
    "成本敏感的网络威胁检测",
    "成本敏感的網路威脅檢測"
  ],
  "Cyber Detection": [
    "网络威胁检测",
    "網路威脅檢測"
  ],
  "NETWORK-FLOW CLASSIFICATION": [
    "网络流量分类",
    "網路流量分類"
  ],
  "Comparing network-flow classifiers and alert thresholds when missed attacks and false alarms carry different costs.": [
    "在漏报攻击与误报成本不同的情况下，比较网络流量分类器与告警阈值。",
    "在漏報攻擊與誤報成本不同的情況下，比較網路流量分類器與告警閾值。"
  ],
  "I compared logistic and kernel classifiers, ROC behaviour and an expected-cost threshold model on 10,000 labelled network-flow rows. The work illustrates how operational priorities change the alert threshold. Later review found 4,904 duplicate rows beyond their first occurrence and 54.2% exact test-to-training overlap, alongside preprocessing and threshold-selection leakage. The recorded curves therefore explain the historical workflow, but require a clean, separate evaluation before they can support a detection-performance claim. A valid rerun needs deduplication or grouped splitting, transforms fitted only on training data, threshold choice on validation data and an untouched final test.": [
    "我在 10,000 条标记网络流量记录上比较逻辑回归与核分类器、ROC 表现和期望成本阈值模型，展示业务优先级如何改变告警阈值。后续检查发现首次出现之外还有 4,904 条重复记录，测试集与训练集精确重叠达到 54.2%，同时存在预处理和阈值选择泄漏。因此记录曲线可以解释当时的流程，但要支持检测性能结论，仍需干净、独立的评估。有效的重跑需要去重或按组划分，仅在训练数据上拟合变换，在验证数据上选择阈值，并保留未经使用的最终测试集。",
    "我在 10,000 條標記網路流量記錄上比較邏輯迴歸與核分類器、ROC 表現和期望成本閾值模型，展示業務優先級如何改變告警閾值。後續檢查發現首次出現之外還有 4,904 條重複記錄，測試集與訓練集精確重疊達到 54.2%，同時存在預處理和閾值選擇洩漏。因此記錄曲線可以解釋當時的流程，但要支持檢測性能結論，仍需乾淨、獨立的評估。有效的重跑需要去重或按組劃分，僅在訓練資料上擬合轉換，在驗證資料上選擇門檻，並保留未經使用的最終測試集。"
  ],
  "Data analysis": [
    "数据分析",
    "資料分析"
  ],
  "Logistic regression": [
    "逻辑回归",
    "邏輯迴歸"
  ],
  "SVM": [
    "SVM",
    "SVM"
  ],
  "ROC analysis": [
    "ROC 分析",
    "ROC 分析"
  ],
  "10,000 labelled network-flow examples": [
    "10,000 条标记网络流量示例",
    "10,000 條標記網路流量示例"
  ],
  "Logistic and kernel classifier comparison": [
    "逻辑回归 与核分类器比较",
    "邏輯迴歸 與核分類器比較"
  ],
  "False-alarm versus missed-attack cost controls": [
    "误报与漏报攻击的成本控制",
    "誤報與漏報攻擊的成本控制"
  ],
  "Evaluation limitations made clear alongside the results": [
    "结果旁明确说明评估限制",
    "結果旁明確說明評估限制"
  ],
  "The historical results are not a validated operational detector. Duplicate handling and a clean evaluation are needed before using its performance estimates.": [
    "历史结果不代表经过验证的实际检测系统。使用性能估计前，需要处理重复记录并重新进行干净评估。",
    "歷史結果不代表經過驗證的實際檢測系統。使用性能估計前，需要處理重複記錄並重新進行乾淨評估。"
  ],
  "Regularisation Paths · Air-Quality Companion": [
    "正则化路径：空气质量配套实验",
    "正則化路徑：空氣品質配套實驗"
  ],
  "Regularisation Paths": [
    "正则化路径",
    "正則化路徑"
  ],
  "INTERACTIVE ML FOUNDATIONS": [
    "交互机器学习基础",
    "互動機器學習基礎"
  ],
  "The mathematical companion to the Air-Quality ML Decision Lab, isolating how L1 and L2 penalties alter standardised coefficient paths.": [
    "空气质量机器学习实验的数学配套，单独展示 L1 和 L2 惩罚如何改变标准化系数路径。",
    "空氣品質機器學習實驗的數學配套，單獨展示 L1 和 L2 懲罰如何改變標準化係數路徑。"
  ],
  "Ridge spreads shrinkage across the coefficients, while LASSO can set some coefficients to zero. In the air-quality study, the recorded choices were Ridge alpha 8.6975 and LASSO alpha 0.0010, with ten of eleven LASSO features retained. The browser uses a simpler orthonormal synthetic design so visitors can follow the exact shrinkage and soft-threshold calculations as the penalty changes.": [
    "Ridge 对各系数进行收缩，LASSO 则可以把部分系数降为零。空气质量研究记录的选择是 Ridge alpha 8.6975 和 LASSO alpha 0.0010，其中 LASSO 保留了十一项中的十项特征。浏览器使用更简单的正交归一合成设计，让访客随惩罚强度变化逐步理解精确的收缩和软阈值计算。",
    "Ridge 對各系數進行收縮，LASSO 則可以把部分系數降為零。空氣品質研究記錄的選擇是 Ridge alpha 8.6975 和 LASSO alpha 0.0010，其中 LASSO 保留了十一項中的十項特徵。瀏覽器使用更簡單的正交歸一合成設計，讓訪客隨懲罰強度變化逐步理解精確的收縮和軟閾值計算。"
  ],
  "Data visualisation": [
    "数据可视化",
    "資料視覺化"
  ],
  "Interactive Ridge and LASSO coefficient paths": [
    "交互 Ridge 与 LASSO 系数路径",
    "互動 Ridge 與 LASSO 係數路徑"
  ],
  "Exact shrinkage in a controlled example": [
    "受控示例中的精确收缩",
    "受控示例中的精確收縮"
  ],
  "Connection to the recorded air-quality model comparison": [
    "连接记录的空气质量模型比较",
    "連接記錄的空氣品質模型比較"
  ],
  "Safety-Critical AI Studies": [
    "安全关键 AI 研究",
    "安全關鍵 AI 研究"
  ],
  "UNCERTAINTY, CALIBRATION & CONFORMAL PREDICTION": [
    "不确定性、校准与共形预测",
    "不確定性、校準與共形預測"
  ],
  "Studying when model confidence can be trusted through uncertainty estimates, probability calibration and conformal prediction.": [
    "通过不确定性估计、概率校准和共形预测，研究何时可以信任模型置信度。",
    "透過不確定性估計、機率校準和共形預測，研究何時可以信任模型信心度。"
  ],
  "My computational study moves from bootstrap and Bayesian uncertainty to temperature scaling and split-conformal prediction. Temperature scaling reduced ECE from 0.03994 to 0.03792 but slightly worsened test negative log-likelihood, showing that calibration measures can disagree. A recorded exchangeable-data experiment achieved 95.75% empirical coverage. The interactive companion explores why changing the input distribution can break that coverage guarantee.": [
    "我的计算研究从自助重采样与贝叶斯不确定性，扩展到温度缩放和分割共形预测。温度缩放使 ECE 从 0.03994 降至 0.03792，但测试负对数似然略有恶化，说明校准指标可能给出不同结论。一个满足可交换性的记录实验达到 95.75% 经验覆盖率。交互配套工具探索输入分布变化为何可能破坏覆盖保证。",
    "我的計算研究從自助重抽樣與貝氏不確定性，擴展到溫度縮放和分割共形預測。溫度縮放使 ECE 從 0.03994 降至 0.03792，但測試負對數似然略有惡化，說明校準指標可能給出不同結論。一個滿足可交換性的記錄實驗達到 95.75% 經驗覆蓋率。互動配套工具探索輸入分布變化為何可能破壞覆蓋保證。"
  ],
  "Bayesian modelling": [
    "贝叶斯建模",
    "貝氏建模"
  ],
  "Calibration": [
    "校准",
    "校準"
  ],
  "Conformal prediction": [
    "共形预测",
    "共形預測"
  ],
  "ECE 0.03994 → 0.03792": [
    "ECE 从 0.03994 降至 0.03792",
    "ECE 從 0.03994 降至 0.03792"
  ],
  "95.75% empirical coverage under exchangeability": [
    "可交换条件下经验覆盖率 95.75%",
    "可交換條件下經驗覆蓋率 95.75%"
  ],
  "Covariate-shift limitation made explicit": [
    "明确说明协变量分布变化的限制",
    "明確說明協變量分布變化的限制"
  ],
  "Safe Learning to Defer for Insurance Fraud Detection": [
    "保险欺诈检测中的安全学习转交",
    "保險欺詐檢測中的安全學習轉交"
  ],
  "Safe-L2D": [
    "Safe-L2D",
    "Safe-L2D"
  ],
  "RISK-SENSITIVE SELECTIVE PREDICTION": [
    "考虑风险的选择性预测",
    "考慮風險的選擇性預測"
  ],
  "A fraud-screening study that uses a simulated reviewer to explore when to hand over uncertain claims.": ["一项保险欺诈筛查研究，利用模拟审核员探索何时应将不确定的理赔交给人工复核。", "一項保險詐欺篩查研究，利用模擬審查員探討何時應將不確定的理賠案件交給人工複核。"],
  "I co-authored this study with Miltiades Georgantzis and Sulieman Ibsais. We combined calibrated XGBoost, sequential Bayesian uncertainty and a rule that hands over claims when confidence is low or uncertainty is high. With simulated reviewer decisions, the combined system reached 89.5% accuracy and handled 64% of the claims automatically. The browser uses fictional claims to show how the rule and its worst-case loss calculation work.": ["我与 Miltiades Georgantzis 和 Sulieman Ibsais 共同完成了这项研究。我们结合校准后的 XGBoost、序贯贝叶斯不确定性估计，以及在置信度低或不确定性高时转交复核的规则。使用模拟审核员的决策时，系统整体准确率为 89.5%，自动处理了 64% 的理赔。浏览器使用虚构理赔案例，演示转交规则以及如何计算尾部的高损失。", "我與 Miltiades Georgantzis 和 Sulieman Ibsais 共同完成了這項研究。我們結合校準後的 XGBoost、序貫貝氏不確定性估計，以及在信心度低或不確定性高時轉交複核的規則。使用模擬審查員的決策時，系統整體準確率為 89.5%，自動處理了 64% 的理賠案件。瀏覽器使用虛構理賠案例，示範轉交規則與如何計算尾端的高損失。"],
  "XGBoost": [
    "XGBoost",
    "XGBoost"
  ],
  "Bayesian KDE": [
    "贝叶斯核密度估计",
    "貝氏核密度估計"
  ],
  "Isotonic calibration": [
    "保序校准",
    "保序校準"
  ],
  "Learning to defer": [
    "学习转交",
    "學習轉交"
  ],
  "CVaR": [
    "CVaR",
    "CVaR"
  ],
  "89.5% accuracy with simulated review and 64% automation": ["模拟审核下，准确率为 89.5%，自动处理比例为 64%", "模擬審查下，準確率為 89.5%，自動處理比例為 64%"],
  "Adjustable confidence and uncertainty deferral": [
    "可调整置信度与不确定性转交阈值",
    "可調整信心度與不確定性轉交閾值"
  ],
  "Inspect the 13-sample CVaR tail": [
    "检查由 13 个样本组成的 CVaR 尾部",
    "檢查由 13 個樣本組成的 CVaR 尾部"
  ],
  "Compare automated coverage with human-review volume": [
    "比较自动处理覆盖率与人工审阅量",
    "比較自動處理覆蓋率與人工審閱量"
  ],
  "The insurance claims in the demo are fictional. The public source has no explicit licence.": ["演示中的保险理赔案例均为虚构。公开源码未注明许可证。", "示範中的保險理賠案例均為虛構。公開原始碼未註明授權條款。"],
  "Causal Adjustment & OPE Lab": [
    "因果调整与离策略评估实验室",
    "因果調整與離策略評估實驗室"
  ],
  "Causal & OPE": [
    "因果与 OPE",
    "因果與 OPE"
  ],
  "CAUSAL GRAPHS · LOGGED POLICIES · OFF-POLICY EVALUATION": [
    "因果图、已记录策略与离策略评估",
    "因果圖、已記錄策略與離策略評估"
  ],
  "I built these two studies to see what I could learn from decisions already made.": ["我做了两个实验，想看看能从已经做出的决策中学到什么。", "我做了兩個實驗，想看看能從已經做出的決策中學到什麼。"],
  "A two-chapter decision lab separating causal adjustment from counterfactual policy evaluation over logged bandit feedback.": [
    "由两个章节组成的决策实验室，区分因果调整与基于已记录老虎机反馈的反事实策略评估。",
    "由兩個章節組成的決策實驗室，區分因果調整與基於已記錄老虎機回饋的反事實策略評估。"
  ],
  "I built two small examples around different questions. In the first, twelve invented observations show how a variable can make a treatment look more or less effective. In the second, I adapted the off-policy estimators from STUDY-RL to work on 24 invented logged decisions. Switch the setting and compare when those estimators agree, when they diverge and how much the logged policy limits what you can say.": ["我围绕两个不同的问题做了小例子。第一个用 12 条虚构观测展示一个变量怎么让治疗看起来更有效或更无效。第二个把 STUDY-RL 的离策略估计方法用到 24 条虚构决策记录上。切换设置，比较估计什么时候接近、什么时候分歧，以及记录数据的策略会怎样限制结论。", "我圍繞兩個不同的問題做了小範例。第一個用 12 筆虛構觀測展示一個變數怎麼讓治療看起來更有效或更無效。第二個把 STUDY-RL 的離策略估計方法用到 24 筆虛構決策紀錄上。切換設定，比較估計什麼時候接近、什麼時候分歧，以及記錄資料的策略會怎樣限制結論。"],
  "The first chapter uses twelve synthetic observations to explain confounding, collider bias, adjustment and overlap in a treatment-effect question. The second adapts the STUDY-RL policy-evaluation methods to 24 synthetic logged decisions with known action probabilities. Visitors compare IPS, SNIPS, Direct, doubly robust and SWITCH-DR estimates, then change the target policy, overlap and weight clipping. Effective sample size and per-row weights show when a result depends heavily on only a few observations. The recorded policy-evaluation methods come from STUDY-RL Week 11 and fit one ridge reward model per action. The interactive SWITCH threshold controls when the doubly robust correction is replaced by the direct model estimate.": [
    "第一章用十二条合成观测解释治疗效应问题中的混杂、碰撞点偏差、调整和重叠。第二章将 STUDY-RL 策略评估方法用于 24 条动作概率已知的合成决策记录。访客比较 IPS、SNIPS、Direct、双重稳健和 SWITCH-DR 估计，并改变目标策略、重叠及权重截断。有效样本量与逐行权重显示结果何时高度依赖少数观测。记录的策略评估方法来自 STUDY-RL 第 11 周，并为每个动作拟合一个岭回归奖励模型。交互式 SWITCH 阈值控制何时用直接模型估计替代双重稳健修正项。",
    "第一章用十二條合成觀測解釋治療效應問題中的混雜、碰撞點偏差、調整和重疊。第二章將 STUDY-RL 策略評估方法用於 24 條動作機率已知的合成決策記錄。訪客比較 IPS、SNIPS、Direct、雙重穩健和 SWITCH-DR 估計，並改變目標策略、重疊及權重截斷。有效樣本量與逐行權重顯示結果何時高度依賴少數觀測。記錄的策略評估方法來自 STUDY-RL 第 11 週，並為每個動作擬合一個嶺迴歸獎勵模型。互動式 SWITCH 門檻控制何時用直接模型估計替代雙重穩健修正項。"
  ],
  "Causal DAGs": [
    "因果有向无环图",
    "因果有向無環圖"
  ],
  "Hájek IPW": [
    "Hájek 逆概率加权",
    "Hájek 逆機率加權"
  ],
  "IPS / SNIPS": [
    "IPS / SNIPS",
    "IPS / SNIPS"
  ],
  "Direct / DR / SWITCH-DR": [
    "Direct / DR / SWITCH-DR",
    "Direct / DR / SWITCH-DR"
  ],
  "Effective sample size": [
    "有效样本量",
    "有效樣本量"
  ],
  "Clickable confounder and collider paths": [
    "可点击的混杂与碰撞点路径",
    "可點擊的混雜與碰撞點路徑"
  ],
  "Separate logged and proposed policies": [
    "区分已记录策略与拟采用策略",
    "區分已記錄策略與擬採用策略"
  ],
  "Five off-policy value estimators": [
    "五种离策略价值估计量",
    "五種離策略價值估計量"
  ],
  "Inspect overlap, clipping and effective sample size": [
    "检查重叠、截断和有效样本量",
    "檢查重疊、截斷和有效樣本量"
  ],
  "All observations and logged decisions in the browser are synthetic teaching examples.": [
    "浏览器中的所有观测和决策记录均为合成教学示例。",
    "瀏覽器中的所有觀測和決策記錄均為合成教學示例。"
  ],
  "Four Models of Corporate Innovation": [
    "企业创新的四种模式",
    "企業創新的四種模式"
  ],
  "4 Models": [
    "四种模式",
    "四種模式"
  ],
  "INNOVATION MANAGEMENT REFLECTION": [
    "创新管理思考",
    "創新管理思考"
  ],
  "Innovation strategy": [
    "创新战略",
    "創新戰略"
  ],
  "Organisational ambidexterity": [
    "组织双元性",
    "組織雙元性"
  ],
  "Corporate entrepreneurship": [
    "企业内部创业",
    "企業內部創業"
  ],
  "Portfolio concentration": [
    "资源组合集中度",
    "資源組合集中度"
  ],
  "Scenario modelling": [
    "情境建模",
    "情境建模"
  ],
  "Interactive ownership and resource-authority matrix": [
    "责任归属与资源权限的交互矩阵",
    "責任歸屬與資源權限的互動矩陣"
  ],
  "Four organisational models": [
    "四种组织模式",
    "四種組織模式"
  ],
  "100-token innovation portfolio": [
    "100 单位创新资源组合",
    "100 單位創新資源組合"
  ],
  "See how test results and time left affect the next funding decision": ["看看测试结果和剩余时间如何影响下一轮拨款", "看看測試結果和剩餘時間如何影響下一輪撥款"],
  "The interactive organisations and projects are fictional. Original assessed prose remains private.": [
    "交互组织与项目均为虚构。原始课程评估文章保持私密。",
    "互動組織與專案均為虛構。原始課程評估文章保持私密。"
  ],
  "VENTURE DESIGN, CRITIQUE AND FUNDING": [
    "创业设计、评议与融资",
    "創業設計、評議與融資"
  ],
  "Venture critique": [
    "创业提案评议",
    "創業提案評議"
  ],
  "Runway modelling": [
    "资金续航建模",
    "資金續航建模"
  ],
  "Six venture claims with adjustable supporting evidence": [
    "六项创业主张及可调整的支持证据",
    "六項創業主張及可調整的佐證"
  ],
  "Bottom-up market and customer-pipeline calculations": [
    "自下而上的市场与客户转化计算",
    "自下而上的市場與客戶轉化計算"
  ],
  "Funding, runway and milestone comparison": [
    "融资、资金续航与里程碑比较",
    "融資、資金續航與里程碑比較"
  ],
  "Three fictional business scenarios": [
    "三个虚构商业情境",
    "三個虛構商業情境"
  ],
  "All businesses, claims and numeric inputs in the demo are fictional. Original assessed work and real venture details remain private.": [
    "演示中的企业、主张和数值输入均为虚构。原始评估作业和真实创业细节保持私密。",
    "演示中的企業、主張和數值輸入均為虛構。原始評估作業和真實創業細節保持私密。"
  ],
  "PC-SAFT Thermodynamics Workbench": [
    "PC-SAFT 热力学工作台",
    "PC-SAFT 熱力學工作臺"
  ],
  "PC-SAFT Lab": [
    "PC-SAFT 实验室",
    "PC-SAFT 實驗室"
  ],
  "EQUATION-OF-STATE SCIENTIFIC COMPUTING": [
    "状态方程科学计算",
    "狀態方程科學計算"
  ],
  "Clapeyron.jl": [
    "Clapeyron.jl",
    "Clapeyron.jl"
  ],
  "PC-SAFT": [
    "PC-SAFT",
    "PC-SAFT"
  ],
  "PyPlot": [
    "PyPlot",
    "PyPlot"
  ],
  "Numerical thermodynamics": [
    "数值热力学",
    "數值熱力學"
  ],
  "Julia workflows for bulk properties and phase equilibrium": [
    "用于体相性质与相平衡的 Julia 工作流",
    "用於體相性質與相平衡的 Julia 工作流"
  ],
  "Hard-chain and dispersion energy contributions": [
    "硬链与色散能贡献",
    "硬鏈與色散能貢獻"
  ],
  "Interactive binary-mixture sensitivity": [
    "二元混合物交互敏感性分析",
    "二元混合物互動敏感性分析"
  ],
  "Pressure–density curves with typeset equations": [
    "配有数学排版的压力—密度曲线",
    "配有數學排版的壓力—密度曲線"
  ],
  "The browser uses invented fluid parameters and publicly attributed equations. Compound-specific research and experimental data remain private.": [
    "浏览器使用虚构流体参数和公开署名的方程。具体化合物研究和实验数据保持私密。",
    "瀏覽器使用虛構流體參數和公開署名的方程。具體化合物研究和實驗資料保持私密。"
  ],
  "Solid–Liquid Solubility Workflow": [
    "固液溶解度工作流",
    "固液溶解度工作流"
  ],
  "Solubility Workflow": [
    "溶解度工作流",
    "溶解度工作流"
  ],
  "SOLID–LIQUID EQUILIBRIUM": [
    "固液平衡",
    "固液平衡"
  ],
  "SolidHfus": [
    "SolidHfus",
    "SolidHfus"
  ],
  "Margules activity model": [
    "Margules 活度模型",
    "Margules 活度模型"
  ],
  "Numerical root finding": [
    "数值求根",
    "數值求根"
  ],
  "TypeScript / React": [
    "TypeScript / React",
    "TypeScript / React"
  ],
  "Activity-corrected equilibrium calculation": [
    "带活度修正的平衡计算",
    "帶活度修正的平衡計算"
  ],
  "Visible root-finding convergence": [
    "可见的求根收敛过程",
    "可見的求根收斂過程"
  ],
  "Mole fraction and mg per gram of solvent conversion": [
    "摩尔分数与每克溶剂毫克数换算",
    "摩爾分數與每克溶劑毫克數換算"
  ],
  "Fictional calibration and holdout experiment": [
    "虚构校准与留出实验",
    "虛構校準與留出實驗"
  ],
  "The example uses invented compounds, parameters and observations. It demonstrates the method without publishing private experimental results or claiming predictive validation.": [
    "示例使用虚构化合物、参数和观测，只展示方法，不发布私人实验结果，也不声称已完成预测验证。",
    "示例使用虛構化合物、參數和觀測，只展示方法，不發佈私人實驗結果，也不聲稱已完成預測驗證。"
  ],
  "Molecular Recognition Pipeline": [
    "分子识别流程",
    "分子識別流程"
  ],
  "Molecular Recognition": [
    "分子识别",
    "分子識別"
  ],
  "CP-FTMW · MACROCYCLIC MUSKS": [
    "CP-FTMW 与大环麝香分子",
    "CP-FTMW 與大環麝香分子"
  ],
  "Combining rotational spectroscopy and molecular modelling to distinguish flexible Exaltenone and Muscone conformations.": [
    "结合转动光谱与分子建模，区分柔性的 Exaltenone 和 Muscone 构象。",
    "結合轉動光譜與分子建模，區分柔性的 Exaltenone 和 Muscone 構象。"
  ],
  "CP-FTMW spectroscopy": [
    "CP-FTMW 光谱",
    "CP-FTMW 光譜"
  ],
  "MATLAB": [
    "MATLAB",
    "MATLAB"
  ],
  "Conformer search": [
    "构象搜索",
    "構象搜尋"
  ],
  "Spectral assignment": [
    "谱线指认",
    "譜線指認"
  ],
  "Contributed data and listed as a co-author at ISMS 2025": ["提供研究数据，列为 ISMS 2025 会议共同作者", "提供研究資料，列為 ISMS 2025 會議共同作者"],
  "Conformer search and 2–8 GHz rotational spectroscopy": [
    "构象搜索与 2–8 GHz 转动光谱",
    "構象搜尋與 2–8 GHz 轉動光譜"
  ],
  "20+ Exaltenone and 30+ Muscone conformations reported by the group": [
    "团队报告 20+ 种 Exaltenone 和 30+ 种 Muscone 构象",
    "團隊報告 20+ 種 Exaltenone 和 30+ 種 Muscone 構象"
  ],
  "Interactive spectral matching and conformer views": [
    "交互谱线匹配与构象视图",
    "互動譜線匹配與構象視圖"
  ],
  "The interactive spectra and geometries are synthetic. Unpublished structures and experimental records remain private; the conference record links the public research context.": [
    "交互光谱和几何结构均为合成。未发表结构和实验记录保持私密；会议记录提供公开研究背景。",
    "互動光譜和幾何結構均為合成。未發表結構和實驗記錄保持私密；會議記錄提供公開研究背景。"
  ],
  "2025 ISMS conference record": [
    "2025 年 ISMS 会议记录",
    "2025 年 ISMS 會議記錄"
  ],
  "CPROT Spectroscopy Plotter": [
    "CPROT 光谱绘图工具",
    "CPROT 光譜繪圖工具"
  ],
  "Spec Plotter": [
    "光谱绘图",
    "光譜繪圖"
  ],
  "MATLAB SCIENTIFIC PLOTTING UTILITY": [
    "MATLAB 科学绘图工具",
    "MATLAB 科學繪圖工具"
  ],
  "A compact MATLAB App Designer tool for turning two-column spectroscopy exports into presentation-ready plots with precise frequency navigation and high-resolution export.": [
    "小巧的 MATLAB App Designer 工具，将两列光谱导出数据变为可展示的图表，支持精确频率导航与高分辨率导出。",
    "小巧的 MATLAB App Designer 工具，將雙欄光譜匯出資料變為可展示的圖表，支持精確頻率導覽與高解析度匯出。"
  ],
  "MATLAB App Designer": [
    "MATLAB App Designer",
    "MATLAB App Designer"
  ],
  "MATLAB exportgraphics": [
    "MATLAB exportgraphics",
    "MATLAB exportgraphics"
  ],
  "Scientific visualisation": [
    "科学可视化",
    "科學視覺化"
  ],
  "Desktop GUI": [
    "桌面图形界面",
    "桌面圖形介面"
  ],
  "Single two-column numeric trace workflow": [
    "单条两列数值谱线工作流",
    "單條雙欄數值譜線流程"
  ],
  "Fine/coarse centring plus ±0.1/10/100 MHz pan": [
    "精细/粗略居中及 ±0.1/10/100 MHz 平移",
    "精細/粗略居中及 ±0.1/10/100 MHz 平移"
  ],
  "PNG/JPG/TIF/PDF/EPS export with 600-DPI default": [
    "PNG/JPG/TIF/PDF/EPS 导出，默认 600 DPI",
    "PNG/JPG/TIF/PDF/EPS 匯出，預設 600 DPI"
  ],
  "Responsive two-panel desktop layout": [
    "响应式双面板桌面布局",
    "響應式雙面板桌面佈局"
  ],
  "The browser uses a generated spectrum. Experimental files are not published here; the linked public utility has no explicit licence.": [
    "浏览器使用生成的光谱，不发布实验文件；链接的公开工具没有明确许可。",
    "瀏覽器使用生成的光譜，不發佈實驗文件；連結的公開工具沒有明確許可。"
  ],
  "Accelerator Environment Planner": [
    "加速计算环境规划器",
    "加速計算環境規劃器"
  ],
  "DL Environment": [
    "深度学习环境",
    "深度學習環境"
  ],
  "SCIENTIFIC PYTHON AND GPU SETUP": ["科学计算 Python 与 GPU 环境配置", "科學運算 Python 與 GPU 環境設定"],
  "A recorded scientific Python installer and a browser planner for comparing CPU and GPU setup paths.": ["一份留档的科学计算 Python 安装脚本，以及可比较 CPU 和 GPU 配置路线的浏览器规划工具。", "一份留存的科學運算 Python 安裝指令碼，以及可比較 CPU 和 GPU 設定方式的瀏覽器規劃工具。"],
  "I built a Bash installer that detects the host and accelerator, creates a Python 3.13 Conda environment and installs a scientific package set with PyTorch, TensorFlow and the Hugging Face CLI. Platform-specific routes and fallbacks are followed by import and device checks. The browser planner lets visitors choose example hosts, simulate installation failures and compare more cautious architecture and verification checks. It runs no installer and does not guarantee current compatibility for every historical package route. The installer package list contains 19 core-package targets, four framework targets and one CLI target. Failure injection shows how fallback branches and Bash set -e affect completion, while the comparison view adds package-list and runtime-device checks.": [
    "我编写 Bash 安装器，检测主机与加速器，创建 Python 3.13 Conda 环境，并安装 PyTorch、TensorFlow、Hugging Face CLI 和科学软件包。按平台选择的安装路线与回退步骤之后，会检查导入和设备。浏览器规划器让访客选择示例主机、模拟安装失败，并比较更谨慎的架构与验证检查。它不运行安装程序，也不保证所有历史软件包路线今天仍然兼容。历史目标清单包含 19 个核心软件包目标、四个框架目标和一个 CLI 目标。故障注入展示回退分支与 Bash set -e 如何影响完成情况，对比视图还增加清单核对与运行时设备检查。",
    "我編寫 Bash 安裝器，檢測主機與加速器，建立 Python 3.13 Conda 環境，並安裝 PyTorch、TensorFlow、Hugging Face CLI 和科學套件。按平台選擇的安裝路線與替代路徑步驟之後，會檢查匯入和設備。瀏覽器規劃器讓訪客選擇示例主機、模擬安裝失敗，並比較更謹慎的架構與驗證檢查。它不執行安裝程式，也不保證所有歷史套件路線今天仍然兼容。歷史目標清單包含 19 個核心套件目標、四個框架目標和一個 CLI 目標。故障注入展示備援分支與 Bash set -e 如何影響完成情況，對比視圖還增加清單核對與執行時裝置檢查。"
  ],
  "Bash": [
    "Bash",
    "Bash"
  ],
  "Conda": [
    "Conda",
    "Conda"
  ],
  "TensorFlow": [
    "TensorFlow",
    "TensorFlow"
  ],
  "CUDA / MPS": [
    "CUDA / MPS",
    "CUDA / MPS"
  ],
  "Dependency management": [
    "依赖管理",
    "依賴管理"
  ],
  "OS, architecture and accelerator-aware setup": [
    "根据操作系统、架构和加速器安排安装",
    "根據操作系統、架構和加速器安排安裝"
  ],
  "PyTorch and TensorFlow installation fallbacks": [
    "PyTorch 与 TensorFlow 安装回退",
    "PyTorch 與 TensorFlow 安裝替代方案"
  ],
  "Scientific packages and Hugging Face CLI": [
    "科学软件包与 Hugging Face CLI",
    "科學套件與 Hugging Face CLI"
  ],
  "Simulated failures and import/device verification": [
    "模拟失败及导入/设备验证",
    "模擬失敗及匯入/設備驗證"
  ],
  "The planner uses fictional host profiles and performs no installation, system probing or network requests.": [
    "规划器使用虚构主机配置，不执行安装、系统探测或网络请求。",
    "規劃器使用虛構主機配置，不執行安裝、系統探測或網路請求。"
  ],
  "WSL 2 + GROMACS GPU Setup Notes": [
    "WSL 2 与 GROMACS GPU 环境笔记",
    "WSL 2 與 GROMACS GPU 環境筆記"
  ],
  "GROMACS Setup": [
    "GROMACS 环境",
    "GROMACS 環境"
  ],
  "GPU CONTAINER ENVIRONMENT NOTES": [
    "GPU 容器环境笔记",
    "GPU 容器環境筆記"
  ],
  "I set up GROMACS on a Windows workstation so I could run molecular dynamics for a university project.": ["我在 Windows 工作站上搭建了 GROMACS 环境，用它完成大学项目里的分子动力学模拟。", "我在 Windows 工作站上架設了 GROMACS 環境，用它完成大學專案裡的分子動力學模擬。"],
  "Setting up GPU access in WSL 2 containers and preparing a tutorial molecular topology with GROMACS.": ["在 WSL 2 容器中配置 GPU 访问，并用 GROMACS 为教学示例准备分子拓扑。", "在 WSL 2 容器中設定 GPU 存取，並用 GROMACS 為教學範例準備分子拓樸。"],
  "I used this setup to run molecular dynamics for a university project. In the public notes I record the steps that got me there. First I checked that an NVIDIA sample could see the GPU through WSL 2. In a separate GROMACS container I prepared the KALP-15 tutorial’s topology and position restraints. That gave me a reproducible starting point for the simulation work.": ["我用这套环境完成了大学项目里的分子动力学模拟。公开笔记记录了我搭建环境的过程。我先用 NVIDIA 示例检查经由 WSL 2 能否访问 GPU，然后在另一个 GROMACS 容器里准备 KALP-15 教程的拓扑和位置约束。有了这些步骤，后续模拟也就有了可复现的起点。", "我用這套環境完成了大學專案裡的分子動力學模擬。公開筆記記錄了我架設環境的過程。我先用 NVIDIA 範例檢查能否經由 WSL 2 存取 GPU，再在另一個 GROMACS 容器裡準備 KALP-15 教學範例的拓樸和位置約束。有了這些步驟，後續模擬也就有了可重現的起點。"],
  "I configured WSL 2, CUDA, NVIDIA Container Toolkit and Docker and checked GPU access with NVIDIA’s containerised CUDA sample. Separately, I ran gmx pdb2gmx in a GROMACS container to prepare the KALP-15 tutorial structure. The repository includes the processed structure, topology and position restraints. The record ends at preprocessing.": ["我配置了 WSL 2、CUDA、NVIDIA Container Toolkit 和 Docker，并用 NVIDIA 的 CUDA 容器示例检查 GPU 访问。随后我在 GROMACS 容器中运行 gmx pdb2gmx，处理 KALP-15 教学结构。仓库保留了处理后的结构、拓扑和位置约束。记录到预处理为止。", "我設定了 WSL 2、CUDA、NVIDIA Container Toolkit 和 Docker，並用 NVIDIA 的 CUDA 容器範例檢查 GPU 存取。接著我在 GROMACS 容器中執行 gmx pdb2gmx，處理 KALP-15 教學結構。儲存庫保留了處理後的結構、拓樸與位置限制。紀錄到前處理為止。"],
  "GROMACS": [
    "GROMACS",
    "GROMACS"
  ],
  "CUDA": [
    "CUDA",
    "CUDA"
  ],
  "WSL 2": [
    "WSL 2",
    "WSL 2"
  ],
  "NVIDIA Container Toolkit": [
    "NVIDIA Container Toolkit",
    "NVIDIA Container Toolkit"
  ],
  "WSL 2, CUDA and container setup": [
    "WSL 2、CUDA 与容器配置",
    "WSL 2、CUDA 與容器配置"
  ],
  "Containerised GROMACS topology preparation": [
    "容器内 GROMACS 拓扑准备",
    "容器內 GROMACS 拓撲準備"
  ],
  "Documented environment and preprocessing workflow": [
    "记录环境与预处理工作流",
    "記錄環境與預處理工作流"
  ],
  "This is an environment-setup case study. The linked public notes have no explicit licence.": [
    "这是环境搭建案例。链接的公开笔记没有明确许可。",
    "這是環境搭建案例。連結的公開筆記沒有明確許可。"
  ],
  "Home Lab Infrastructure & Recovery": [
    "家庭实验室基础设施与恢复",
    "家庭實驗室基礎設施與恢復"
  ],
  "Home Lab": [
    "家庭实验室",
    "家庭實驗室"
  ],
  "SELF-HOSTED SERVICES AND RECOVERY": [
    "自托管服务与恢复",
    "自代管服務與恢復"
  ],
  "I use my home lab to run my own services and learn how to bring them back when something breaks.": ["我用家庭实验室托管自己的服务，也用它学习出问题时怎么恢复。", "我用家庭實驗室架設自己的服務，也用它學習出問題時怎麼恢復。"],
  "A home lab with self-hosted services and a six-service case study on dependencies, backup configuration and recovery planning.": ["自托管服务组成的家庭实验室，以及一个涵盖依赖关系、备份配置和恢复规划的六服务案例。", "自架服務組成的家庭實驗室，以及一個涵蓋相依關係、備份設定和復原規劃的六服務案例。"],
  "Shell": [
    "Shell",
    "Shell"
  ],
  "Dependency graphs": [
    "依赖关系图",
    "依賴關係圖"
  ],
  "Six-service interactive topology": [
    "六个服务的交互拓扑",
    "六個服務的互動拓撲"
  ],
  "Dependency tracing and simulated failures": [
    "依赖追踪与故障模拟",
    "依賴追蹤與故障模擬"
  ],
  "Examining a database backup schedule and a restore script": ["查看数据库备份计划和恢复脚本", "查看資料庫備份排程與復原指令碼"],
  "Backup-capacity and retention experiments": [
    "备份容量与保留期实验",
    "備份容量與保留期實驗"
  ],
  "The demo uses fictional service names and exposes no private addresses or credentials. It is a topology and recovery-planning example, not live monitoring.": [
    "演示使用虚构服务名，不暴露私人地址或凭据。它用于拓扑和恢复规划，不是实时监控。",
    "演示使用虛構服務名，不暴露私人地址或憑據。它用於拓撲和恢復規劃，不是實時監控。"
  ],
  "Stochastic Market Impact Simulator": [
    "随机市场冲击模拟器",
    "隨機市場衝擊模擬器"
  ],
  "Market Impact Lab": [
    "市场冲击实验室",
    "市場衝擊實驗室"
  ],
  "STOCHASTIC PRICE SIMULATION": [
    "随机价格模拟",
    "隨機價格模擬"
  ],
  "I made a small Julia experiment to see what happens to one made-up stock when trade sizes and sentiment change.": ["我用 Julia 做了一个小实验，看看交易规模和情绪变化时，一只虚构股票的价格会怎么走。", "我用 Julia 做了一個小實驗，看看交易規模和情緒變化時，一檔虛構股票的價格會怎麼走。"],
  "A Julia toy model exploring how sentiment, trade size and random impact combine into a single-stock price path.": [
    "Julia 简化模型，探索情绪、交易规模和随机冲击如何共同形成单只股票的价格路径。",
    "Julia 簡化模型，探索情緒、交易規模和隨機衝擊如何共同形成單隻股票的價格路徑。"
  ],
  "I was playing around with Julia and wanted to turn a few trading rules into a price chart. My five simulated traders make 50 buy or sell decisions in a day. A trade’s size scales its random impact, and a floor keeps the price at or above one cent. The browser adds repeatable runs so I can compare the original ten saved prices with all 50 transitions in the corrected daily statistics.": ["我在摸索 Julia 时，想试试把几条交易规则画成一张价格图。五个模拟交易者每天共做 50 次买卖决策。交易规模影响随机价格变化，价格最低为 1 美分。浏览器版加入可重复的运行，让我比较最初保存的 10 个价格和纠正后的日统计所用的全部 50 次价格变化。", "我在摸索 Julia 時，想試試把幾條交易規則畫成一張價格圖。五個模擬交易者每天共做 50 次買賣決策。交易規模影響隨機價格變化，價格最低為 1 美分。瀏覽器版加入可重複的執行，讓我比較最初儲存的 10 個價格和修正後的每日統計所用的全部 50 次價格變化。"],
  "I wrote a simulation in which five traders act across ten loops per day, producing 50 buy/sell events. Perturbed sentiment affects direction, quantity scales the random impact and a $0.01 floor limits sell-side price changes. The browser adds seeded replay, price and volume traces, and a comparison between the original partial-day statistics and a corrected full-day window. It illustrates the chosen event rules rather than predicting a real market. Before applying direction and the price floor, the requested impact is quantity × a sampled random value × an impact coefficient. The original daily statistics use ten saved prices, covering nine transitions; the corrected window uses all 50 transitions in the day.": [
    "我编写的模拟中，五名交易者每天进行十轮操作，产生 50 个买卖事件。受扰动的情绪影响方向，数量放大随机价格冲击，卖出时价格受 0.01 美元下限约束。浏览器加入带种子重放、价格与成交量曲线，并比较原始部分时段统计与修正后的全日窗口。它解释所选事件规则，不预测真实市场。在应用买卖方向和价格下限之前，请求的冲击幅度为数量 × 抽样随机值 × 冲击系数。原始日统计使用十个保存的价格，涵盖九次变化；修正窗口覆盖当天全部 50 次变化。",
    "我編寫的模擬中，五名交易者每天進行十輪操作，產生 50 個買賣事件。受擾動的情緒影響方向，數量放大隨機價格衝擊，賣出時價格受 0.01 美元下限約束。瀏覽器加入帶種子重放、價格與成交量曲線，並比較原始部分時段統計與修正後的全日窗口。它解釋所選事件規則，不預測真實市場。在套用買賣方向和價格下限之前，請求的衝擊幅度為數量 × 抽樣隨機值 × 衝擊係數。原始日統計使用十個保存的價格，涵蓋九次變化；修正視窗涵蓋當天全部 50 次變化。"
  ],
  "Random / Statistics": [
    "Random / Statistics",
    "Random / Statistics"
  ],
  "Plots": [
    "Plots",
    "Plots"
  ],
  "50 buy/sell events per simulated day": [
    "每个模拟日 50 个买卖事件",
    "每個模擬日 50 個買賣事件"
  ],
  "Adjustable sentiment and quantity-scaled impact": [
    "可调整情绪与数量相关冲击",
    "可調整情緒與數量相關衝擊"
  ],
  "Seeded price and volume replay": [
    "带种子的价格与成交量重放",
    "帶種子的價格與成交量重放"
  ],
  "Partial-day versus full-day statistics": [
    "部分时段与全日统计比较",
    "部分時段與全日統計比較"
  ],
  "All prices, traders and transactions are synthetic. The simulator is an educational model, not investment advice or a market forecast.": [
    "价格、交易者和交易均为合成。模拟器是教学模型，不是投资建议或市场预测。",
    "價格、交易者和交易均為合成。模擬器是教學模型，不是投資建議或市場預測。"
  ],
  "COVID-19 Decision Support": [
    "COVID-19 决策支持",
    "COVID-19 決策支援"
  ],
  "PERSONNEL PLANNING DURING NATIONAL SERVICE": ["服役期间的人员安排", "服役期間的人員安排"],
  "RESTRICTED EMERGENCY-OPERATIONS WORK": [
    "受限的应急行动工作",
    "受限的應急行動工作"
  ],
  "A COVID-19 decision-support tool I built to help the SCDF Personnel Department assess exposure risk and plan staff isolation.": ["我为新加坡民防部队人事部门开发的 COVID-19 决策支持工具，用于评估暴露风险和规划人员隔离。", "我為新加坡民防部隊人事部門開發的 COVID-19 決策支援工具，用於評估暴露風險和規劃人員隔離。"],
  "When I was serving in the Singapore Civil Defence Force, our Personnel Department needed to judge exposure risk and work out how many staff might have to isolate. I built a tool that turned public COVID-19 data into estimates the team could use to plan for a safer office.": ["我在新加坡民防部队服役时，人事部门需要判断暴露风险，估计有多少人员可能需要隔离。我用公开的 COVID-19 数据做了一个估算工具，帮助团队安排工作，让办公室更安全。", "我在新加坡民防部隊服役時，人事部門需要判斷暴露風險，估計有多少人員可能需要隔離。我用公開的 COVID-19 資料做了一個估算工具，幫助團隊安排工作，讓辦公室更安全。"],
  "During national service, I built this tool end to end using public epidemiological data. The SCDF Personnel Department used it to assess exposure risk and estimate how many staff might need to isolate. The aim was to make the office safer.": ["在国民服役期间，我使用公开的流行病学数据完成了这套工具的整个开发过程。新加坡民防部队人事部门用它评估暴露风险，并估计可能需要隔离的工作人员人数，目的是让办公场所更安全。", "在國民服役期間，我使用公開的流行病學資料完成了這套工具的整個開發過程。新加坡民防部隊人事部門用它評估暴露風險，並估計可能需要隔離的工作人員人數，目的是讓辦公場所更安全。"],
  "Decision support": [
    "决策支持",
    "決策支援"
  ],
  "Statistical modelling": [
    "统计建模",
    "統計建模"
  ],
  "Workflow automation": [
    "流程自动化",
    "流程自動化"
  ],
  "Operations": [
    "运维",
    "運維"
  ],
  "Public-data analysis for emergency operations": [
    "服务应急行动的公开数据分析",
    "服務應急行動的公開資料分析"
  ],
  "Operational and personnel details are not published.": [
    "不公开行动和人员细节。",
    "不公開行動和人員細節。"
  ],
  "Computational Chemistry Coding Labs": [
    "计算化学编程实验",
    "計算化學編程實驗"
  ],
  "Chemistry Labs": [
    "化学编程实验",
    "化學編程實驗"
  ],
  "SCIENTIFIC COMPUTING THROUGH EXPERIMENTS": [
    "通过实验学习科学计算",
    "透過實驗學習科學計算"
  ],
  "I taught coding basics and turned several chemistry exercises into small experiments you can run here.": ["我教过编程基础，也把几项化学练习做成了可以在这里运行的小实验。", "我教過程式設計基礎，也把幾項化學練習做成了可以在這裡執行的小實驗。"],
  "Computational chemistry exercises and extensions that turn sampling, polymer shape, molecular motion and quantum-energy ideas into working experiments.": [
    "将采样、高分子形状、分子运动与量子能量思想变为可运行实验的计算化学习题及扩展。",
    "將取樣、高分子形狀、分子運動與量子能量思想變為可執行實驗的計算化學習題及擴展。"
  ],
  "I taught coding and data analysis with Python, MATLAB and Excel. These labs bring that hands-on approach to computational chemistry. I completed and extended course notebooks, then made browser experiments where you can watch a Metropolis sampler, compare polymer shapes or step through a four-particle trajectory. I also included recorded basis-set and cation–π calculations so you can compare energy differences.": ["我用 Python、MATLAB 和 Excel 教过编程与数据分析。这一系列实验把动手教学的方法用到了计算化学。我做完并扩展了课程笔记，然后做了浏览器实验，你可以观察 Metropolis 采样、比较聚合物形状，或逐步查看四粒子轨迹。我还加入了已有的基组与阳离子–π 计算，方便比较能量差。", "我用 Python、MATLAB 和 Excel 教過程式設計與資料分析。這一系列實驗把動手教學的方法用到了計算化學。我做完並延伸了課程筆記，再做了瀏覽器實驗，你可以觀察 Metropolis 取樣、比較高分子形狀，或逐步查看四粒子軌跡。我也加入了既有的基組與陽離子–π 計算，方便比較能量差。"],
  "I completed and extended scientific-computing notebooks covering Lennard-Jones Metropolis sampling, ideal and self-avoiding polymer walks, velocity-Verlet dynamics, basis-set convergence and cation–π energies. Later Julia and React experiments extend that work. The browser lets visitors replay a seeded sampler, rotate three polymer models, step through a four-particle periodic trajectory and inspect energy drift, then compare recorded quantum-chemistry calculations. The polymer comparison separates the archived ideal-chain sampler, an isotropic control and self-avoiding lattice walks. The dynamics example uses periodic minimum-image distances with velocity-Verlet updates.": [
    "我完成并扩展了科学计算笔记本，内容包括 Lennard-Jones Metropolis 采样、理想和自回避高分子行走、velocity-Verlet 动力学、基组收敛和阳离子–π 能量，之后又用 Julia 和 React 扩展实验。浏览器支持带种子的采样、三种高分子模型旋转、四粒子周期轨迹逐步积分与能量漂移检查，以及记录的量子化学计算比较。聚合物比较区分归档的理想链采样器、各向同性对照和自回避格点行走。动力学示例使用周期性最小镜像距离与 velocity-Verlet 更新。",
    "我完成並擴展了科學計算筆記本，內容包括 Lennard-Jones Metropolis 取樣、理想和自迴避高分子行走、velocity-Verlet 動力學、基組收斂和陽離子–π 能量，之後又用 Julia 和 React 擴展實驗。瀏覽器支持帶種子的取樣、三種高分子模型旋轉、四粒子週期軌跡逐步積分與能量漂移檢查，以及記錄的量子化學計算比較。聚合物比較區分歸檔的理想鏈取樣器、各向同性對照和自迴避格點行走。動力學範例使用週期性最小映像距離與 velocity-Verlet 更新。"
  ],
  "Monte Carlo": [
    "蒙特卡洛",
    "蒙特卡洛"
  ],
  "Molecular simulation concepts": [
    "分子模拟概念",
    "分子模擬概念"
  ],
  "Seeded Lennard-Jones Metropolis sampling": [
    "带种子的 Lennard-Jones Metropolis 采样",
    "帶種子的 Lennard-Jones Metropolis 取樣"
  ],
  "Three rotatable polymer models": [
    "三种可旋转高分子模型",
    "三種可旋轉高分子模型"
  ],
  "Velocity-Verlet trajectory and energy-drift inspection": [
    "Velocity-Verlet 轨迹与能量漂移检查",
    "Velocity-Verlet 軌跡與能量漂移檢查"
  ],
  "Basis-set and cation–π energy comparisons": [
    "基组与阳离子–π 能量比较",
    "基組與陽離子–π 能量比較"
  ],
  "The browser uses newly implemented calculations and selected recorded numerical results. Course exercises and methods retain their attribution; assessed materials remain private.": [
    "浏览器使用新实现的计算与部分记录的数值结果。课程练习和方法保留署名，评估材料保持私密。",
    "瀏覽器使用新實現的計算與部分記錄的數值結果。課程練習和方法保留署名，評估材料保持私密。"
  ],
  "I went in thinking about model choice. I came away thinking about what happens when a broker has very little placement history for an insurer. A pilot only stays useful if somebody keeps improving the data and the workflow after the demo.": ["我一开始在想该选哪个模型，做完后更在意的是，经纪人手里几乎没有某家保险公司的历史承保记录时，该怎么办。试点过了演示阶段还要有用，就得有人持续改进数据和流程。", "我一開始想的是該選哪個模型，做完後更在意的是，經紀人手上幾乎沒有某家保險公司的過往承保資料時該怎麼辦。試行過了展示階段還要有用，就得有人持續改進資料和流程。"],
  "risk and candidate insurers → compare placement history, lead share and wording → flag missing checks → broker review": [
    "风险和候选保险公司 → 比较历史承保、领保占比和保单条款 → 标出缺失的检查项 → 经纪人复核",
    "風險與候選保險公司 → 比較過往承保、主辦承保占比和保單條款 → 標出缺少的檢查項目 → 經紀人複核"
  ],
  "Select Market 06 and load its missing history and wording. Authority must still be confirmed before you can pin it; undo a check to see why the gate returns.": ["选择市场 06，载入缺失的历史和条款。确认授权后才能固定比较；撤销一项检查，看看为何限制再次出现。", "選擇市場 06，載入缺少的歷史與條款。確認授權後才能固定比較；撤銷一項檢查，看看為何限制再次出現。"],
  "I started with my own CV and a pile of job descriptions. I wanted to compare my wording with each role without copying the same information into another tracker. Meeting people opened more doors for me in the end, but it was still worth making the paperwork easier.": ["我从自己的简历和一摞职位描述开始。我想把简历用词和每个职位的要求对一对，又不想把同样的信息重复录入跟踪工具。到最后，和人多聊帮我打开了更多机会，不过把申请材料做得省事一些还是值得的。", "我從自己的履歷和一疊職缺說明開始。我想比對履歷的用詞和每個職缺的要求，又不想把同樣的資料重抄進申請追蹤器。到頭來，和人交流讓我遇到更多機會，不過讓申請文件好處理一點，還是值得做。"],
  "job description → role language → template and relevant experience → reviewed wording → application document": [
    "职位说明 → 岗位用语 → 模板与相关经历 → 审阅措辞 → 申请文档",
    "職位說明 → 職缺用語 → 模板與相關經歷 → 審閱措辭 → 申請文檔"
  ],
  "Edit an example CV sentence, analyse the job description, and review a missing requirement before accepting a factual rewrite.": [
    "编辑示例简历中的一句话，分析职位说明，先审阅尚未覆盖的要求，再接受事实性改写。",
    "編輯示例履歷中的一句話，分析職位說明，先審閱尚未覆蓋的要求，再接受事實性改寫。"
  ],
  "I wanted to open one app and know where I stood. I was switching between accounts, currencies and portfolios, and I kept missing subscriptions that only appeared once a year.": ["我想打开一个应用就知道自己目前的财务状况。那时我总在不同账户、币种和投资组合间切换，每年只扣一次的订阅也经常漏掉。", "我想打開一個 App 就看清自己目前的財務狀況。那時總要在不同帳戶、幣別和投資組合之間切換，一年只扣一次的訂閱也常漏掉。"],
  "I use it every day. Seeing annual renewals and price changes in one place helped me spend less. I’d like to add an AI assistant that explains what moved my net worth and helps me work through questions about tax and investing. You can try how I review renewals today with fictional accounts.": ["我每天都在用它。把按年续费和涨价集中到一个页面后，我也开始少花钱了。我想加一个 AI 助手，帮我弄清净资产为什么变动，也能梳理税务和投资上的问题。现在可以用虚构账户试试我平时怎么查续费。", "我每天都在用。把年繳續訂和漲價放在同一個地方後，我也開始少花錢了。我想加一個 AI 助理，幫我弄懂淨資產為什麼變動，也能釐清稅務和投資上的問題。現在可以用虛構帳戶試試我平常怎麼查續訂。"],
  "statements → normalisation, duplicate and balance checks → recurring, transfer and anomaly analysis → spending and investment views": [
    "账单 → 标准化、重复与余额检查 → 周期、转账与异常分析 → 支出与投资视图",
    "帳單 → 標準化、重複與餘額檢查 → 週期、轉帳與異常分析 → 支出與投資視圖"
  ],
  "Start with the sample net worth timeline. Open Recurring to see which payments repeat and which have changed price. Try importing an example statement twice to see how the demo handles repeated rows.": ["先看示例里的净资产时间线。打开定期付款，看看哪些支出会重复、哪些已经涨价。再试着两次导入同一份示例账单，看看演示怎样处理重复记录。", "先看範例的淨資產時間軸。開啟定期付款，看看哪些支出會重複、哪些變了價。也可以匯入同一份範例帳單兩次，看看示範怎麼處理重複紀錄。"],
  "I was booking meetings for my startup and didn’t want another subscription just to find a time. I needed one link that took my different calendars and the guest’s time zone into account.": ["我创业时经常约会议，只为了找个合适时间，不想再买一项订阅。我需要一个链接，能同时考虑我手头的多本日历和访客所在的时区。", "我創業時常要約會議，光為了找時間，不想再多訂一項服務。我需要一個連結，同時顧到我手邊的各本行事曆和訪客的時區。"],
  "I built YASA and now use it for work and personal meetings. Time-zone conversions and calendar conflicts are handled before I send a slot to someone. I added team allocation, calendar invitations and booking links so the whole meeting can be managed in one place.": ["我做了 YASA，现在工作和私人约会都会用它。我把时区换算和日历冲突检查放在提出时间之前，还加了团队分配、日历邀请和预约链接，让会议可以在一个地方管理。", "我做了 YASA，現在工作和私人約會都會用。我把時區轉換和行事曆衝突檢查放在開出時段之前，也加了團隊分配、行事曆邀請和預約連結，讓一場會議可以在同一個地方管理。"],
  "working hours and busy calendars → host allocation → UTC reservation with ten-minute expiry → database conflict check → calendar, email and ICS": [
    "工作时段与繁忙日历 → 主持人分配 → 十分钟到期的 UTC 预留 → 数据库冲突检查 → 日历、邮件与 ICS",
    "工作時段與忙碌行事曆 → 主持人分配 → 十分鐘到期的 UTC 預留 → 資料庫衝突檢查 → 行事曆、郵件與 ICS"
  ],
  "Change the allocation mode, inspect why a slot is unavailable, then reserve an available time and try a competing booking.": [
    "切换分配方式，检查某个时间为何不可用，再预留可用时段并尝试一次竞争预约。",
    "切換分配方式，檢查某個時間為何不可用，再預留可用時段並嘗試一次競爭預約。"
  ],
  "Daily lessons, vocabulary review and writing practice become hard to sustain when they are scattered across separate materials.": [
    "每日课程、词汇复习和写作练习分散在不同材料中时，很难长期坚持。",
    "每日課程、詞彙複習和寫作練習分散在不同材料中時，很難長期堅持。"
  ],
  "I organised 56 daily agendas and 28 lesson hubs, built adaptive practice and spaced repetition, and added progress tracking across five language-skill areas. Local caching and revision checks preserve learner work when synchronisation conflicts occur.": [
    "我编排了 56 份每日计划和 28 个课程中心，构建自适应练习与间隔复习，并分别跟踪五项语言技能。本地缓存和版本检查在同步冲突时保护学习成果。",
    "我編排了 56 份每日計劃和 28 個課程中心，建置自適應練習與間隔複習，並分別跟蹤五項語言技能。本地快取和版本檢查在同步衝突時保護學習成果。"
  ],
  "daily plan → adaptive practice and four-way recall → mastery and five language-skill evidence lanes → revision-safe synchronisation": [
    "每日计划 → 自适应练习与四档回忆 → 掌握度与五项语言技能证据 → 版本安全同步",
    "每日計畫 → 自適應練習與四級回憶 → 掌握度與五項語言技能證據 → 版本安全同步"
  ],
  "Answer a practice question, inspect the progress update, grade a vocabulary card and explore how the app recovers a conflicting saved revision.": [
    "回答一道练习题，查看进度更新，给词汇卡评分，再探索应用如何恢复冲突的保存版本。",
    "回答一道練習題，查看進度更新，給詞彙卡評分，再探索應用如何恢復衝突的保存版本。"
  ],
  "A course catalogue can offer many options without making it clear which ones suit a learner’s interests and constraints.": [
    "课程目录可能提供许多选择，却未说明哪些课程适合学习者的兴趣与条件。",
    "課程目錄可能提供許多選擇，卻未說明哪些課程適合學習者的興趣與條件。"
  ],
  "I made this as a small prototype. My first pass filtered courses and shuffled the matching ones. I added a second ranking to the browser demo so I could see whether someone’s priorities actually changed what came first.": ["这是我做的一个小原型。第一版筛出符合条件的课程后会随机排序。我在浏览器演示里加了一种排序，想看看学习者在意的东西是否真能改变排在最前面的课程。", "這是我做的一個小原型。第一版篩出符合條件的課程後會隨機排序。我在瀏覽器示範裡加了一種排序，想看看學習者在意的東西是否真能改變排在最前面的課程。"],
  "I built a four-step course-discovery prototype with a React interface and supporting API services. Its initial ranking was random; the browser companion adds an illustrative weighted comparison so visitors can examine how preference choices affect the order.": [
    "我构建了四步课程发现原型，包含 React 界面与配套 API 服务。初始排序是随机的；浏览器配套工具加入说明性加权比较，让访客检查偏好如何影响排序。",
    "我建置了四步課程發現原型，包含 React 介面與配套 API 服務。初始排序是隨機的；瀏覽器配套工具加入說明性加權比較，讓訪客檢查偏好如何影響排序。"
  ],
  "learner preferences → browser filters and random ordering → separate API contract check → illustrative weighted comparison": [
    "学习偏好 → 浏览器筛选与随机排序 → 独立 API 契约检查 → 示意性加权比较",
    "學習偏好 → 瀏覽器篩選與隨機排序 → 獨立 API 契約檢查 → 示意性加權比較"
  ],
  "Save a ranking, change one preference and compare which courses moved. Open Explain to see how the weighted example differs from the original random ordering.": ["保存排序，更改一个偏好，比较课程位置的变化。打开解释，看看加权示例与原始随机排序的区别。", "儲存排序，更改一個偏好，比較課程位置的變化。開啟解釋，看看加權範例與原始隨機排序的差別。"],
  "I wanted to learn reinforcement learning for myself. Reading a definition was rarely enough to tell me what an agent would do after the next reward.": ["我想自己学会强化学习。只看定义往往还不够，我还是不知道获得下一次奖励后，智能体会怎么做。", "我想自己學會強化學習。只看定義往往還不夠，我還是不知道收到下一次獎勵後，代理會怎麼做。"],
  "An agent must learn from the consequences of its actions while balancing uncertain rewards, delayed outcomes and limited feedback.": [
    "智能体必须从行动后果中学习，同时应对不确定奖励、延迟结果和有限反馈。",
    "智能體必須從行動後果中學習，同時應對不確定獎勵、延遲結果和有限回饋。"
  ],
  "bandits and value updates → policy and deep RL → offline and model-based learning → language-model post-training → applied decision problems": [
    "多臂老虎机与价值更新 → 策略和深度强化学习 → 离线与基于模型的学习 → 语言模型后训练 → 实际决策问题",
    "多臂老虎機與價值更新 → 策略和深度強化學習 → 離線與基於模型的學習 → 語言模型後訓練 → 實際決策問題"
  ],
  "Watch a cliff-walking agent learn, pause and compare its route. In the language-model lab, run LoRA updates or DPO preference steps and watch the loss change.": ["观看悬崖行走智能体学习，暂停并比较路线。在语言模型实验中运行 LoRA 更新或 DPO 偏好步骤，观察损失的变化。", "觀看懸崖行走智能體學習，暫停並比較路線。在語言模型實驗中執行 LoRA 更新或 DPO 偏好步驟，觀察損失的變化。"],
  "I wanted to see when it was worth testing something new and when it was better to stick with what worked. I faced the same choice while running my startup. I used the numbers I had and my judgement about what was worth trying next.": ["我想弄清什么时候值得试个新办法，什么时候该继续用已经奏效的做法。做创业公司时我也碰到过同样的选择。我会参考手头的数据，再凭自己的判断决定下一步值得试什么。", "我想弄清楚什麼時候值得試新方法，什麼時候該繼續用已經奏效的方法。做新創時，我也遇過同樣的選擇。我會參考手上的數字，再靠自己的判斷決定下一步值得試什麼。"],
  "Trying an unfamiliar option may reveal a better reward, but spending too long exploring can sacrifice good choices already known.": [
    "尝试陌生选项可能发现更好的奖励，但探索过久也可能错过已经知道的好选择。",
    "嘗試陌生選項可能發現更好的獎勵，但探索過久也可能錯過已經知道的好選擇。"
  ],
  "I made this as a small experiment for the first week of STUDY-RL. It puts epsilon-greedy, UCB1 and Thompson Sampling on the same seeded binary rewards for twelve paired runs. I can slow it down and watch each rule learn.": ["我把它作为 STUDY-RL 第一周的小实验。它让 epsilon-greedy、UCB1 和 Thompson 采样在同一组固定种子的二元奖励下做十二组配对实验。我可以放慢速度看每条规则怎样学习。", "我把它當作 STUDY-RL 第一週的小實驗。它讓 epsilon-greedy、UCB1 和 Thompson 取樣在同一組固定種子的二元獎勵下做十二組配對實驗。我可以放慢速度看每條規則怎麼學習。"],
  "I built a browser companion to the first STUDY-RL module with epsilon-greedy, UCB1 and Thompson Sampling, seeded rewards and twelve paired runs for comparison.": [
    "我为 STUDY-RL 第一模块构建了浏览器配套工具，包含 epsilon-greedy、UCB1、Thompson Sampling、带种子的奖励和十二组配对比较。",
    "我為 STUDY-RL 第一模組建置了瀏覽器配套工具，包含 epsilon-greedy、UCB1、Thompson Sampling、帶種子的獎勵和十二組配對比較。"
  ],
  "available actions → policy choice → reward → updated estimates → regret and repeated-run comparison": [
    "可选动作 → 策略选择 → 奖励 → 估计更新 → 遗憾与重复实验比较",
    "可選動作 → 策略選擇 → 獎勵 → 估計更新 → 遺憾與重複實驗比較"
  ],
  "Choose an action-selection rule and play the rounds. Inspect its estimates, uncertainty and next choice, then compare policies on the same seeded rewards.": ["选择动作规则并播放各轮。检查估计值、不确定性和下一步选择，再用相同随机种子的奖励比较策略。", "選擇動作規則並播放各輪。檢查估計值、不確定性和下一步選擇，再用相同隨機種子的獎勵比較策略。"],
  "orientation-corrected image → grayscale backbone → pose or depth head → checkpoint, error and split checks": [
    "方向校正图像 → 灰度主干网络 → 姿态或深度输出头 → 检查点、误差与数据划分检查",
    "方向校正圖像 → 灰階主幹網路 → 姿態或深度輸出頭 → 檢查點、誤差與資料劃分檢查"
  ],
  "undersampled k-space → zero-filled image → residual U-Net → three soft data-consistency steps → uncertainty and segmentation checks": [
    "欠采样 k 空间 → 零填充图像 → 残差 U-Net → 三步软数据一致性 → 不确定性与分割检查",
    "欠取樣 k 空間 → 零填充圖像 → 殘差 U-Net → 三步軟資料一致性 → 不確定性與分割檢查"
  ],
  "previous mesh or grid flow fields → spectral, graph or convolutional model → future velocity and pressure → single-step and rollout evaluation": [
    "过去的网格或栅格流场 → 频谱、图或卷积模型 → 未来速度与压力 → 单步与滚动预测评估",
    "過去的網格或柵格流場 → 頻譜、圖或卷積模型 → 未來速度與壓力 → 單步與滾動預測評估"
  ],
  "A confident prediction can still be wrong, and a model that works on familiar data may become unreliable as the inputs change.": [
    "高置信度预测仍可能出错；在熟悉数据上表现良好的模型，也可能随输入变化而变得不可靠。",
    "高信心度預測仍可能出錯；在熟悉資料上表現良好的模型，也可能隨輸入變化而變得不可靠。"
  ],
  "I studied bootstrap and Bayesian uncertainty, temperature scaling and split-conformal prediction through computational exercises. The work records a small ECE improvement and 95.75% empirical coverage under exchangeability, alongside cases where calibration or shift worsens other measures.": [
    "我通过计算练习研究 自助重采样 与 贝叶斯 不确定性、温度缩放和分割共形预测。工作记录了小幅 ECE 改善及可交换条件下 95.75% 经验覆盖率，同时保留校准或分布变化使其他指标恶化的情况。",
    "我透過計算練習研究 自助重抽樣 與 貝氏 不確定性、溫度縮放和分割共形預測。工作記錄了小幅 ECE 改善及可交換條件下 95.75% 經驗覆蓋率，同時保留校準或分布變化使其他指標惡化的情況。"
  ],
  "model scores and labels → uncertainty and calibration → prediction sets → coverage and distribution-shift checks": [
    "模型分数与标签 → 不确定性和校准 → 预测集合 → 覆盖率与分布变化检查",
    "模型分數與標籤 → 不確定性和校準 → 預測集合 → 覆蓋率與分布變化檢查"
  ],
  "Save the current coverage, then sweep the input shift. Watch more residuals fall outside the same interval; change the requested coverage to see what recalibration changes.": ["保存当前覆盖率，再逐步改变输入偏移。观察更多残差落在同一区间外；更改目标覆盖率，看看重新校准改变了什么。", "儲存目前涵蓋率，再逐步改變輸入偏移。觀察更多殘差落在同一區間外；更改目標涵蓋率，看看重新校準改變了什麼。"],
  "Using every available sensor can be expensive, while a small or opaque model may miss important patterns in pollution measurements.": [
    "使用所有传感器可能成本过高，而小型或不透明模型可能遗漏重要污染模式。",
    "使用所有感測器可能成本過高，而小型或不透明模型可能遺漏重要汙染模式。"
  ],
  "I analysed 7,674 ambient observations, fitted training-only imputation and scaling, and compared OLS, Ridge, LASSO and two kernel models. A later exercise connects selected signals to assumed hardware prices; the random split does not establish future-time or new-site performance.": [
    "我分析了 7,674 次环境观测，仅在训练集拟合填补与缩放，并比较 OLS、Ridge、LASSO 和两种核模型。后续练习把选定信号连接到假设硬件价格；随机切分不能证明未来时间或新地点的性能。",
    "我分析了 7,674 次環境觀測，僅在訓練集擬合填補與縮放，並比較 OLS、Ridge、LASSO 和兩種核模型。後續練習把選定訊號連接到假設硬體價格；隨機切分不能證明未來時間或新地點的性能。"
  ],
  "sensor and environmental observations → missing-value handling and scaling → five regression models → error and sensor-cost comparison": [
    "传感器与环境观测 → 缺失处理和缩放 → 五种回归模型 → 误差与传感器成本比较",
    "感測器與環境觀測 → 缺失處理和縮放 → 五種迴歸模型 → 誤差與感測器成本比較"
  ],
  "Disconnect a sensor in the browser experiment and compare the missing information and assumed cost. Keep the recorded model results beside it to separate a cheaper setup from a tested prediction.": ["在浏览器实验中断开一个传感器，比较缺失信息与假定成本。对照已有模型结果，区分更便宜的设置与经过测试的预测。", "在瀏覽器實驗中斷開一個感測器，比較缺少的資訊與假定成本。對照已有模型結果，區分較便宜的設定與經過測試的預測。"],
  "A detection threshold controls which network flows trigger attention, balancing missed threats against the cost of investigating benign traffic.": [
    "检测阈值决定哪些网络流量需要关注，在漏掉威胁与调查正常流量的成本之间取舍。",
    "檢測閾值決定哪些網路流量需要關注，在漏掉威脅與調查正常流量的成本之間取捨。"
  ],
  "I compared logistic and kernel classifiers on 10,000 labelled network-flow rows. Later review found repeated rows across the split, preprocessing leakage and test-selected thresholds, so the historical curves are useful for learning the workflow but do not establish held-out detection performance.": [
    "我在 10,000 条标记网络流量记录上比较逻辑回归与核分类器。后续检查发现切分两侧的重复记录、预处理泄漏和测试集选阈值，因此历史曲线可用于学习流程，却不能证明独立测试中的检测性能。",
    "我在 10,000 條標記網路流量記錄上比較邏輯迴歸與核分類器。後續檢查發現切分兩側的重複記錄、預處理洩漏和測試集選閾值，因此歷史曲線可用於學習流程，卻不能證明獨立測試中的檢測性能。"
  ],
  "network-flow features → classifier score → alert threshold → false alarms, missed attacks and expected cost": [
    "网络流量特征 → 分类器分数 → 告警阈值 → 误报、漏报与期望成本",
    "網路流量特徵 → 分類器分數 → 告警閾值 → 誤報、漏報與期望成本"
  ],
  "Change attack prevalence and the cost of missed attacks. See how the same threshold creates a different alert workload, then compare the threshold choices.": ["更改攻击占比与漏检攻击的代价。看看相同阈值如何产生不同告警工作量，再比较各阈值选择。", "更改攻擊占比與漏檢攻擊的代價。看看相同閾值如何產生不同告警工作量，再比較各閾值選擇。"],
  "Correlated or weak predictors can make a regression model unstable and encourage it to fit noise.": [
    "相关或弱预测变量可能让回归模型不稳定，并鼓励模型拟合噪声。",
    "相關或弱預測變量可能讓迴歸模型不穩定，並鼓勵模型擬合雜訊。"
  ],
  "I compared regularised regressions in the air-quality study and built a browser companion with an orthonormal synthetic example, where the shrinkage calculations can be followed exactly.": [
    "我在空气质量研究中比较正则化回归，并建立正交归一合成示例的浏览器配套工具，让收缩计算可以精确追踪。",
    "我在空氣品質研究中比較正則化迴歸，並建立正交歸一合成示例的瀏覽器配套工具，讓收縮計算可以精確追蹤。"
  ],
  "illustrative standardised coefficients → chosen penalty strength → shrinkage or soft threshold → coefficient paths and active features": [
    "说明性标准化系数 → 惩罚强度 → 收缩或软阈值 → 系数路径与有效特征",
    "說明性標準化係數 → 懲罰強度 → 收縮或軟閾值 → 係數路徑與有效特徵"
  ],
  "Change an input measurement, then increase the penalty. Compare how Ridge and LASSO change the prediction and which coefficients disappear.": ["更改输入测量，再增加惩罚强度。比较 Ridge 与 LASSO 如何改变预测，以及哪些系数消失。", "更改輸入量測，再增加懲罰強度。比較 Ridge 與 LASSO 如何改變預測，以及哪些係數消失。"],
  "Automating too many uncertain cases can leave costly errors unreviewed, while sending everything to a person overwhelms the review process.": [
    "自动处理过多不确定案例可能留下高成本误判，而全部交给人工则会压垮审阅流程。",
    "自動處理過多不確定案例可能留下高成本誤判，而全部交給人工則會壓垮審閱流程。"
  ],
  "claim features → calibrated score and uncertainty → deferral rule → automated decisions or human review → coverage and tail risk": [
    "理赔特征 → 校准分数与不确定性 → 转交规则 → 自动决定或人工审阅 → 覆盖率与尾部风险",
    "理賠特徵 → 校準分數與不確定性 → 轉交規則 → 自動決定或人工審閱 → 覆蓋率與尾部風險"
  ],
  "I wanted to separate two questions that are easy to confuse. Did an action change an outcome? And how might a different rule have behaved on the same decisions?": ["我想分清两个容易混淆的问题：一次行动有没有改变结果？如果用另一条规则做这些决定，结果又可能怎样？", "我想分清兩個容易混淆的問題：一次行動有沒有改變結果？如果用另一條規則做這些決定，結果又可能怎樣？"],
  "Observed outcomes mix the effects of decisions with the circumstances that caused those decisions to be made.": [
    "观测结果混合了决策本身的效果，以及促使该决策被作出的背景因素。",
    "觀測結果混合了決策本身的效果，以及促使該決策被作出的背景因素。"
  ],
  "I made an adjustment example with invented observations and a second chapter that adapts the off-policy estimators from STUDY-RL. Try IPS, SNIPS, Direct, doubly robust and SWITCH-DR and watch how overlap affects the estimates.": ["我用虚构观测做了一个因果调整例子，又在第二章改编了 STUDY-RL 的离策略估计方法。可以试试 IPS、SNIPS、Direct、双重稳健法与 SWITCH-DR，看看重叠程度怎样影响各自的估计。", "我用虛構觀測做了一個因果調整範例，又在第二章改編了 STUDY-RL 的離策略估計方法。可以試試 IPS、SNIPS、Direct、雙重穩健法與 SWITCH-DR，看看重疊程度怎麼影響各自的估計。"],
  "I built a synthetic causal example and adapted the STUDY-RL off-policy estimators into an interactive lab. It compares IPS, SNIPS, Direct, doubly robust and SWITCH-DR estimates while making overlap and sample-weight concentration visible.": [
    "我构建合成因果示例，并把 STUDY-RL 离策略估计方法改造成交互实验室。它比较 IPS、SNIPS、Direct、双重稳健和 SWITCH-DR，同时显示重叠与样本权重集中程度。",
    "我建置合成因果示例，並把 STUDY-RL 離策略估計方法改造成互動實驗室。它比較 IPS、SNIPS、Direct、雙重穩健和 SWITCH-DR，同時顯示重疊與樣本權重集中程度。"
  ],
  "observations or logged context, action, reward and propensity → adjustment or ridge reward model → effect and value estimates → overlap and effective sample size": [
    "观测或记录的情境、动作、奖励与倾向概率 → 调整或岭回归奖励模型 → 效应与价值估计 → 重叠与有效样本量",
    "觀測或記錄的情境、動作、獎勵與傾向機率 → 調整或嶺迴歸獎勵模型 → 效應與價值估計 → 重疊與有效樣本量"
  ],
  "Compare pooled and grouped outcomes to see a confounder reverse the conclusion. Then change reward-model bias and inspect one policy-value calculation from its logged rows.": ["比较合并与分组结果，看看混杂因素如何反转结论。再更改奖励模型偏差，从日志行检查一次策略价值计算。", "比較合併與分組結果，看看混雜因素如何反轉結論。再更改獎勵模型偏差，從紀錄列檢查一次策略價值計算。"],
  "New ventures need resources and freedom to explore, but they also need a workable relationship with the existing organisation.": [
    "新业务需要资源和探索自由，也必须与现有组织形成可行的关系。",
    "新業務需要資源和探索自由，也必須與現有組織形成可行的關係。"
  ],
  "ownership and resource authority → organisational model → portfolio allocation, concentration and effective model count → transition questions": [
    "所有权与资源权限 → 组织模型 → 组合分配、集中度与有效模型数量 → 转型问题",
    "所有權與資源權限 → 組織模型 → 組合分配、集中度與有效模型數量 → 轉型問題"
  ],
  "A promising pitch still needs credible demand, a realistic route to customers and enough funding to reach the next useful milestone.": [
    "有吸引力的路演仍需要可信需求、现实的获客路线，以及足够资金来达到下一个有用里程碑。",
    "有吸引力的路演仍需要可信需求、現實的獲客路線，以及足夠資金來達到下一個有用里程碑。"
  ],
  "Save a funding plan, increase monthly spending and play the cash timeline. Compare the saved plan with the new balance when the next milestone arrives.": ["保存融资计划，增加每月支出并播放现金时间线。到达下一里程碑时，比较已保存计划与新的余额。", "儲存融資計畫，增加每月支出並播放現金時間線。到達下一里程碑時，比較已儲存計畫與新的餘額。"],
  "Predicting pressure and phase behaviour requires a model that connects temperature, density and composition with molecular size and attraction.": [
    "预测压力与相行为，需要把温度、密度和组成与分子大小和吸引力联系起来的模型。",
    "預測壓力與相行為，需要把溫度、密度和組成與分子大小和吸引力聯繫起來的模型。"
  ],
  "molecular parameters and state → effective diameters and Lorentz–Berthelot mixing → hard-chain and dispersion Helmholtz terms → compressibility and pressure": [
    "分子参数与状态 → 有效直径和 Lorentz–Berthelot 混合 → 硬链与色散亥姆霍兹能项 → 压缩因子与压力",
    "分子參數與狀態 → 有效直徑和 Lorentz–Berthelot 混合 → 硬鏈與色散亥姆霍茲能項 → 壓縮因子與壓力"
  ],
  "Change density and mixture interaction strength, inspect the pressure curve, then follow the equations to see which energy contribution changes.": [
    "改变密度和混合物相互作用，检查压力曲线，再沿方程观察哪一项能量贡献发生变化。",
    "改變密度和混合物相互作用，檢查壓力曲線，再沿方程觀察哪一項能量貢獻發生變化。"
  ],
  "Solubility depends on both the solid’s fusion thermodynamics and interactions in the liquid, and model outputs must be converted into laboratory reporting units.": [
    "溶解度既取决于固体熔融热力学，也取决于液体中的相互作用；模型输出还必须换算为实验报告单位。",
    "溶解度既取決於固體熔融熱力學，也取決於液體中的相互作用；模型輸出還必須換算為實驗報告單位。"
  ],
  "I built Julia solid–liquid equilibrium workflows using fusion-property and liquid-phase models in Clapeyron. The public companion uses invented compounds to demonstrate a log-space solver, mole-to-mass conversion and separate calibration and holdout rows.": [
    "我在 Clapeyron 中使用熔融性质和液相模型建立 Julia 固液平衡工作流。公开配套工具用虚构化合物展示对数空间求解、摩尔到质量转换，以及分开的校准和留出数据。",
    "我在 Clapeyron 中使用熔融性質和液相模型建立 Julia 固液平衡工作流。公開配套工具用虛構化合物展示對數空間求解、摩爾到質量轉換，以及分開的校準和留出資料。"
  ],
  "fusion properties, liquid interactions and temperature → equilibrium concentration → reporting-unit conversion → calibration and holdout comparison": [
    "熔融性质、液相相互作用与温度 → 平衡浓度 → 报告单位换算 → 校准与留出比较",
    "熔融性質、液相相互作用與溫度 → 平衡濃度 → 報告單位換算 → 校準與留出比較"
  ],
  "Change temperature, inspect the solver residual, switch between mole fraction and mg per gram of solvent, then fit the fictional calibration rows and compare the holdout.": [
    "改变温度，检查求解残差，在摩尔分数和每克溶剂毫克数之间切换，再拟合虚构校准数据并比较留出结果。",
    "改變溫度，檢查求解殘差，在摩爾分數和每克溶劑毫克數之間切換，再擬合虛構校準資料並比較留出結果。"
  ],
  "Macrocyclic molecules can adopt many conformations whose spectral lines overlap, making a single peak insufficient to identify a structure.": [
    "大环分子可以形成许多谱线重叠的构象，单个谱峰不足以确定结构。",
    "大環分子可以形成許多譜線重疊的構象，單個譜峰不足以確定結構。"
  ],
  "conformer search → predicted spectroscopic parameters → CP-FTMW measurements → multiple line matches → candidate structure": [
    "构象搜索 → 预测光谱参数 → CP-FTMW 测量 → 多谱线匹配 → 候选结构",
    "構象搜尋 → 預測光譜參數 → CP-FTMW 測量 → 多譜線匹配 → 候選結構"
  ],
  "Compare a candidate with a decoy, offset the synthetic spectrum and inspect several matched lines. Then rotate the conformer view and test how matching order changes coverage.": [
    "比较候选结构与干扰项，平移合成光谱并检查多条匹配线，再旋转构象视图，测试匹配顺序如何改变覆盖率。",
    "比較候選結構與干擾項，平移合成光譜並檢查多條匹配線，再旋轉構象視圖，測試匹配順序如何改變覆蓋率。"
  ],
  "Inspecting narrow frequency windows and producing consistent plots can take repeated manual work in a general-purpose plotting tool.": [
    "在通用绘图工具中检查狭窄频率窗口并生成一致图表，往往需要重复手动操作。",
    "在通用繪圖工具中檢查狹窄頻率窗口並生成一致圖表，往往需要重複手動操作。"
  ],
  "I built a MATLAB App Designer utility with titles, axis labels, colours, exact frequency panning and high-resolution export. The browser reproduces the plotting controls using a generated trace.": [
    "我构建 MATLAB App Designer 工具，支持标题、坐标标签、颜色、精确频率平移与高分辨率导出。浏览器使用生成谱线重现这些绘图控制。",
    "我建置 MATLAB App Designer 工具，支持標題、座標標籤、顏色、精確頻率平移與高解析度匯出。瀏覽器使用生成譜線重現這些繪圖控制。"
  ],
  "frequency and intensity columns → labels and plot settings → selected frequency window → exported figure": [
    "频率与强度列 → 标签和绘图设置 → 选定频率窗口 → 导出图表",
    "頻率與強度欄 → 標籤和繪圖設定 → 選定頻率視窗 → 匯出圖表"
  ],
  "Centre the trace on a frequency, pan by 0.1 and 100 MHz, change the visible range and inspect the export dimensions.": [
    "把谱线居中到某个频率，以 0.1 和 100 MHz 平移，改变显示范围并检查导出尺寸。",
    "把譜線居中到某個頻率，以 0.1 和 100 MHz 平移，改變顯示範圍並檢查匯出尺寸。"
  ],
  "Operating systems, processor architectures and accelerator drivers require different installation routes, and a completed install may still lack usable GPU support.": [
    "操作系统、处理器架构和加速器驱动要求不同安装路线，而安装完成后仍可能无法使用 GPU。",
    "操作系統、處理器架構和加速器驅動要求不同安裝路線，而安裝完成後仍可能無法使用 GPU。"
  ],
  "I built a Bash installer for a Python 3.13 Conda environment, scientific packages, PyTorch, TensorFlow and the Hugging Face CLI. The browser planner explains those branches and lets visitors simulate failures without installing anything.": [
    "我编写 Bash 安装器，配置 Python 3.13 Conda、科学软件包、PyTorch、TensorFlow 和 Hugging Face CLI。浏览器规划器解释这些分支，让访客模拟失败而不安装任何东西。",
    "我編寫 Bash 安裝器，配置 Python 3.13 Conda、科學套件、PyTorch、TensorFlow 和 Hugging Face CLI。瀏覽器規劃器解釋這些分支，讓訪客模擬失敗而不安裝任何東西。"
  ],
  "host and accelerator → platform and CUDA/MPS route → 19 core, four framework and one CLI target → fallbacks → import and device checks": [
    "主机与加速器 → 平台和 CUDA/MPS 路径 → 19 个核心、四个框架与一个 CLI 目标 → 回退 → 导入与设备检查",
    "主機與加速器 → 平台和 CUDA/MPS 路徑 → 19 個核心、四個框架與一個 CLI 目標 → 備援 → 匯入與裝置檢查"
  ],
  "Choose an Apple Silicon or CUDA example, simulate a framework failure and compare the resulting package and verification route.": [
    "选择 Apple Silicon 或 CUDA 示例，模拟框架失败，再比较产生的软件包与验证路线。",
    "選擇 Apple Silicon 或 CUDA 示例，模擬框架失敗，再比較產生的套件與驗證路線。"
  ],
  "An IP address change once cut off access to my home lab. Getting back to my own services made me think about which parts of the setup I depended on without noticing.": ["有一次 IP 地址变更，我连不上家庭实验室了。恢复服务的过程让我发现，平时有些依赖其实一直没留意。", "有一次 IP 位址變更，我連不上家庭實驗室了。恢復服務的過程讓我發現，平常有些依賴其實一直沒留意。"],
  "Applications depend on networks, databases and scheduled jobs; a failure can affect several services and make recovery difficult.": [
    "应用依赖网络、数据库和定时任务；一次故障可能影响多项服务，并让恢复变得困难。",
    "應用依賴網路、資料庫和定時任務；一次故障可能影響多項服務，並讓恢復變得困難。"
  ],
  "Compose services, networks and mounts → declared dependency paths → simulated failure → backup capacity → recovery and health-check gaps": [
    "Compose 服务、网络与挂载 → 声明的依赖路径 → 模拟故障 → 备份容量 → 恢复与健康检查缺口",
    "Compose 服務、網路與掛載 → 宣告的依賴路徑 → 模擬故障 → 備份容量 → 恢復與健康檢查缺口"
  ],
  "Trace the scheduler-to-database connection, fail the database and inspect the affected paths, then change backup size and retention to estimate storage.": [
    "追踪调度器与数据库的连接，使数据库发生故障并检查受影响路径，再调整备份大小和保留期以估算存储。",
    "追蹤調度器與資料庫的連接，使資料庫發生故障並檢查受影響路徑，再調整備份大小和保留期以估算儲存。"
  ],
  "I wanted something small to play with in Julia. A made-up stock gave me a way to put a few rules into code and see what they did.": ["我想用 Julia 做点小东西玩玩。一只虚构股票正好让我把几条规则写进代码，看看它们会带来什么变化。", "我想用 Julia 做點小東西玩玩。一檔虛構股票正好讓我把幾條規則寫進程式，看看它們會帶來什麼變化。"],
  "Buy/sell direction, trade size and random impact can combine to produce price paths that are difficult to understand from a formula alone.": [
    "买卖方向、交易规模和随机冲击结合后产生的价格路径，仅看公式往往难以理解。",
    "買賣方向、交易規模和隨機衝擊結合後產生的價格路徑，僅看公式往往難以理解。"
  ],
  "I wrote the original one-stock simulation in Julia and added a browser replay afterwards. One detail turned out to matter more than I expected: the original daily totals sample ten prices, while the revised window follows all 50 changes.": ["我先用 Julia 写了单股模拟，后来加上浏览器回放。有个细节比我想的更重要：原先的每日统计只取 10 个价格，而修正后的窗口跟踪全部 50 次价格变化。", "我先用 Julia 寫了單股模擬，後來加上瀏覽器重播。有個細節比我想的更重要：原先的每日統計只取 10 個價格，而修正後的視窗追蹤全部 50 次價格變化。"],
  "I wrote a Julia single-stock simulation with sentiment-biased events and random, quantity-scaled price impact. The browser adds seeded replay and compares the original partial-day statistics with a corrected full-day window; it is a toy model rather than a market forecast.": [
    "我编写 Julia 单股模拟，包含受情绪影响的事件和随数量变化的随机价格冲击。浏览器加入种子重放，比较原始部分日统计与修正后的全日窗口；它是简化模型，不是市场预测。",
    "我編寫 Julia 單股模擬，包含受情緒影響的事件和隨數量變化的隨機價格衝擊。瀏覽器加入種子重放，比較原始部分日統計與修正後的全日窗口；它是簡化模型，不是市場預測。"
  ],
  "sentiment and five traders × ten loops → quantity-scaled random price impact → 50-event ledger → original and full-day statistics": [
    "情绪与五名交易者 × 十轮 → 按数量缩放的随机价格冲击 → 50 个事件的账本 → 原始与全日统计",
    "情緒與五名交易者 × 十輪 → 按數量縮放的隨機價格衝擊 → 50 個事件的帳本 → 原始與全日統計"
  ],
  "Run a seeded day, change sentiment or the price-floor scenario, then compare the event trace and the two daily-statistic windows.": [
    "运行一个带种子的模拟日，改变情绪或价格下限情境，再比较事件曲线与两种日统计窗口。",
    "執行一個帶種子的模擬日，改變情緒或價格下限情境，再比較事件曲線與兩種日統計窗口。"
  ],
  "When I taught coding basics, I found it easier to explain a rule with something you could change and run. I wanted the same thing when I was learning how molecules move and how simulations sample them.": ["我教编程入门时发现，能让人亲手改一改、运行一下，规则就更好讲。我自己学习分子如何运动、模拟如何采样时，也想这样学。", "我教程式設計入門時發現，能讓人親手改一改、執行一下，規則就更好講。我自己學習分子如何運動、模擬如何取樣時，也想這樣學。"],
  "Ideas such as thermal sampling, polymer shape and molecular motion become clearer when their update rules and numerical consequences can be explored.": [
    "能够探索更新规则和数值后果时，热采样、高分子形状和分子运动等概念会更清楚。",
    "能夠探索更新規則和數值後果時，熱取樣、高分子形狀和分子運動等概念會更清楚。"
  ],
  "I taught the basics with Python, MATLAB and Excel, including how to read and work with data. Here I took exercises I had completed and extended in chemistry and made them into browser labs.": ["我用 Python、MATLAB 和 Excel 教过基础，包括怎么看数据、怎么处理数据。这里我把自己在化学课上做过并扩展的练习做成了浏览器实验。", "我用 Python、MATLAB 和 Excel 教過基礎，包括怎麼讀資料、怎麼處理資料。這裡我把自己在化學課上做過並延伸的練習做成了瀏覽器實驗。"],
  "I completed and extended scientific-computing course exercises, then added Julia and React experiments. The browser combines seeded Lennard-Jones sampling, three polymer models, a four-particle velocity-Verlet trajectory and recorded basis-set and cation–π calculations.": [
    "我完成并扩展科学计算课程练习，之后加入 Julia 和 React 实验。浏览器组合带种子的 Lennard-Jones 采样、三种高分子模型、四粒子 velocity-Verlet 轨迹，以及记录的基组和阳离子–π 计算。",
    "我完成並擴展科學計算課程練習，之後加入 Julia 和 React 實驗。瀏覽器組合帶種子的 Lennard-Jones 取樣、三種高分子模型、四粒子 velocity-Verlet 軌跡，以及記錄的基組和陽離子–π 計算。"
  ],
  "molecular model and parameters → sampling, integration or energy calculation → configurations and readouts → physical interpretation": [
    "分子模型与参数 → 采样、积分或能量计算 → 构型与数值 → 物理解释",
    "分子模型與參數 → 取樣、積分或能量計算 → 構型與數值 → 物理解釋"
  ],
  "Run the Metropolis sampler, compare polymer shapes, step through velocity Verlet and inspect energy drift, then calculate a basis-set or cation–π energy difference.": [
    "运行 Metropolis 采样器，比较高分子形状，逐步执行 velocity Verlet 并检查能量漂移，再计算基组或阳离子–π 能量差。",
    "執行 Metropolis 取樣器，比較高分子形狀，逐步執行 velocity Verlet 並檢查能量漂移，再計算基組或陽離子–π 能量差。"
  ],
  "My first idea was a tool for jobseekers. I pivoted to recruiters after talking to design partners and wanted to make shortlist decisions easier to review.": ["我最早的想法是做求职工具。和设计合作方聊过后，我转向招聘团队，想让候选人入围的理由更容易复查。", "我最早的想法是做求職工具。和設計合作夥伴聊過後，我轉向招募團隊，想讓候選人入選的理由更容易回頭檢視。"],
  "I founded COVERD and built a workflow for application review and optional voice follow-ups within a recruiter’s applicant tracking system. I ran a pilot with a small group, then shut the startup down. I hadn’t found enough users, and I realised it wasn’t the right market for me to build in.": ["我创办了 COVERD，在招聘团队的候选人管理系统里做了审阅申请和可选的语音追问。我和少量用户做了试点，后来关闭了公司。我没能找到足够的用户，也意识到这个市场不适合我继续做下去。", "我創辦 COVERD，在招募團隊的應徵者追蹤系統裡做了申請審閱和可選的語音追問。我和少數使用者做過試行，後來結束了這次創業。我沒能找到足夠的使用者，也發現這個市場不適合我繼續做下去。"],
  "application → specialist review → optional voice follow-up → shortlist with reasons → recruiter decision": ["申请材料 → 分项审查 → 可选的语音追问 → 附理由的入围名单 → 招聘人员决定", "應徵資料 → 分項審查 → 選用的語音追問 → 附理由的入圍名單 → 招募人員決定"],
  "In the worked example, edit the application and see which statements appear under each of the six review questions. Add a follow-up answer and download the review notes.": [
    "在示例中编辑申请材料，查看六个审阅问题分别对应哪些原话。补充一个追问的回答，再下载审阅记录。",
    "在範例中編輯申請資料，查看六個審閱問題各自對應哪些原話。補上一個追問的回答，再下載審閱紀錄。"
  ],
  "I needed to run a molecular dynamics project from my Windows workstation. Before I could run a simulation, I had to make Linux containers and the GPU work together.": ["我的大学项目需要在 Windows 工作站上做分子动力学模拟。真正开始模拟前，我得先让 Linux 容器能用上 GPU。", "我的大學專案需要在 Windows 工作站上做分子動力學模擬。真正開始模擬前，我得先讓 Linux 容器能用上 GPU。"],
  "Running GPU-assisted molecular simulation on a Windows workstation requires the Linux, driver and container layers to work together.": [
    "在 Windows 工作站上运行 GPU 辅助分子模拟，需要 Linux、驱动与容器层共同工作。",
    "在 Windows 工作站上執行 GPU 輔助分子模擬，需要 Linux、驅動與容器層共同工作。"
  ],
  "I got an NVIDIA sample running on the GPU, then prepared a tutorial topology in a GROMACS container. I went on to run molecular dynamics for the university project. The public notes capture the setup and the preparation steps I used.": ["我先让 NVIDIA 示例在 GPU 上运行，再在 GROMACS 容器里准备教程里的拓扑。之后我为大学项目运行了分子动力学模拟。公开笔记写下了我用的配置和准备步骤。", "我先讓 NVIDIA 範例在 GPU 上執行，再在 GROMACS 容器裡準備教學的拓樸。之後我為大學專案執行了分子動力學模擬。公開筆記寫下了我用的設定和準備步驟。"],
  "I checked that an NVIDIA sample could use the GPU from a container, then used GROMACS to prepare the KALP-15 tutorial topology in a separate container.": ["我用 NVIDIA 示例验证了容器可以使用 GPU，随后在另一个容器中用 GROMACS 准备 KALP-15 教学拓扑。", "我用 NVIDIA 範例確認了容器可以使用 GPU，接著在另一個容器中用 GROMACS 準備 KALP-15 教學拓樸。"],
  "WSL 2 and GPU configuration → container execution → GROMACS topology preparation": [
    "WSL 2 与 GPU 配置 → 容器运行 → GROMACS 拓扑准备",
    "WSL 2 與 GPU 配置 → 容器執行 → GROMACS 拓撲準備"
  ],
  "Read how the environment layers fit together and what the completed topology-preparation step produces.": [
    "阅读环境各层如何协作，以及已完成的拓扑准备步骤产生什么。",
    "閱讀環境各層如何協作，以及已完成的拓撲準備步驟產生什麼。"
  ],
  "During national service, I saw our Personnel Department trying to plan for possible staff isolation while the public COVID-19 figures kept changing.": ["服役期间，公开的 COVID-19 数据一直在变，人事部门需要根据最新情况安排可能的人员隔离。", "服役期間，公開的 COVID-19 資料一直在變，人事部門需要根據最新情況安排可能的人員隔離。"],
  "Rapidly changing public epidemiological information needed to support operational decisions.": [
    "快速变化的公开流行病学信息需要用于支持行动决策。",
    "快速變化的公開流行病學資訊需要用於支持行動決策。"
  ],
  "I built and maintained the tool from end to end during national service. The SCDF Personnel Department used it to gauge COVID-19 exposure risk and estimate how many staff might need to isolate.": ["在国民服役期间，我负责这套工具的整个开发和维护过程。新加坡民防部队人事部门用它判断 COVID-19 暴露风险，并估计可能需要隔离的工作人员人数。", "在國民服役期間，我負責這套工具的整個開發與維護過程。新加坡民防部隊人事部門用它評估 COVID-19 暴露風險，並估計可能需要隔離的工作人員人數。"],
  "public epidemiological data → risk assessment → staffing estimate for isolation planning": ["公开的流行病学数据 → 风险评估 → 隔离规划的人数估算", "公開的流行病學資料 → 風險評估 → 隔離規劃的人數估算"],
  "Read about the public data and my contribution.": ["了解采用的公开数据以及我负责的工作。", "瞭解採用的公開資料以及我負責的工作。"],
  "Marsh · Applied AI research": [
    "Marsh · 应用 AI 研究",
    "Marsh · 應用 AI 研究"
  ],
  "May 2026 — Present": [
    "2026 年 5 月—至今",
    "2026 年 5 月—至今"
  ],
  "I carry out applied-AI research in a regulated insurance setting, with documented evaluation and broker review. The linked project uses fictional scenarios; client data and findings remain private.": [
    "我在受监管的保险环境中开展应用 AI 研究，记录评估过程并保留经纪人审核。关联项目使用虚构情境；客户数据和研究发现不公开。",
    "我在受監管的保險環境中開展應用 AI 研究，記錄評估過程並保留經紀人審核。關聯專案使用虛構情境；客戶資料和研究發現不公開。"
  ],
  "COVERD · Founder & Product Lead": [
    "COVERD · 创始人兼产品负责人",
    "COVERD · 創始人兼產品負責人"
  ],
  "Mar–Oct 2026": ["2026 年 3–10 月", "2026 年 3–10 月"],
  "I worked with four design partners and tested three voice interview designs across 20 interviews by April 2026. I piloted the recruiter workflow with a small group before closing COVERD in October.": ["截至 2026 年 4 月，我与四个合作团队一起探索需求，并在 20 次面试中测试了三种语音面试方案。我与一小组招聘人员进行了试点，随后在 10 月结束了 COVERD。", "截至 2026 年 4 月，我與四個合作團隊一起探索需求，並在 20 次面試中測試了三種語音面試方案。我與一小群招募人員試行，隨後在 10 月結束了 COVERD。"],
  "Imperial · MSc AI Applications & Innovation": [
    "帝国理工 · AI 应用与创新硕士",
    "帝國理工 · AI 應用與創新碩士"
  ],
  "Sep 2025 — Sep 2026": [
    "2025 年 9 月—2026 年 9 月",
    "2025 年 9 月—2026 年 9 月"
  ],
  "My MSc studies cover deep learning, AI safety, medical imaging, climate applications and innovation management, connected to the corresponding research and coursework projects.": [
    "我的硕士学习涵盖深度学习、AI 安全、医学影像、气候应用和创新管理，并与相应研究及课程项目关联。",
    "我的碩士學習涵蓋深度學習、AI 安全、醫學影像、氣候應用和創新管理，並與相應研究及課程專案關聯。"
  ],
  "Pfizer · Product ownership": [
    "Pfizer · 产品负责人",
    "Pfizer · 產品負責人"
  ],
  "Oct 2024 — Apr 2026": [
    "2024 年 10 月—2026 年 4 月",
    "2024 年 10 月—2026 年 4 月"
  ],
  "I continued GROWMAT product ownership after my placement, leading its roadmap, stakeholder adoption and development of workload and capacity planning for analytical R&D.": [
    "实习结束后，我继续负责 GROWMAT 产品，推进路线图、利益相关方采用，以及分析研发的工作量与产能规划功能。",
    "實習結束後，我繼續負責 GROWMAT 產品，推進路線圖、利害關係人採用，以及分析研發的工作量與產能規劃功能。"
  ],
  "Pfizer · Analytical R&D placement": [
    "Pfizer · 分析研发实习",
    "Pfizer · 分析研發實習"
  ],
  "Sep 2023 — Aug 2024": [
    "2023 年 9 月—2024 年 8 月",
    "2023 年 9 月—2024 年 8 月"
  ],
  "I built and delivered GROWMAT through product discovery, full-stack delivery, reliability and change management in a regulated R&D environment.": [
    "我在受监管的研发环境中构建并交付 GROWMAT，负责产品需求探索、全栈交付、可靠性和变更管理。",
    "我在受監管的研發環境中建置並交付 GROWMAT，負責產品需求探索、全端交付、可靠性和變更管理。"
  ],
  "King’s · Summer research project": [
    "伦敦国王学院 · 暑期研究项目",
    "倫敦國王學院 · 暑期研究專案"
  ],
  "Jun — Jul 2023": [
    "2023 年 6—7 月",
    "2023 年 6—7 月"
  ],
  "My 2023 research role provides related scientific context for the GROMACS setup work I completed in 2025. That separate project covers environment configuration and topology preparation; it was not part of my 2023 role.": [
    "我在 2023 年的研究经历为 2025 年完成的 GROMACS 配置工作提供相关科学背景。后者是独立项目，涵盖环境配置和拓扑准备，不属于我在 2023 年的研究工作。",
    "我在 2023 年的研究經歷為 2025 年完成的 GROMACS 配置工作提供相關科學背景。後者是獨立專案，涵蓋環境配置和拓撲準備，不屬於我在 2023 年的研究工作。"
  ],
  "King’s · Coding Series Tutor": [
    "伦敦国王学院 · 编程系列导师",
    "倫敦國王學院 · 編程系列導師"
  ],
  "Jan 2023 — Apr 2025": [
    "2023 年 1 月—2025 年 4 月",
    "2023 年 1 月—2025 年 4 月"
  ],
  "I designed and delivered 20+ programming and data-analysis sessions for 80+ chemistry students. My linked computational-chemistry study archive supplies related subject context; its credited coursework is distinct from my teaching curriculum.": [
    "我为 80 多名化学学生设计并讲授了 20 多场编程与数据分析课程。关联的计算化学学习档案提供相关学科背景；其中注明来源的课程作业与我的教学课程不同。",
    "我為 80 多名化學學生設計並講授了 20 多場程式設計與資料分析課程。關聯的計算化學學習檔案提供相關學科背景；其中註明來源的課程作業與我的教學課程不同。"
  ],
  "King’s · Undergraduate Research Fellow": [
    "伦敦国王学院 · 本科研究员",
    "倫敦國王學院 · 本科研究員"
  ],
  "Jun — Jul 2022": [
    "2022 年 6—7 月",
    "2022 年 6—7 月"
  ],
  "I built MATLAB, Python and Excel tools for rotational spectroscopy. I contributed data to the related molecular-recognition study and am listed as a co-author in the 2025 ISMS programme.": ["我用 MATLAB、Python 和 Excel 开发转动光谱工具，并为相关的分子识别研究提供了数据。2025 年 ISMS 会议议程将我列为共同作者。", "我用 MATLAB、Python 和 Excel 開發轉動光譜工具，並為相關的分子辨識研究提供了資料。2025 年 ISMS 會議議程將我列為共同作者。"],
  "King’s · BSc Chemistry with Biomedicine": [
    "伦敦国王学院 · 化学与生物医学学士",
    "倫敦國王學院 · 化學與生物醫學學士"
  ],
  "Sep 2021 — May 2025": [
    "2021 年 9 月—2025 年 5 月",
    "2021 年 9 月—2025 年 5 月"
  ],
  "I graduated with First-Class Honours after a professional placement and study in computational chemistry, molecular biology, chemical biology and organic chemistry. I also completed the Associate of King’s College London programme.": [
    "我完成专业实习，并学习计算化学、分子生物学、化学生物学和有机化学，以一等荣誉毕业。我也完成了伦敦国王学院院士课程（AKC）。",
    "我完成專業實習，並學習計算化學、分子生物學、化學生物學和有機化學，以一等榮譽畢業。我也完成了倫敦國王學院院士課程（AKC）。"
  ],
  "Singapore Civil Defence Force · National service": [
    "新加坡民防部队 · 国民服役",
    "新加坡民防部隊 · 國民服役"
  ],
  "Jul 2019 — Jul 2021": [
    "2019 年 7 月—2021 年 7 月",
    "2019 年 7 月—2021 年 7 月"
  ],
  "I developed the COVID-19 tool end to end. The SCDF Personnel Department used it to assess exposure risk and estimate how many staff might need to isolate.": ["我负责 COVID-19 工具的整个开发过程。新加坡民防部队人事部门用它评估暴露风险，并估计可能需要隔离的工作人员人数。", "我負責 COVID-19 工具的整個開發過程。新加坡民防部隊人事部門用它評估暴露風險，並估計可能需要隔離的工作人員人數。"],
  "Independent · Technical projects": [
    "独立实践 · 技术项目",
    "獨立實踐 · 技術專案"
  ],
  "Ongoing": [
    "持续进行",
    "持續進行"
  ],
  "Career and education connections": [
    "职业与教育关联",
    "職業與教育關聯"
  ],
  "Open source": [
    "开源",
    "開源"
  ],
  "OPEN": [
    "开源",
    "開源"
  ],
  "Code or learning materials have an explicit public licence.": [
    "代码或学习材料具有明确的公开许可。",
    "程式碼或學習材料具有明確的公開許可。"
  ],
  "Public demo": [
    "公开演示",
    "公開演示"
  ],
  "DEMO": [
    "演示",
    "演示"
  ],
  "A safe interactive version runs in this portfolio.": [
    "此作品集中提供可安全使用的交互版本。",
    "此作品集中提供可安全使用的互動版本。"
  ],
  "Case study": [
    "案例研究",
    "案例研究"
  ],
  "STUDY": [
    "研究",
    "研究"
  ],
  "Selected methods and outcomes are available without sensitive source material.": [
    "公开部分方法和成果，不包含敏感原始材料。",
    "公開部分方法和成果，不包含敏感原始材料。"
  ],
  "Private / redacted": [
    "私密／已删减",
    "私密／已刪減"
  ],
  "LOCKED": [
    "私密",
    "私密"
  ],
  "I share selected project descriptions, documents and example demos. Private data and source code stay private.": ["我分享精选的项目介绍、文档和示例演示。私人数据和源代码不公开。", "我分享精選的專案介紹、文件與示例示範。私人資料和原始碼不公開。"],
  "Development": [
    "开发过程",
    "開發過程"
  ],
  "I wrote a reinforcement-learning curriculum with runnable notebooks and worked examples. The public course now has 26 weeks; this atlas maps the first 25. It starts with learning which option to choose, then moves to agents that plan ahead and language models that learn from preferences. Here you can train an agent to cross a cliff-side grid and see why two algorithms learn different routes. My small-model fine-tuning experiment answered 19 of 32 held-out synthetic prompts correctly, compared with 0 before training; that measures exact answers on this exercise.": ["我编写了强化学习课程，配有可运行的笔记本和例题。公开课程现有 26 周；这个图谱展示前 25 周。课程从如何选择一个选项开始，再延伸到提前规划的智能体和从偏好中学习的语言模型。这里可以训练智能体穿越悬崖旁的网格，观察两种算法为何学出不同路线。我的小模型微调实验在 32 道未参与训练的合成题目中答对 19 道，训练前为 0 道；这衡量的是本练习中的精确答案。", "我編寫了強化學習課程，配有可執行的筆記本和例題。公開課程現有 26 週；這個圖譜展示前 25 週。課程從如何選擇一個選項開始，再延伸到提前規劃的智能體和從偏好中學習的語言模型。這裡可以訓練智能體穿越懸崖旁的網格，觀察兩種演算法為何學出不同路線。我的小模型微調實驗在 32 道未參與訓練的合成題目中答對 19 道，訓練前為 0 道；這衡量的是本練習中的精確答案。"],
  "I wrote a reinforcement-learning course that turns equations into experiments you can run. This atlas covers its first 25 modules. Train a cliff-walking agent, compare its route with another algorithm, and explore how fine-tuning changes a small language model’s answers.": ["我编写了强化学习课程，把方程变成可运行的实验。这个图谱展示前 25 个模块。训练悬崖行走智能体，比较不同算法学到的路线，并探索微调如何改变小语言模型的回答。", "我編寫了強化學習課程，把方程變成可執行的實驗。這個圖譜展示前 25 個模組。訓練懸崖行走智能體，比較不同演算法學到的路線，並探索微調如何改變小語言模型的回答。"],
  "I made a small course finder to see what happens when I change a learner’s preferences.": ["我做了一个小型课程筛选工具，看看调整学习偏好会怎样改变结果。", "我做了一個小型課程篩選工具，看看調整學習偏好會怎樣改變結果。"],
  "Choose what you want to learn and see how course filters and ranking change your shortlist.": ["选择你想学的内容，看看课程筛选和排序如何改变候选清单。","選擇你想學的內容，看看課程篩選和排序如何改變候選清單。"],
  "I built this as a one-off exercise. The original four-step course finder filtered courses and then shuffled the results. In this version I put that approach next to a weighted sort. Change cost, study time or subject fit and see which of the six example courses move.": ["这是我做的一次小练习。最初的四步选课工具会筛选课程，再随机打乱结果。我把这个做法和加权排序放在一起。调整费用、学习时间或课程与主题的匹配程度，看看六门示例课程的位置怎么变。", "這是我做的一次小練習。最初的四步選課工具會篩選課程，再隨機打亂結果。我把這個做法和加權排序放在一起。調整費用、學習時間或課程與主題的符合程度，看看六門範例課程的位置怎麼變。"],
  "I built a four-step course finder with React and FastAPI to turn a learner’s preferences into a shortlist. The early prototype filtered courses but shuffled their order at random. This demo puts that behaviour beside a simple weighted ranking: change the importance of cost, time or subject fit and see why a course moves. It explains the design question I was working on: what makes a recommendation useful to the person receiving it?": ["我用 React 和 FastAPI 搭建了四步课程搜索流程，把学习者的偏好转成候选清单。早期原型能筛选课程，但顺序是随机的。这个演示把原始方式与简单的加权排序放在一起：改变费用、时间或主题匹配的重要性，观察课程为何移动。这解释了我当时在思考的设计问题：怎样的推荐才对使用者有用？","我用 React 和 FastAPI 搭建了四步課程搜尋流程，把學習者的偏好轉成候選清單。早期原型能篩選課程，但順序是隨機的。這個示範把原始方式與簡單的加權排序放在一起：改變費用、時間或主題匹配的重要性，觀察課程為何移動。這解釋了我當時在思考的設計問題：怎樣的推薦才對使用者有用？"],
  "Who gets to try a new idea, and who pays for it? My reflection on four ways companies organise innovation.": ["谁可以尝试新想法，又由谁提供资源？我对企业组织创新的四种方式的反思。","誰可以嘗試新想法，又由誰提供資源？我對企業組織創新的四種方式的反思。"],
  "I wrote this Imperial reflection to understand why useful ideas sometimes stall inside large companies. I compared four arrangements for ownership and funding, then related them to my experience developing automation at Pfizer. My main argument is that time matters too: an idea needs support long enough to become something people can use. The interactive matrix lets you explore the four arrangements before reading my original diagram.": ["我在帝国理工的这篇反思中研究了为什么有用的想法会在大公司中停滞。我比较了四种责任归属和资金安排，并结合自己在辉瑞开发自动化工具的经历。我的主要观点是时间同样重要：一个想法需要持续支持，才能变成真正可用的工具。先在交互矩阵中探索四种安排，再阅读我的原始图表。","我在帝國理工的這篇反思中研究了為什麼有用的想法會在大公司中停滯。我比較了四種責任歸屬和資金安排，並結合自己在輝瑞開發自動化工具的經歷。我的主要觀點是時間同樣重要：一個想法需要持續支持，才能變成真正可用的工具。先在互動矩陣中探索四種安排，再閱讀我的原始圖表。"],
  "I compared the Opportunist, Enabler, Advocate and Producer models in an Imperial reflection, using my Pfizer automation work to question what the two-axis framework leaves out. I built this matrix so you can see how responsibility and funding change the way a new idea is supported.": ["我在帝国理工的反思中比较了机会型、赋能型、倡导型和生产型四种模式，并用自己在辉瑞的自动化工作讨论双轴框架遗漏了什么。我构建了这个矩阵，展示责任和资金如何改变新想法获得支持的方式。","我在帝國理工的反思中比較了機會型、賦能型、倡導型和生產型四種模式，並用自己在輝瑞的自動化工作討論雙軸框架遺漏了什麼。我建構了這個矩陣，展示責任和資金如何改變新想法獲得支持的方式。"],
  "Give an idea a dedicated budget, then give it a named owner. Watch the selected model change from Opportunist to Enabler to Producer. These are different ways to support an idea, not a league table of good and bad companies.": ["先给想法配置专用预算，再指定负责人。观察选中的模式从机会型变成赋能型，再变成生产型。它们是支持想法的不同方式，并不是企业好坏的排名。","先給想法配置專用預算，再指定負責人。觀察選中的模式從機會型變成賦能型，再變成生產型。它們是支持想法的不同方式，並不是企業好壞的排名。"],
  "Venture Planning": ["创业规划","創業規劃"],
  "Work out whether a business idea can reach its next milestone before its money runs out.": ["算一算商业想法能否在资金用完前达到下一个里程碑。","算一算商業想法能否在資金用完前達到下一個里程碑。"],
  "For an Imperial assignment, I prompted a language model to explain what made a proposed venture different and wrote my own critique for an investor audience. In this companion, choose a fictional business and change customer conversion and spending to see how long its cash lasts.": ["在帝国理工学院的一项作业中，我提示语言模型说明一个创业构想的独特之处，并亲自撰写了面向投资者的评析。在这个配套演示中，你可以选择一个虚构企业，调整客户转化率和支出，看看手头的资金能维持多久。", "在帝國理工學院的一項作業中，我提示語言模型說明一個創業構想的獨特之處，並親自撰寫了面向投資人的評析。在這個配套示範中，你可以選擇一家虛構企業，調整客戶轉換率和支出，看看手頭的資金能維持多久。"],
  "I prompted a language model to draft a venture explanation, then wrote my own critique of its pitch. I built this calculator to explore how assumptions about reachable customers affect sales, monthly spending and funding needs.": ["我提示语言模型起草创业构想的说明，再亲自评析这段推介。我制作了这个计算器，用来探究潜在客户的假设如何影响销售额、月支出和融资需求。", "我提示語言模型草擬創業構想的說明，再親自評析這段推介。我製作了這個計算器，用來探究潛在客戶的假設如何影響銷售額、每月支出和募資需求。"],
  "potential customers → expected sales → monthly costs → available funding → months to the next milestone": ["潜在客户 → 预期销售额 → 月成本 → 可用资金 → 达成下一目标所需月份","潛在客戶 → 預期銷售額 → 月成本 → 可用資金 → 達成下一目標所需月份"],
  "I built a small MATLAB App Designer utility because preparing spectroscopy figures meant repeating the same plotting steps. It lets me set labels and colours, move to an exact frequency window and export a high-resolution figure. The browser reproduces those controls with a generated spectrum. Try panning across it to understand how I inspect a dense measurement without redrawing the whole plot.": ["我制作了一个 MATLAB App Designer 小工具，因为整理光谱图时总要重复相同的操作。它可以设置标签和颜色、定位精确的频率窗口，并导出高分辨率图表。浏览器用生成的光谱复现了这些控制。试着平移，了解我如何在不用重画整张图的情况下检查密集测量。","我製作了一個 MATLAB App Designer 小工具，因為整理光譜圖時總要重複相同的操作。它可以設定標籤和顏色、定位精確的頻率視窗，並匯出高解析度圖表。瀏覽器用生成的光譜重現了這些控制。試著平移，瞭解我如何在不用重畫整張圖的情況下檢查密集量測。"],
  "Explore how molecular size and attraction change a fluid’s pressure and phase behaviour.": ["探索分子尺寸和吸引力如何改变流体的压力和相态。","探索分子尺寸和吸引力如何改變流體的壓力和相態。"],
  "I used Julia and Clapeyron to calculate fluid properties and phase equilibrium from a molecular model called PC-SAFT. The question is simple: how do the size of molecules and their attraction to each other change a liquid or gas? Here you can change those assumptions and see the pressure curve respond. The example fluids illustrate the equations; the original Julia work also explores mixtures and critical points.": ["我用 Julia 和 Clapeyron，根据 PC-SAFT 分子模型计算流体性质和相平衡。问题很直观：分子的尺寸和彼此的吸引力如何改变液体或气体？在这里可以改变这些假设，观察压力曲线的变化。示例流体用于解释公式；原始 Julia 工作还研究了混合物和临界点。","我用 Julia 和 Clapeyron，根據 PC-SAFT 分子模型計算流體性質和相平衡。問題很直觀：分子的尺寸和彼此的吸引力如何改變液體或氣體？在這裡可以改變這些假設，觀察壓力曲線的變化。範例流體用於解釋公式；原始 Julia 工作還研究了混合物和臨界點。"],
  "Calculate how temperature and solvent interactions change the amount of a solid that dissolves.": ["计算温度和溶剂相互作用如何改变固体的溶解量。","計算溫度和溶劑交互作用如何改變固體的溶解量。"],
  "I built Julia calculations for solid–liquid equilibrium: how much of a solid can dissolve in a solvent at a given temperature. The workflow combines melting properties with liquid interactions, then converts the answer into units a laboratory can use. In this demo, warm an example mixture and watch both the dissolved fraction and mg per gram of solvent change. You can also fit a few example measurements and check whether the model predicts the remaining ones.": ["我用 Julia 计算固液平衡：在指定温度下，固体能在溶剂中溶解多少。流程把熔融性质和液体相互作用结合，再把结果换算成实验室常用单位。在演示中给示例混合物升温，观察溶解比例和每克溶剂中的毫克数如何变化。还可以拟合部分示例测量，检查模型能否预测其余测量。","我用 Julia 計算固液平衡：在指定溫度下，固體能在溶劑中溶解多少。流程把熔融性質和液體交互作用結合，再把結果換算成實驗室常用單位。在示範中給範例混合物升溫，觀察溶解比例和每克溶劑中的毫克數如何變化。還可以擬合部分範例量測，檢查模型能否預測其餘量測。"],
  "I contributed data to the molecular-recognition study at King’s College London and am listed as a co-author. I built this interactive example to show how several matching spectral lines can help identify a molecular shape.": ["我为伦敦国王学院的分子识别研究提供了数据，并列为共同作者。我做了这个交互示例，说明怎样通过匹配多条谱线来判断分子的形状。", "我為倫敦國王學院的分子辨識研究提供了資料，並列為共同作者。我做了這個互動範例，說明如何比對多條譜線來判斷分子的形狀。"],
  "When an IP address change cut off access to my home lab, I got most of the stack running again. That taught me to think about how I reach a service as well as how I back it up. In the browser I show a small example with six services from a saved Docker Compose setup. Follow a request, simulate a database failure and change backup size and retention to see what a recovery plan would need.": ["一次 IP 地址变更切断了对家庭实验室的访问，我恢复了大部分服务。这让我在考虑怎么备份的同时，也开始考虑怎么重新连上服务。浏览器示例取自一份保存的 Docker Compose 配置，包含六项服务。你可以跟踪请求、模拟数据库故障，再调整备份容量和保留时长，看看恢复计划需要什么。", "一次 IP 位址變更切斷了對家庭實驗室的存取，我恢復了大部分服務。這讓我在考慮怎麼備份的同時，也開始考慮怎麼重新連上服務。瀏覽器範例取自一份保存的 Docker Compose 設定，包含六項服務。你可以追蹤請求、模擬資料庫故障，再調整備份容量和保留時間，看看復原計畫需要什麼。"],
  "I run a containerised home lab for my applications, databases and automation. The case study follows six services in a saved Docker Compose configuration. In the demo, simulate a database outage to see which services depend on it, then change backup size and retention to see how much storage the example would need.": ["我使用容器化家庭实验室运行应用、数据库和自动化任务。案例介绍一份留档的 Docker Compose 配置中的六个服务。你可以模拟数据库中断，查看依赖它的服务，再调整备份大小和保留周期，了解示例需要多少存储空间。", "我使用容器化的家庭實驗室執行應用程式、資料庫與自動化工作。案例介紹一份留存的 Docker Compose 設定中的六個服務。你可以模擬資料庫中斷，查看哪些服務依賴它，再調整備份大小和保留期間，瞭解範例需要多少儲存空間。"],
  "I built the lab to run my own services and automate jobs I would otherwise do by hand. In this smaller browser model, I map the dependencies in a saved setup and run through a simulated failure.": ["我搭建家庭实验室来托管自己的服务，也把本来要手动做的任务自动化。在这个简化的浏览器模型里，我画出了保存的配置里的依赖关系，并演示一次模拟故障。", "我搭建家庭實驗室來架設自己的服務，也把原本要手動做的工作自動化。在這個簡化的瀏覽器模型裡，我畫出了保存設定裡的依賴關係，並示範一次模擬故障。"],
  "I built my home lab to host applications and automate recurring work. This small browser model lets you follow a request from scheduler to API to database and see why a failure in one service affects another.": ["我搭建家庭实验室来托管应用并自动完成重复任务。这个小型浏览器模型可以追踪请求从调度器经过 API 到数据库的过程，理解一个服务的故障为什么会影响另一个。","我搭建家庭實驗室來託管應用程式並自動完成重複任務。這個小型瀏覽器模型可以追蹤請求從排程器經過 API 到資料庫的過程，理解一個服務的故障為什麼會影響另一個。"],
  "I trained three neural networks to predict how fluid moves around a cylinder, then compared their flow predictions.": ["我训练了三种神经网络，预测流体如何绕过圆柱，并比较它们的流场预测。","我訓練了三種神經網路，預測流體如何繞過圓柱，並比較它們的流場預測。"],
  "I prepared the cylinder-flow data, trained the Fourier operator, MeshGraphNet and U-Net, and evaluated their forecasts. I tried different Fourier architectures, including a deeper residual model, and read each result in the context of its own test conditions. Here you can play the saved MeshGraphNet sequence or open still forecasts from the other two models.": ["我准备了圆柱绕流数据，训练了傅里叶算子、MeshGraphNet 和 U-Net，并评估了它们的预测。我试过不同的傅里叶算子架构，包括层数更多的残差模型，并结合各自的测试条件解读结果。在这里可以播放保存的 MeshGraphNet 序列，或查看另外两种模型的静态预测图。", "我準備了圓柱繞流資料，訓練了傅里葉算子、MeshGraphNet 和 U-Net，並評估了它們的預測。我試過不同的傅里葉算子架構，包括層數較多的殘差模型，並依各自的測試條件解讀結果。在這裡可以播放儲存的 MeshGraphNet 序列，或檢視另外兩種模型的靜態預測圖。"],
  "Calculating a detailed fluid simulation takes time. I wanted to see how well a trained model could predict the next state, and where its predictions would start to fail.": ["详细计算流体模拟需要时间。我想了解训练后的模型能多准确地预测下一状态，以及预测会从哪里开始失效。","詳細計算流體模擬需要時間。我想瞭解訓練後的模型能多準確地預測下一狀態，以及預測會從哪裡開始失效。"],
  "I reconstructed heart MRI from fewer measurements and checked whether the important structures survived.": ["我用更少的测量重建心脏 MRI，并检查重要结构是否保留下来。","我用更少的量測重建心臟 MRI，並檢查重要結構是否保留下來。"],
  "Taking fewer MRI measurements could shorten a scan, but it leaves gaps in the image. I wanted to recover the heart’s structure while identifying places where the model might be wrong.": ["减少 MRI 测量可能缩短扫描时间，但图像会出现缺失。我想恢复心脏结构，同时找出模型可能出错的位置。","減少 MRI 量測可能縮短掃描時間，但影像會出現缺失。我想復原心臟結構，同時找出模型可能出錯的位置。"],
  "Drag the divider across the saved heart image. Switch from fourfold to eightfold undersampling and compare the reconstruction with its incomplete input and remaining errors.": ["拖动已保存心脏图像上的分隔线。从四倍切换到八倍欠采样，比较重建图、不完整输入和剩余误差。", "拖動已儲存心臟影像上的分隔線。從四倍切換到八倍欠取樣，比較重建圖、不完整輸入與剩餘誤差。"],
  "I used microscope images to estimate a tiny robot’s tilt and depth, so its position can be tracked.": ["我用显微镜图像估计微型机器人的倾斜角度和深度，以便追踪位置。","我用顯微鏡影像估計微型機器人的傾斜角度和深度，以便追蹤位置。"],
  "I prepared the microscope images, trained the pose and depth models, and evaluated their predictions. I designed a CNN and compared it with four adapted image models using about 2,000 images across 40 orientations. I used a grid search and early training runs to check which learning rates gave stable convergence. Here you can inspect saved microscope images and compare the models’ recorded results.": ["我负责准备显微图像、训练姿态和深度模型，并评估预测结果。我设计了一个卷积神经网络，用约 2,000 张涵盖 40 种姿态的图像，将它与四种改造后的图像模型进行比较。我用网格搜索和初期训练结果检查哪些学习率能稳定收敛。在这里可以查看保存的显微图像，并比较各模型的测试结果。", "我負責準備顯微影像、訓練姿態及深度模型，並評估預測結果。我設計了一個卷積神經網路，以約 2,000 張涵蓋 40 種姿態的影像，將它與四種改良的影像模型進行比較。我用網格搜尋和初期訓練結果檢查哪些學習率能穩定收斂。在這裡可以檢視儲存的顯微影像，並比較各模型的測試結果。"],
  "A tiny robot is hard to guide if I cannot tell how it is tilted or how far it sits below the microscope. I wanted an image model to estimate both from the same type of picture.": ["如果无法判断微型机器人的倾斜角度和它在显微镜下的深度，就很难引导它。我想用图像模型从同一类图像中估计两者。","如果無法判斷微型機器人的傾斜角度和它在顯微鏡下的深度，就很難引導它。我想用影像模型從同一類影像中估計兩者。"],
  "Compare pose and depth responses for the same microscope image. Blend the overlay, then compare a compact model with the larger reference to see the size and error trade-off.": ["比较同一显微镜图像的姿态和深度响应。调整叠加比例，再比较紧凑模型与大型参考模型的大小和误差取舍。", "比較同一顯微鏡影像的姿態與深度反應。調整疊加比例，再比較精簡模型與大型參考模型的大小和誤差取捨。"],
  "I led and implemented the underlying architecture for our fraud-screening study. We compared having a model decide every claim with handing some claims to a simulated reviewer. The exercise helps show how reviewing more claims changes the number of automatic decisions and the risk of costly mistakes.": ["我主导并实现了保险欺诈筛查研究的底层架构。我们比较了让模型处理所有理赔，与将部分理赔转交给模拟审核员的做法。这个练习可以看出，增加审核量会怎样改变自动处理的数量和发生高成本错误的风险。", "我主導並實作了保險詐欺篩查研究的底層架構。我們比較了由模型處理所有理賠案件，以及將部分案件轉交模擬審查員的做法。這個練習可以看出，增加審查量會怎樣改變自動處理的數量和發生高成本錯誤的風險。"],
  "Send uncertain cases to review, then reduce reviewer capacity. Watch the pending queue grow and compare automatic coverage, missed fraud and tail loss.": ["将不确定案例送交复核，再降低复核容量。观察待处理队列增长，比较自动覆盖率、漏检欺诈和尾部损失。", "將不確定案例送交複核，再降低複核容量。觀察待處理佇列成長，比較自動涵蓋率、漏檢欺詐與尾部損失。"],
  "I brought together a model trained on past placements, each insurer’s lead history and a policy wording check. I tested what changed when the model only had information available before a placement. Past lead choices are one piece of context. I kept the three checks separate so a broker could see gaps and decide what to look into next.": ["我把根据历史承保训练的模型、各保险公司的主承保记录和保单条款核对放进同一个工作台。我测试了只使用承保前能拿到的信息时，结果会怎样变化。过去的主承保选择只是背景之一。我把三项检查分开，让经纪人看清信息缺口，再决定该查什么。", "我把用過往承保紀錄訓練的模型、各保險公司的主承保紀錄和保單條款查核放進同一個工作台。我測試了只用承保前能取得的資訊時，結果會怎麼變。過去的主承保選擇是其中一項背景。我讓三項檢查分開呈現，讓經紀人看清資訊缺口，再決定要查什麼。"],
  "I built a prototype for comparing past placements, previous lead roles and policy wording. I let the broker see what information is missing for each insurer and marked the points that still need a person’s judgement.": ["我做了一个原型来比较历史承保、以往的主承保角色和保单条款。经纪人能看到每家保险公司还缺哪些信息，以及哪些地方仍需要人来判断。", "我做了個原型來比較過往承保、以往的主承保角色和保單條款。經紀人能看見每家保險公司還缺什麼資訊，以及哪些地方仍要由人來判斷。"],
  "Ultra Convert": ["Ultra Convert","Ultra Convert"],
  "CONVERT FILES FROM FINDER": ["在 Finder 中转换文件","在 Finder 中轉換檔案"],
  "I got tired of converting HEIC photos and voice notes one at a time, so I built a Mac app that handles mixed batches straight from Finder.": ["我厌倦了逐个转换 HEIC 照片和语音留言，于是做了一款可以直接在访达里批量转换不同类型文件的 Mac 应用。", "我厭倦了逐一轉換 HEIC 照片和語音訊息，於是做了一款能直接從 Finder 批次轉換不同類型檔案的 Mac App。"],
  "I built Ultra Convert to stop switching between separate tools for everyday file conversions. I can select a mixed batch in Finder, choose an output format for each category and review where the new files will go. It preserves originals, avoids overwriting existing outputs and remembers my format choices. The current Apple Silicon preview is installed with the release ZIP and its installer; the README explains the setup.": ["我制作 Ultra Convert，是为了日常文件转换时不用在不同工具间来回切换。我可以在 Finder 中选择混合文件，为每类文件指定输出格式，并检查新文件的保存位置。它保留原始文件，避免覆盖已有结果，并记住格式选择。目前的 Apple Silicon 预览版通过发布 ZIP 和安装程序安装；README 说明了设置步骤。","我製作 Ultra Convert，是為了日常檔案轉換時不用在不同工具間來回切換。我可以在 Finder 中選擇混合檔案，為每類檔案指定輸出格式，並檢查新檔案的儲存位置。它保留原始檔案，避免覆寫已有結果，並記住格式選擇。目前的 Apple Silicon 預覽版透過發布 ZIP 和安裝程式安裝；README 說明了設定步驟。"],
  "The browser walkthrough uses example filenames and shows the conversion choices. To convert your files, install the separate Mac app.": ["浏览器演示使用示例文件名，展示转换选择。要转换自己的文件，请安装独立的 Mac 应用。","瀏覽器示範使用範例檔名，展示轉換選擇。要轉換自己的檔案，請安裝獨立的 Mac 應用程式。"],
  "Download Ultra Convert for Mac": ["下载 Mac 版 Ultra Convert", "下載 Mac 版 Ultra Convert"],
  "I started with a folder full of HEIC photos and needed PNGs and JPEGs. Later, I kept hitting the same snag with voice notes before sending them to my transcription app. I wanted to queue different formats together in Finder.": ["我最初是想把一整个文件夹的 HEIC 照片转成 PNG 和 JPEG。后来录音送进转录软件前也老遇到格式问题。我想在访达里就把这些不同格式的文件排进同一个队列。", "一開始，我想把整個資料夾的 HEIC 照片轉成 PNG 和 JPEG。後來把錄音交給轉錄 App 時，也一直卡在不同的格式。我想直接在 Finder 裡把各種格式排進同一個佇列。"],
  "I built a Mac app that sorts a mixed Finder selection into one queue, shows which formats each file can use and gives me a chance to check the destination. I added reusable rules for conversions I do every week.": ["我做了一款 Mac 应用，把访达里选中的不同类型文件整理进同一个队列，显示每个文件能转换成哪些格式，让我先核对保存位置。我还给经常做的转换加了可重复使用的规则。", "我做了一款 Mac App，把 Finder 裡選到的不同類型檔案排進同一個佇列，顯示各自能轉成哪些格式，讓我先核對儲存位置。我也加入規則，常做的轉換就能重複使用。"],
  "Finder selection → recognise file categories → choose formats → review destinations → create separate converted files": ["Finder 选择 → 识别文件类别 → 选择格式 → 检查目标位置 → 生成单独的转换文件","Finder 選擇 → 辨識檔案類別 → 選擇格式 → 檢查目標位置 → 產生單獨的轉換檔案"],
  "Open the mixed batch, choose an image format and switch the destination. Preview the results to see each new filename beside its original. The real Mac app performs the conversions; this walkthrough shows the choices first.": ["打开混合批次，选择图片格式，再切换目标位置。预览结果，查看每个新文件名与对应原始文件。真正执行转换的是 Mac 应用；这个演示先介绍选择方式。","開啟混合批次，選擇圖片格式，再切換目標位置。預覽結果，查看每個新檔名與對應原始檔案。真正執行轉換的是 Mac 應用程式；這個示範先介紹選擇方式。"],
  "Get the source preview": ["获取源码预览版","取得原始碼預覽版"],
  "I built VideoMate when I found old film-class footage on a hard drive that had sat untouched for about a decade.": ["一块闲置了大约十年的硬盘里，还存着我电影课拍的旧素材。我就是为了整理和抢救这些录像做了 VideoMate。", "一顆擱了大約十年的硬碟裡，還留著我上電影課拍的舊素材。我就是為了整理和搶救這批影片做了 VideoMate。"],
  "This browser walkthrough uses five invented files. The separate desktop app processes files locally; its public release is currently a source preview.": ["这个浏览器演示使用五个虚构文件。独立桌面应用在本地处理文件；当前公开发布的是源码预览版。","這個瀏覽器示範使用五個虛構檔案。獨立桌面應用程式在本機處理檔案；目前公開發布的是原始碼預覽版。"],
  "I built VideoMate to tell me which clips still play, which ones I can recover, and what’s ready to move into a new collection. I wanted it to check a copy before I trusted it. You can walk through five sample files here.": ["我做了 VideoMate，帮我找出哪些片段还能播放、哪些可以抢救、哪些能搬进新的片库。我想先检查副本，再放心用它。这里有五个示例文件可以试。", "我做了 VideoMate，幫我找出哪些片段還能播放、哪些可以搶救、哪些已經能移到新片庫。我想先檢查副本，再放心使用。這裡有五個範例檔案可以試。"],
  "I dug out an old hard drive and found terabytes of footage I’d shot for film class. I’d used several cameras, and some clips no longer played properly. I wanted to work through the collection without opening and repairing every file by hand.": ["我翻出一块旧硬盘，找到好几个 TB 的电影课拍摄素材。那些年我换过好几台相机，有些片段已经不能正常播放了。我想整理这批录像，又不想一个个打开手工修。", "我翻出一顆舊硬碟，找到好幾 TB 的電影課拍攝素材。那幾年換過好幾台相機，有些片段已經沒辦法正常播放。我想整理這批影片，又不想每個檔案都打開來手動修。"],
  "Choose Repair and select Broken MP4 index, then show the recovery outcomes. Compare it with Missing end of recording: fixing an index can restore access to existing content, while absent recording data cannot be recreated.": ["选择“修复”和“损坏的 MP4 索引”，然后显示恢复结果。与“缺失的录制结尾”比较：修复索引可以重新访问已有内容，但无法重建不存在的录制数据。","選擇「修復」和「損壞的 MP4 索引」，然後顯示復原結果。與「缺失的錄製結尾」比較：修復索引可以重新存取已有內容，但無法重建不存在的錄製資料。"],
  "SwiftUI": ["SwiftUI","SwiftUI"],
  "Finder Quick Actions": ["Finder 快速操作","Finder 快速動作"],
  "One batch for images, audio, video, documents and data": ["同一批次转换图片、音频、视频、文档和数据","同一批次轉換圖片、音訊、影片、文件和資料"],
  "Finder actions and per-category output formats": ["Finder 操作与分类输出格式","Finder 動作與分類輸出格式"],
  "Separate results while preserving original files": ["单独保存结果并保留原始文件","另外儲存結果並保留原始檔案"],
  "Market sizing": ["市场规模估算","市場規模估算"],
  "Read my original four-model diagram": ["阅读我的原始四模型图","閱讀我的原始四模型圖"],
  "Swift": ["Swift","Swift"],
  "AppKit": ["AppKit","AppKit"],
  "Read my microrobot vision report": ["阅读我的微型机器人视觉报告","閱讀我的微型機器人視覺報告"],
  "I prepared cardiac images from the MM-WHS research dataset, simulated using fewer measurements, and trained a model to reconstruct the images. I used a ten-trial Bayesian search to choose training settings, then tested image quality, uncertainty and how well the reconstructions supported segmentation of heart structures. The saved images show individual examples.": ["我使用 MM-WHS 研究数据集准备心脏图像，模拟只保留部分测量值的情况，并训练模型重建图像。我通过十轮贝叶斯搜索选择训练设置，再评估图像质量、不确定性，以及重建图像在多大程度上保留了可供分割的心脏结构。这里展示的是保存的个别样例。", "我使用 MM-WHS 研究資料集準備心臟影像，模擬只保留部分量測值的情況，並訓練模型重建影像。我透過十次試驗的貝氏搜尋選擇訓練設定，再評估影像品質、不確定性，以及重建影像在多大程度上保留了可供分割的心臟構造。這裡展示的是儲存的個別範例。"],
  "Play the saved wake and compare its first and final frames. Then step through the separate error-growth exercise to see why repeatedly feeding back a prediction can amplify mistakes.": ["播放保存的尾流，比较第一帧与最后一帧。再逐步运行独立的误差增长练习，看看反复反馈预测为何会放大错误。", "播放儲存的尾流，比較第一幀與最後一幀。再逐步執行獨立的誤差成長練習，看看反覆回饋預測為何會放大錯誤。"],
  "I used Julia to study how molecular size and attraction change a fluid’s pressure. This browser exposes that part of the model with two example fluids: change their interaction and watch the pressure respond.": ["我用 Julia 研究分子大小和吸引力如何改变流体压力。浏览器用两种示例流体展示模型的这一部分：改变它们的相互作用，观察压力如何响应。","我用 Julia 研究分子大小和吸引力如何改變流體壓力。瀏覽器用兩種範例流體展示模型的這一部分：改變它們的交互作用，觀察壓力如何回應。"],
  "I contributed data to the molecular-recognition study and am listed as a co-author. The team combined conformer searches, theoretical spectra and 2–8 GHz microwave measurements. It considered more than 20 Exaltenone and more than 30 Muscone conformations. Use the example spectra here to see how matching spectral lines helps distinguish candidate structures.": ["我为这项分子识别研究提供了数据，并列为共同作者。团队结合构象搜索、理论光谱和 2–8 GHz 微波测量，研究了 20 多种 Exaltenone 构象和 30 多种 Muscone 构象。你可以用这里的示例光谱，看看如何通过匹配谱线区分候选结构。", "我為這項分子辨識研究提供了資料，並列為共同作者。團隊結合構形搜尋、理論光譜和 2–8 GHz 微波量測，研究了 20 多種 Exaltenone 構形和 30 多種 Muscone 構形。你可以用這裡的範例光譜，看看如何透過比對譜線區分候選結構。"],
  "My MATLAB app for inspecting spectral peaks and making clear figures from laboratory measurements.": ["我用 MATLAB 开发的应用，用于查看光谱峰并将实验室测量绘制成清晰的图表。","我用 MATLAB 開發的應用，用於檢視光譜峰並將實驗室量測繪製成清楚的圖表。"],
  "I build local apps, learning tools and infrastructure for tasks I want to make easier in my own work.": ["我开发本地应用、学习工具和基础设施，让自己工作中的任务更容易完成。","我開發本機應用、學習工具和基礎設施，讓自己工作中的任務更容易完成。"],
  "I made STUDY-RL to come back to a difficult subject and practise a little at a time, just as I’d done with Parliamo! The 26-week course pairs readable English lessons with Jupyter workbooks and Python projects. The Bandit Lab lets you see the cost of trying a new option. The Causal Adjustment and OPE Lab asks what you can learn from decisions already made. In one fine-tuning exercise, correct answers in the required format rose from 0 to 19 out of 32 synthetic additions held out from training.": ["和做 Parliamo! 一样，我希望通过 STUDY-RL 随时回到难学的主题，一次练一点。26 周课程将清晰的英语讲解与 Jupyter 练习和 Python 项目配在一起。老虎机实验让你看到尝试新选项的代价；因果调整与离策略评估实验让你探索能从既往决策中学到什么。在一次微调练习中，32 道未用于训练的合成加法题里，答对且符合格式的题数从 0 道增至 19 道。", "和做 Parliamo! 一樣，我希望透過 STUDY-RL 隨時回到難學的主題，一次練一點。26 週課程將清楚的英語講解與 Jupyter 練習和 Python 專案配在一起。吃角子老虎實驗讓你看到嘗試新選項的代價；因果調整與離策略評估實驗讓你探索能從既有決策中學到什麼。在一次微調練習中，32 道未用於訓練的合成加法題裡，答對且符合格式的題數從 0 道增至 19 道。"],
  "I wrote a 26-week reinforcement-learning course with English lessons, interactive plots and runnable Jupyter notebooks. Start at the teaching portal and use GitHub for the exercises, Python projects and tests. The final week applies causal reasoning to biological settings. In one small-model fine-tuning exercise, 19 of 32 synthetic additions were correct and in the required format, up from 0 of 32 before fine-tuning. The 32 items were held out of this exercise’s training set.": ["我编写了一套 26 周的强化学习课程，包含英语课程、交互图表和可运行的 Jupyter 笔记本。可以先打开教学网站，再到 GitHub 找练习、Python 项目和测试。最后一周把因果推理应用于生物学场景。在一次小模型微调练习中，32 道合成加法题里有 19 道答对且符合格式要求，微调前为 0 道。这 32 道题未用于该练习的训练。", "我編寫了一套 26 週的強化學習課程，包含英語課程、互動圖表和可執行的 Jupyter 筆記本。可以先開啟教學網站，再到 GitHub 找練習、Python 專案和測試。最後一週把因果推論應用於生物學情境。在一次小模型微調練習中，32 道合成加法題裡有 19 道答對且符合格式要求，微調前為 0 道。這 32 道題未用於這項練習的訓練。"],
  "26 weeks of lessons, visual explanations and Jupyter exercises": ["26 周课程、可视化讲解与 Jupyter 练习", "26 週課程、視覺化講解與 Jupyter 練習"],
  "Direct lesson, notebook and project links for every week": ["每周课程、笔记本与项目的直达链接", "每週課程、筆記本與專案的直達連結"],
  "Interactive plots linked to local Jupyter exercises": ["与本地 Jupyter 练习相连的交互图表", "與本機 Jupyter 練習相連的互動圖表"],
  "I built a course I could work through on my own, with a notebook for each of its 26 weeks. I also brought two experiments into this portfolio. In the Bandit Lab I can compare the cost of exploring and the reward from sticking with a good option. In the Causal Adjustment and OPE Lab I can test what I’m able to infer from earlier decisions.": ["我做了一套可以自学的课程，26 周每周都有一个笔记本。我还把两个实验放进这个作品集：老虎机实验对比探索的代价和坚持好选项的回报；因果调整与离策略评估实验检验能从以前的决策中推断什么。", "我做了一套可以自學的課程，26 週每週都有一個筆記本。我也把兩個實驗放進這個作品集：吃角子老虎實驗比較探索的代價和堅持好選項的回報；因果調整與離策略評估實驗檢驗能從先前的決策中推斷什麼。"],
  "I wrote a 26-week course that connects detailed explanations, interactive plots and local Jupyter experiments. The teaching portal brings the lessons together, while the public repository contains the notebooks, Python projects and tests. The full course is available in English.": ["我编写了 26 周课程，将详细讲解、交互图表与本地 Jupyter 实验相连。课程门户集中呈现讲义，公开仓库提供笔记本、Python 项目和测试。完整课程使用英语。", "我編寫了 26 週課程，將詳細講解、互動圖表與本機 Jupyter 實驗相連。課程入口網站集中呈現講義，公開儲存庫提供筆記本、Python 專案和測試。完整課程使用英語。"],
  "Start the course on the teaching site, or try one of the labs here first. I like to predict what a plot will do, change one setting and run the corresponding Jupyter notebook when the result surprises me.": ["可以先打开课程网站，也可以先做这里的一个实验。我喜欢先猜图表会怎么变，再调整一项设置；结果出乎意料时，就运行对应的 Jupyter 笔记本。", "可以先開啟課程網站，也可以先做這裡的一個實驗。我喜歡先猜圖表會怎麼變，再調整一項設定；結果出乎意料時，就執行對應的 Jupyter 筆記本。"],
  "Open the teaching portal and follow How to use this guide. Read a lesson, predict a plot’s response and change a setting. Then download its notebook and project files to run the exercise in Jupyter.": ["打开课程门户，按照“如何使用本指南”开始学习。阅读一节课，预测图表的变化，再调整一个设置。然后下载笔记本和项目文件，在 Jupyter 中运行练习。", "開啟課程入口網站，按照「如何使用本指南」開始學習。閱讀一節課，預測圖表的變化，再調整一個設定。然後下載筆記本和專案檔案，在 Jupyter 中執行練習。"],
} satisfies ProjectCopyTable;
