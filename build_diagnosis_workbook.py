import os
from collections import Counter, defaultdict

import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter


SRC = os.environ["XLSX_PATH"]
OUT_DIR = r"C:\Users\Lenovo\Documents\New project\outputs"
OUT = os.path.join(OUT_DIR, "线索流程梳理-2024-诊断预判版.xlsx")

IDX_PRIMARY = 0
IDX_SECONDARY = 1
IDX_DESC = 2
IDX_EXISTING = 3
IDX_TIME = 4
IDX_WAIT = 5
IDX_FREQ = 6
IDX_REWORK = 7
IDX_NOTE = 9


def n(value):
    return 0 if value is None else value


def text(value):
    return "" if value is None else str(value)


def predict(row):
    primary = text(row[IDX_PRIMARY])
    node = text(row[IDX_SECONDARY])
    desc = text(row[IDX_DESC])
    existing = text(row[IDX_EXISTING])
    t = n(row[IDX_TIME])
    wait = n(row[IDX_WAIT])
    freq = n(row[IDX_FREQ])
    rework = n(row[IDX_REWORK])
    note = text(row[IDX_NOTE])
    combined = primary + " " + node + " " + desc + " " + note

    wait_type = "无明显等待"
    if wait >= 1440:
        if any(k in combined for k in ["客户", "反馈", "PO", "合同", "订单条件"]):
            wait_type = "客户等待"
        elif any(k in combined for k in ["大货", "打板", "散剪", "样品", "测试", "交期"]):
            wait_type = "供应链/样品等待"
        else:
            wait_type = "内部/跨部门等待"
    elif wait > 0:
        if any(k in combined for k in ["吊卡", "色卡", "剪布", "生产", "成本", "参数", "交期"]):
            wait_type = "内部/供应链等待"
        else:
            wait_type = "短等待"
    if any(k in note for k in ["系统", "下架", "大货风险", "幅宽", "克重"]):
        wait_type = "系统资料等待/资料不准"

    handler = "销售/KAM"
    if any(k in node for k in ["录入", "校验", "入池", "资料整理", "寄送", "发送", "记录"]):
        handler = "业务助理/销售支持"
    if any(k in node for k in ["成本", "交期", "大货可行性", "内部样品", "样品资料", "吊卡", "色卡"]):
        handler = "销售/KAM + 产品/供应链"
    if any(k in node for k in ["报价策略", "报价输出", "历史报价", "历史成交"]):
        handler = "销售/KAM"
    if any(k in node for k in ["订单风险", "合同", "PO", "PI"]):
        handler = "销售/KAM + 负责人/财务支持"

    pain = []
    if existing == "否" or (row[IDX_TIME] is None and row[IDX_WAIT] is None):
        pain.append("无标准/未显性流程")
    if any(k in note for k in ["没有统一话术", "统一的规则", "强制信息录入", "录入模板"]):
        pain.append("无标准")
    if any(k in note for k in ["系统", "幅宽", "克重", "下架", "大货风险"]):
        pain.append("资料不准/系统缺失")
    if any(k in note for k in ["反复确认", "不断和生产", "查原因"]):
        pain.append("反复确认")
    if wait >= 1440:
        pain.append("长等待")
    if rework >= 2:
        pain.append("高返工")
    if not pain:
        pain.append("轻量优化")
    pain_type = " / ".join(dict.fromkeys(pain))

    labor_month = t * freq
    wait_month = wait * freq
    score = 0
    if existing == "否" or (row[IDX_TIME] is None and row[IDX_WAIT] is None):
        score += 2
    if labor_month >= 300:
        score += 2
    elif labor_month >= 100:
        score += 1
    if wait_month >= 4320:
        score += 2
    elif wait_month >= 600:
        score += 1
    if rework >= 2:
        score += 2
    elif rework >= 1:
        score += 1
    if any(k in pain_type for k in ["资料不准", "无标准"]):
        score += 1
    priority = "高" if score >= 5 else ("中" if score >= 3 else "低")

    diagnosis_parts = []
    if "无标准" in pain_type:
        diagnosis_parts.append("需要先把动作标准、入口模板或判断规则显性化。")
    if "资料不准" in pain_type:
        diagnosis_parts.append("不是单纯工时问题，优先修产品资料可信度和风险标记。")
    if "长等待" in pain_type:
        diagnosis_parts.append("需要区分客户等待、内部等待和供应链等待，避免误算成人工工时。")
    if "高返工" in pain_type:
        diagnosis_parts.append("返工较明显，应前置确认条件或增加控制点。")
    if not diagnosis_parts:
        diagnosis_parts.append("当前看起来可通过模板化和轻量自动化优化。")
    diagnosis = "".join(diagnosis_parts)

    if "资料不准" in pain_type:
        action = "建立产品资料校验、下架/大货风险标记和推荐前检查。"
    elif "无标准" in pain_type:
        action = "先建立标准话术、表单模板、必填字段和判断口径。"
    elif "长等待" in pain_type:
        action = "拆分等待来源，设置跟进节奏和异常升级规则。"
    elif "高返工" in pain_type:
        action = "把确认条件前置，减少后续反复。"
    else:
        action = "保留现流程，后续考虑模板化/自动提醒。"

    return [wait_type, handler, pain_type, diagnosis, priority, action, labor_month, wait_month]


