import type { ProjectCopyTable } from "@/lib/projectCopy";

export const financeImportCopy = {
  "STATEMENT IMPORT · SEPTEMBER 2026 VERSION": [
    "对账单导入 · 2026 年 9 月版",
    "對帳單匯入 · 2026 年 9 月版"
  ],
  "Follow each row into the ledger": [
    "追踪每条记录如何进入账本",
    "追蹤每條記錄如何進入帳本"
  ],
  "These four examples replay the September 2026 importer with invented transactions. Import each statement to see which rows it kept and whether the balances matched.": [
    "这四个示例用虚构交易重现 2026 年 9 月版的导入逻辑。逐份导入对账单，可以看到该版保留了哪些记录，以及余额是否相符。",
    "這四個範例用虛構交易重現 2026 年 9 月版的匯入邏輯。逐份匯入對帳單，可以看到該版保留了哪些紀錄，以及餘額是否相符。"
  ],
  "Import edge cases": [
    "导入边界情况",
    "匯入邊界情況"
  ],
  "Staged export": [
    "待导入文件",
    "待匯入檔案"
  ],
  "Ready to replay": [
    "可重新导入",
    "可重新匯入"
  ],
  "{0} parsed rows · opening {1} · declared closing {2}": [
    "已解析 {0} 条记录 · 期初余额 {1} · 声明的期末余额 {2}",
    "已解析 {0} 條記錄 · 期初餘額 {1} · 宣告的期末餘額 {2}"
  ],
  "The parsed transaction list is empty.": [
    "解析后的交易列表为空。",
    "解析後的交易列表為空。"
  ],
  "Import export {0} of {1}": [
    "导入第 {0} / {1} 个文件",
    "匯入第 {0} / {1} 個檔案"
  ],
  "Replay final export": [
    "重新导入最后一个文件",
    "重新匯入最後一個檔案"
  ],
  "Reset ledger": [
    "重置账本",
    "重置帳本"
  ],
  "Stored rows": [
    "已存储记录",
    "已儲存記錄"
  ],
  "import attempts": [
    "次导入尝试",
    "次匯入嘗試"
  ],
  "Retained ledger closing": [
    "保留账本的期末余额",
    "保留帳本的期末餘額"
  ],
  "£100 opening + stored movements": [
    "£100 期初余额 + 已存储的变动",
    "£100 期初餘額 + 已儲存的變動"
  ],
  "Latest insertion result": [
    "最近一次插入结果",
    "最近一次插入結果"
  ],
  "{0} added": [
    "新增 {0} 条",
    "新增 {0} 條"
  ],
  "Ready": [
    "就绪",
    "就緒"
  ],
  "{0} existing identities ignored": [
    "忽略了 {0} 个已有标识",
    "忽略了 {0} 個已有標識"
  ],
  "Import the staged export to begin": [
    "导入待处理文件以开始",
    "匯入待處理檔案以開始"
  ],
  "Parsed statement reconciliation": [
    "已解析账单的对账结果",
    "已解析帳單的對帳結果"
  ],
  "Calculated closing": [
    "计算的期末余额",
    "計算的期末餘額"
  ],
  "Declared closing": [
    "声明的期末余额",
    "宣告的期末餘額"
  ],
  "Residual": [
    "差额",
    "差額"
  ],
  "Reconciliation": [
    "对账",
    "對帳"
  ],
  "Pass": [
    "通过",
    "通過"
  ],
  "Failed · rows still stored": [
    "未通过 · 记录仍已存储",
    "未通過 · 記錄仍已儲存"
  ],
  "Retained ledger check": [
    "保留账本检查",
    "保留帳本檢查"
  ],
  "Opening + stored rows": [
    "期初余额 + 已存储记录",
    "期初餘額 + 已儲存記錄"
  ],
  "Declared − retained": [
    "声明余额 − 保留账本余额",
    "宣告餘額 − 保留帳本餘額"
  ],
  "Changed existing identities": [
    "内容有变化的已有标识",
    "內容有變化的已有標識"
  ],
  "Import row decisions": [
    "导入记录的处理决定",
    "匯入記錄的處理決定"
  ],
  "Latest import:": [
    "最近一次导入：",
    "最近一次匯入："
  ],
  "Identity choice": [
    "标识选择",
    "標識選擇"
  ],
  "Incoming": [
    "传入金额",
    "傳入金額"
  ],
  "Decision": [
    "处理决定",
    "處理決定"
  ],
  "Retained": [
    "保留金额",
    "保留金額"
  ],
  "Provider {0}": [
    "提供方标识 {0}",
    "提供方標識 {0}"
  ],
  "Content · occurrence {0}": [
    "内容 · 第 {0} 次出现",
    "內容 · 第 {0} 次出現"
  ],
  "Inserted": [
    "已插入",
    "已插入"
  ],
  "Ignored · changed content": [
    "已忽略 · 内容已变化",
    "已忽略 · 內容已變化"
  ],
  "Ignored · existing key": [
    "已忽略 · 标识已存在",
    "已忽略 · 標識已存在"
  ],
  "Zero rows reached the insertion loop.": [
    "没有记录进入插入循环。",
    "沒有記錄進入插入迴圈。"
  ],
  "Inspect the stored identities and import history": [
    "查看已存储标识与导入历史",
    "檢視已儲存標識與匯入歷史"
  ],
  "Each identity combines the fields used to recognise an existing transaction. Compare the incoming record with the retained ledger entry.": [
    "每个标识由识别已有交易所需的字段组成。比较新传入记录与账本中保留的记录。",
    "每個標識由識別已有交易所需的欄位組成。比較新傳入記錄與帳本中保留的記錄。"
  ],
  "{0}: {1} added, {2} ignored, reconciliation {3}.": [
    "{0}：新增 {1} 条，忽略 {2} 条，对账{3}。",
    "{0}：新增 {1} 條，忽略 {2} 條，對帳{3}。"
  ],
  "The other finance views use a separate ledger of 51 fictional transactions.": [
    "其他财务视图使用另一份含 51 笔虚构交易的账本。",
    "其他財務畫面使用另一份含 51 筆虛構交易的帳本。"
  ],
  "Repeated charges": [
    "重复扣款",
    "重複扣款"
  ],
  "Which repeated charge belongs in the ledger?": [
    "哪些重复扣款应当保留在账本中？",
    "哪些重複扣款應當保留在帳本中？"
  ],
  "The occurrence counter starts at zero for each statement. Exact overlaps share keys; a third identical charge receives occurrence 2. This assumes compatible grouping across exports; partial exports of indistinguishable charges still need review.": [
    "每份账单的出现次数从零开始计数。完全重叠的记录使用相同标识；第三笔相同扣款的出现序号为 2。这依赖不同导出文件采用一致的分组方式；若只导出部分无法区分的扣款，仍需人工检查。",
    "每份帳單的出現次數從零開始計數。完全重疊的記錄使用相同標識；第三筆相同扣款的出現序號為 2。這依賴不同匯出檔案採用一致的分組方式；若只匯出部分無法區分的扣款，仍需人工檢查。"
  ],
  "Changed provider ID row": [
    "提供方标识相同，内容变化",
    "提供方標識相同，內容變化"
  ],
  "What happens when an export corrects an existing transaction?": [
    "导出文件修正已有交易时会发生什么？",
    "匯出檔案修正已有交易時會發生什麼？"
  ],
  "Both example statements balance, but their amounts differ for the same transaction ID. The September importer kept the first amount. The December 2026 importer updates ordinary bank records and separately checks conflicting broker transactions.": [
    "两份示例对账单各自平衡，但同一交易编号的金额不同。9 月版保留首次导入的金额。2026 年 12 月版会更新普通银行交易记录，并单独检查有冲突的券商交易。",
    "兩份範例對帳單各自平衡，但同一交易編號的金額不同。9 月版保留首次匯入的金額。2026 年 12 月版會更新一般銀行交易紀錄，並另外檢查有衝突的券商交易。"
  ],
  "Balance mismatch": [
    "余额不符",
    "餘額不符"
  ],
  "Where does a failed reconciliation go?": [
    "对账失败后，记录会怎样处理？",
    "對帳失敗後，記錄會怎樣處理？"
  ],
  "In the September importer, a £10 balance difference flags this statement for review. The transaction is still added to the ledger.": [
    "在 9 月版中，10 英镑的余额差额会使这份对账单被标记为待复核。交易仍会记入账本。",
    "在 9 月版中，10 英鎊的餘額差額會讓這份對帳單被標記為待複核。交易仍會記入帳本。"
  ],
  "Empty statement": [
    "空账单",
    "空帳單"
  ],
  "Why did this empty statement pass?": [
    "这份空对账单当时为什么能通过检查？",
    "這份空對帳單當時為什麼能通過檢查？"
  ],
  "The September importer marked this empty statement as balanced despite a £10 difference. The December 2026 importer compares the opening and closing balances and flags this example as a mismatch.": [
    "9 月版将这份空对账单标为平衡，尽管差了 10 英镑。2026 年 12 月版会比较期初和期末余额，因此会将这个示例标为不符。",
    "9 月版將這份空對帳單標為平衡，儘管差了 10 英鎊。2026 年 12 月版會比較期初和期末餘額，因此會將這個範例標為不符。"
  ],
  "Fixture merchant": [
    "示例商户",
    "示例商戶"
  ],
  "Two same-day charges": [
    "同一天的两笔扣款",
    "同一天的兩筆扣款"
  ],
  "Exact overlapping export": [
    "完全重叠的导出文件",
    "完全重疊的匯出檔案"
  ],
  "Expanded export: three charges": [
    "扩展导出：三笔扣款",
    "擴展匯出：三筆扣款"
  ],
  "Original provider row": [
    "原始提供方记录",
    "原始提供方記錄"
  ],
  "Corrected amount, same provider ID": [
    "金额已修正，提供方标识相同",
    "金額已修正，提供方標識相同"
  ],
  "Empty statement with a balance change": [
    "余额变化的空账单",
    "餘額變化的空帳單"
  ],
  "Declared closing differs by £10": [
    "声明的期末余额相差 £10",
    "宣告的期末餘額相差 £10"
  ],
  "passed": [
    "通过",
    "通過"
  ],
  "failed": [
    "未通过",
    "未通過"
  ]
} satisfies ProjectCopyTable;