def format_sheet(ws):
    ws.freeze_panes = "A2"
    for cell in ws[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="1F4E5F")
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    for row in ws.iter_rows():
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
            cell.border = Border(bottom=Side(style="thin", color="D9E2E7"))
    for col in range(1, ws.max_column + 1):
        letter = get_column_letter(col)
        max_len = 0
        for cell in ws[letter][:80]:
            val = "" if cell.value is None else str(cell.value)
            max_len = max(max_len, min(len(val), 45))
        ws.column_dimensions[letter].width = max(10, min(max_len + 2, 36))
    ws.auto_filter.ref = ws.dimensions


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    wb_src = openpyxl.load_workbook(SRC, data_only=True)
    ws_src = wb_src.active
    headers = [c.value for c in ws_src[1]]
    rows = [
        list(r)
        for r in ws_src.iter_rows(min_row=2, values_only=True)
        if any(v is not None for v in r)
    ]

    wb = Workbook()
    ws = wb.active
    ws.title = "诊断预判"
    extra_headers = [
        "等待类型-预判",
        "当前主要处理人-预判",
        "痛点类型-预判",
        "初步诊断",
        "优先级-预判",
        "建议动作",
        "月人工分钟-估算",
        "月等待分钟-估算",
    ]
    ws.append(headers + extra_headers)
    aug_rows = []
    for row in rows:
        aug = row + predict(row)
        aug_rows.append(aug)
        ws.append(aug)

    priority_counter = Counter(r[len(headers) + 4] for r in aug_rows)
    pain_counter = Counter()
    wait_counter = Counter()
    primary_summary = defaultdict(lambda: {"count": 0, "high": 0, "labor": 0, "wait": 0})
    for r in aug_rows:
        pain_counter.update([p.strip() for p in text(r[len(headers) + 2]).split("/")])
        wait_counter.update([r[len(headers)]])
        ps = primary_summary[r[IDX_PRIMARY]]
        ps["count"] += 1
        ps["high"] += 1 if r[len(headers) + 4] == "高" else 0
        ps["labor"] += n(r[len(headers) + 6])
        ps["wait"] += n(r[len(headers) + 7])

    sum_ws = wb.create_sheet("汇总")
    sum_ws.append(["LTO 流程诊断预判摘要"])
    sum_ws.append(["说明", "此版本基于主观填写数据和流程经验预判，不作为精确工时结论，用于下一轮校对。"])
    sum_ws.append([])
    sum_ws.append(["优先级", "数量"])
    for k in ["高", "中", "低"]:
        sum_ws.append([k, priority_counter.get(k, 0)])
    sum_ws.append([])
    sum_ws.append(["痛点类型", "出现次数"])
    for k, v in pain_counter.most_common():
        if k:
            sum_ws.append([k, v])
    sum_ws.append([])
    sum_ws.append(["等待类型", "出现次数"])
    for k, v in wait_counter.most_common():
        sum_ws.append([k, v])
    sum_ws.append([])
    sum_ws.append(["一级节点", "节点数", "高优先级数", "月人工分钟估算", "月等待分钟估算"])
    for k, v in primary_summary.items():
        sum_ws.append([k, v["count"], v["high"], v["labor"], v["wait"]])

    high_ws = wb.create_sheet("高优先级清单")
    high_ws.append(["一级节点", "二级节点", "痛点类型", "初步诊断", "建议动作", "备注"])
    for r in aug_rows:
        if r[len(headers) + 4] == "高":
            high_ws.append([r[IDX_PRIMARY], r[IDX_SECONDARY], r[len(headers) + 2], r[len(headers) + 3], r[len(headers) + 5], r[IDX_NOTE]])

    for sheet in wb.worksheets:
        format_sheet(sheet)

    priority_col = len(headers) + 5
    for row in ws.iter_rows(min_row=2):
        pri = row[priority_col - 1].value
        if pri == "高":
            fill = PatternFill("solid", fgColor="F8D7DA")
        elif pri == "中":
            fill = PatternFill("solid", fgColor="FFF3CD")
        else:
            fill = PatternFill("solid", fgColor="DDEFE7")
        row[priority_col - 1].fill = fill

    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
