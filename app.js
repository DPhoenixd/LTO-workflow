const FLOW_NODES = [
  {
    id: "01",
    stage: "LTO",
    title: "线索进入",
    subtitle: "Lead In",
    icon: "✦",
    intro: "客户从展会、老客户介绍、WhatsApp、邮件、官网、拜访、越南市场开发等渠道进入。",
    output: "线索来源清楚，客户基本信息可记录。",
  },
  {
    id: "02",
    stage: "LTO",
    title: "客户识别",
    subtitle: "Customer Identify",
    icon: "客",
    intro: "判断客户类型和价值：品牌客户、贸易商、成衣厂、买手办、现货客户或项目型客户。",
    output: "判断客户是否值得重点投入。",
  },
  {
    id: "03",
    stage: "LTO",
    title: "需求确认",
    subtitle: "Requirement Clarify",
    icon: "需",
    intro: "确认用途、成分、克重、幅宽、手感、功能、颜色、数量、价格带、交期和测试标准。",
    output: "客户需求被清晰定义，减少后续反复。",
  },
  {
    id: "04",
    stage: "LTO",
    title: "产品推荐",
    subtitle: "Product Proposal",
    icon: "品",
    intro: "根据客户需求推荐现货、开发款、替代款和趋势款，让客户快速看到合适方向。",
    output: "形成推荐方案和样品方向。",
  },
  {
    id: "05",
    stage: "LTO",
    title: "报价",
    subtitle: "Quotation",
    icon: "价",
    intro: "确认成本、MOQ、MCQ、交期、贸易条款、付款方式、毛利和报价策略。",
    output: "输出可谈判、可执行、有利润的报价。",
  },
  {
    id: "06",
    stage: "LTO",
    title: "样品推进",
    subtitle: "Sample Follow-up",
    icon: "样",
    intro: "包括找样、寄样、打样、改样、测试、TDS整理和客户确认。",
    output: "客户拿到正确样品，并推进到确认结果。",
  },
  {
    id: "07",
    stage: "LTO",
    title: "订单确认",
    subtitle: "Order Confirm",
    icon: "单",
    intro: "客户确认价格、数量、颜色、交期、付款方式和贸易条款，形成PO、PI或合同。",
    output: "订单正式关闭，进入内部执行。",
  },
  {
    id: "08",
    stage: "OTC",
    title: "订单交接",
    subtitle: "Order Handover",
    icon: "接",
    intro: "把销售阶段的信息转成内部可生产、可跟进、可检验的订单资料。",
    output: "内部生产和跟进资料完整，减少漏项。",
  },
  {
    id: "09",
    stage: "OTC",
    title: "生产跟进",
    subtitle: "Production Follow-up",
    icon: "产",
    intro: "跟进坯布、染色、后整、测试、包装、入仓和交期推进。",
    output: "订单按计划往前走，异常能被及时暴露。",
  },
  {
    id: "10",
    stage: "OTC",
    title: "品质确认",
    subtitle: "Quality Check",
    icon: "质",
    intro: "前置确认客户质量标准，跟进过程质量、成品检验和测试报告。",
    output: "判断货能否安全出，降低客诉风险。",
  },
  {
    id: "11",
    stage: "OTC",
    title: "出货交付",
    subtitle: "Delivery",
    icon: "船",
    intro: "包括订舱、装箱、报关、单证、提单、发票、装箱单和客户收货确认。",
    output: "货顺利交付给客户，单证同步完成。",
  },
  {
    id: "12",
    stage: "OTC",
    title: "收款",
    subtitle: "Collection",
    icon: "款",
    intro: "跟进定金、尾款、账期、LC、OA、付款提醒和应收账款。",
    output: "资金按节点回收，风险可控。",
  },
  {
    id: "13",
    stage: "RTR",
    title: "售后处理",
    subtitle: "After-sales",
    icon: "后",
    intro: "处理客户反馈、质量投诉、短溢装、交期问题、单证问题和补货需求。",
    output: "客户问题有记录、有责任、有闭环。",
  },
  {
    id: "14",
    stage: "RTR",
    title: "复盘与复购",
    subtitle: "Review & Reorder",
    icon: "复",
    intro: "复盘客户、订单、产品、价格、质量和供应链表现，推动下一单和客户升级。",
    output: "经验沉淀，并形成二次开发机会。",
  },
];

const STAGE_META = {
  LTO: {
    name: "LTO · 线索到订单",
    desc: "销售主线：把客户机会推进成有效订单。",
    badge: "01-07",
  },
  OTC: {
    name: "OTC · 订单到收款",
    desc: "交付主线：把订单稳定执行、交付并回款。",
    badge: "08-12",
  },
  RTR: {
    name: "RTR · 复盘到复购",
    desc: "增长主线：处理问题、沉淀经验、推动复购。",
    badge: "13-14",
  },
};

const LTO_LEVEL2 = [
  {
    parentId: "01",
    goal: "把外部客户触点转化为可追踪、可判断、可入池的线索记录。",
    input: "客户触点 / 询盘 / 名片 / WhatsApp / 邮件 / 展会资料",
    output: "有效线索进入客户池",
    deliverable: "线索录入记录 / 入池判断结果 / 客户池记录",
    control: {
      name: "有效线索入池判断",
      question: "这条外部客户触点，是否可以作为有效线索进入客户池？",
      gate: [
        "有明确客户来源",
        "有基本联系方式",
        "有客户名称 / 公司 / 个人身份中的至少一项",
        "已完成重复线索检查",
        "已完成客户归属检查",
        "有初步需求或沟通背景记录",
      ],
      fail: [
        "信息缺失 → 补充线索信息",
        "重复线索 → 合并到已有客户记录",
        "归属不清 → 进入归属确认",
        "无效信息 → 不进入客户池，仅做留档",
      ],
      execution: "01.3 重复与归属判断",
      fields: [
        "线索来源",
        "联系方式",
        "客户名称 / 公司 / 个人身份",
        "初步需求 / 沟通背景",
        "重复检查结果",
        "归属检查结果",
        "处理结果",
      ],
      states: ["新线索", "可入池", "待补充", "重复线索", "无效线索", "已入池"],
    },
    template: {
      name: "线索录入记录 / 客户池记录",
      purpose: "把外部客户触点转化为可追踪、可判断、可入池的线索记录。",
      sections: [
        {
          title: "线索来源信息",
          fields: ["线索编号", "线索来源", "来源渠道", "进入日期", "进入方式", "来源活动 / 展会 / 市场开发项目"],
        },
        {
          title: "客户基础信息",
          fields: ["客户名称", "公司名称", "国家 / 区域", "联系人姓名", "联系方式", "WhatsApp / 邮箱 / 电话", "客户官网 / 社媒链接"],
        },
        {
          title: "初步需求信息",
          fields: ["客户初始询盘内容", "初步产品需求", "目标品类", "目标市场", "预计数量", "目标价格 / 价格带", "预计下单时间", "附件 / 图片 / 样品信息"],
        },
        {
          title: "线索检查信息",
          fields: ["是否重复线索", "重复客户 / 重复线索编号", "是否已有客户归属", "归属客户 / 归属销售", "归属确认结果"],
        },
        {
          title: "处理状态",
          fields: ["线索状态", "处理结果", "是否进入客户池", "进入客户池日期", "备注"],
        },
      ],
      states: ["新线索", "可入池", "待补充", "重复线索", "无效线索", "已入池"],
      agents: ["自动提取客户名称 / 联系方式 / 国家区域", "自动识别来源渠道", "自动检查重复线索", "自动生成线索摘要", "自动提示缺失字段"],
    },
    nodes: [
      {
        id: "01.1",
        title: "线索来源识别与录入",
        desc: "承接展会、转介绍、WhatsApp、邮件、官网、拜访和市场开发进入的客户机会，并形成初始线索记录。",
        deliverable: "原始线索信息 / 初始线索记录",
        form: "自动抓取记录 / 原始沟通记录",
      },
      {
        id: "01.2",
        title: "最小信息校验",
        desc: "校验线索是否具备可追踪的最小信息，不要求在此阶段完成客户识别。",
        deliverable: "最小信息校验结果",
        form: "线索最小信息校验表",
        formTemplate: {
          name: "线索最小信息校验表",
          purpose: "用于确认线索是否具备进入入池判断的最小可追踪信息。",
          sections: [
            {
              title: "客户基础信息",
              fields: [
                { label: "线索编号", type: "auto", placeholder: "自动生成" },
                { label: "线索名称 / 客户名称", type: "input", placeholder: "输入线索或客户名称", requirement: "必需" },
                { label: "公司名称", type: "input", placeholder: "输入公司名称", requirement: "可后补" },
                { label: "国家 / 区域", type: "select", placeholder: "选择国家或区域", requirement: "必需" },
                { label: "联系人姓名", type: "input", placeholder: "输入联系人", requirement: "可后补" },
                { label: "联系方式 / 联系渠道", type: "input", placeholder: "WhatsApp / 邮箱 / 电话 / 平台账号", requirement: "必需" },
              ],
            },
            {
              title: "来源与需求",
              fields: [
                { label: "线索来源", type: "select", placeholder: "展会 / 转介绍 / 官网 / 邮件 / 拜访", requirement: "必需" },
                { label: "进入日期", type: "input", placeholder: "YYYY-MM-DD", requirement: "必需" },
                { label: "初步需求一句话", type: "textarea", placeholder: "用一句话记录客户初始询盘或沟通背景", requirement: "必需" },
                { label: "附件 / 图片 / 样品信息", type: "input", placeholder: "记录附件、图片或样品线索", requirement: "可后补" },
                { label: "最小信息结论", type: "radio", options: ["可继续判断", "待补充", "无效线索"], requirement: "必需" },
              ],
            },
          ],
          agents: ["自动提取线索名称 / 联系方式 / 国家区域", "自动识别来源渠道", "自动生成初步需求摘要", "自动提示最小信息缺口"],
        },
      },
      {
        id: "01.3",
        title: "重复与归属判断",
        desc: "检查是否已有客户、重复线索、历史询盘或客户归属，并形成入池判断结果。",
        deliverable: "已校验线索记录",
        form: "线索入池检查表",
        formTemplate: {
          name: "线索入池检查表",
          purpose: "承载 01 控制点，判断线索是否可以进入客户池。",
          sections: [
            {
              title: "基础信息",
              fields: [
                { label: "线索编号", type: "auto", placeholder: "自动生成" },
                { label: "客户名称", type: "input", placeholder: "输入客户名称" },
                { label: "公司名称", type: "input", placeholder: "输入公司名称" },
                { label: "国家 / 区域", type: "select", placeholder: "选择国家或区域" },
                { label: "联系方式", type: "input", placeholder: "WhatsApp / 邮箱 / 电话" },
                { label: "线索来源", type: "select", placeholder: "展会 / 转介绍 / 官网 / 邮件 / 拜访" },
                { label: "初步需求摘要", type: "textarea", placeholder: "记录客户初始询盘、目标品类、预计数量、价格带、预计下单时间" },
              ],
            },
            {
              title: "重复线索检查",
              fields: [
                { label: "检查结果", type: "radio", options: ["未发现重复", "疑似重复", "确认重复"] },
                { label: "重复线索编号", type: "input", placeholder: "如有重复，填写编号" },
                { label: "重复处理建议", type: "select", placeholder: "新建 / 合并 / 留档" },
              ],
            },
            {
              title: "归属检查",
              fields: [
                { label: "历史归属", type: "radio", options: ["无历史归属", "已有客户归属", "归属不清"] },
                { label: "归属客户 / 销售", type: "input", placeholder: "填写已有关联客户或销售" },
                { label: "归属确认结果", type: "select", placeholder: "确认归属 / 待确认 / 无归属" },
              ],
            },
            {
              title: "处理结果",
              fields: [
                { label: "处理结果", type: "radio", options: ["可入池", "待补充", "重复线索", "无效线索"] },
                { label: "进入客户池日期", type: "input", placeholder: "YYYY-MM-DD" },
                { label: "备注", type: "textarea", placeholder: "补充说明" },
              ],
            },
          ],
          agents: ["自动提取客户名称 / 联系方式 / 国家区域", "自动识别来源渠道", "自动检查重复线索", "自动生成线索摘要", "自动提示缺失字段"],
        },
      },
      {
        id: "01.4",
        title: "入池处理",
        desc: "把可入池线索放入客户池，等待分配或认领，并进入下一步客户识别与分级判断。",
        deliverable: "客户池记录",
        form: "客户池记录表",
        formTemplate: {
          name: "客户池记录表",
          purpose: "用于沉淀已入池线索，形成后续客户识别、跟进和分级的基础记录。",
          sections: [
            {
              title: "客户池信息",
              fields: [
                { label: "客户池编号", type: "auto", placeholder: "自动生成" },
                { label: "关联线索编号", type: "input", placeholder: "输入线索编号" },
                { label: "客户名称", type: "input", placeholder: "输入客户名称" },
                { label: "公司名称", type: "input", placeholder: "输入公司名称" },
                { label: "客户来源", type: "select", placeholder: "选择来源渠道" },
                { label: "入池日期", type: "input", placeholder: "YYYY-MM-DD" },
              ],
            },
            {
              title: "状态与下一步",
              fields: [
                { label: "线索状态", type: "select", placeholder: "已入池 / 待分配 / 已认领" },
                { label: "分配 / 认领状态", type: "select", placeholder: "待分配 / 待认领 / 已认领" },
                { label: "下一步动作", type: "textarea", placeholder: "进入02客户识别，补充客户类型、等级和跟进策略" },
                { label: "最近跟进时间", type: "input", placeholder: "YYYY-MM-DD" },
                { label: "备注", type: "textarea", placeholder: "补充说明" },
              ],
            },
          ],
          agents: ["自动建立客户池记录", "自动关联线索编号", "自动生成下一步提醒", "自动汇总客户池状态"],
        },
      },
    ],
  },
  {
    parentId: "02",
    goal: "判断客户类型、客户价值和后续跟进策略。",
    input: "有效线索 / 客户基础信息 / 初始需求 / 历史记录",
    output: "客户类型 + 客户等级 + 跟进策略",
    deliverable: "跟进策略和依据（客户类型/等级）",
    control: {
      name: "客户识别放行判断",
      question: "这个客户是否已经完成基本识别，是否可以进入需求确认？",
      gate: [
        "客户身份已确认",
        "客户类型已判断",
        "客户采购背景或采购场景已初步了解",
        "客户采购潜力已初判",
        "客户等级已标记",
        "已形成下一步跟进策略",
      ],
      fail: [
        "客户身份不清 → 补充客户身份信息",
        "客户类型不清 → 补充客户背景信息",
        "采购潜力不明 → 继续观察 / 补充询问",
        "客户价值过低 → 暂缓跟进或放弃",
        "风险较高 → 标记风险并谨慎推进",
      ],
      execution: "02.3 跟进策略",
      fields: [
        "客户身份",
        "公司名称",
        "国家 / 区域",
        "客户类型",
        "采购场景",
        "采购潜力",
        "客户等级",
        "跟进策略",
        "风险标记",
        "识别依据",
      ],
      states: ["待识别", "重点跟进", "普通跟进", "观察培育", "暂缓跟进", "放弃", "风险客户"],
    },
    nodes: [
      {
        id: "02.1",
        title: "客户信息",
        desc: "同步完成客户身份确认、客户类型判断和采购潜力初判，形成客户识别的基础信息。",
      },
      {
        id: "02.2",
        title: "客户分级",
        desc: "基于客户信息、采购潜力、匹配度和风险，把客户分为重点、普通、观察、暂缓、放弃或风险客户。",
      },
      {
        id: "02.3",
        title: "跟进策略",
        desc: "根据客户分级确定跟进深度、响应优先级、推荐方式、风险处理和下一步沟通重点。",
        formTemplate: {
          name: "客户识别放行表",
          purpose: "汇总客户信息、客户分级和跟进策略，判断是否可以进入需求确认。",
          sections: [
            {
              title: "客户信息：身份确认",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称", requirement: "必需" },
                { label: "公司名称", type: "input", placeholder: "输入公司名称", requirement: "可后补" },
                { label: "国家 / 区域", type: "select", placeholder: "选择国家或区域", requirement: "必需" },
                { label: "联系人", type: "input", placeholder: "输入联系人", requirement: "可后补" },
                { label: "联系方式", type: "input", placeholder: "WhatsApp / 邮箱 / 电话", requirement: "必需" },
                { label: "客户官网 / 社媒链接", type: "input", placeholder: "输入链接", requirement: "可后补" },
                { label: "客户来源线索编号", type: "input", placeholder: "关联线索编号", requirement: "必需" },
              ],
            },
            {
              title: "客户信息：类型判断",
              fields: [
                { label: "客户类型", type: "radio", options: ["品牌客户", "贸易商", "成衣厂", "买手办", "现货客户", "项目型客户", "其他"], requirement: "必需" },
                { label: "客户角色", type: "radio", options: ["直接采购", "中间商", "终端品牌", "工厂 / 加工方", "未确认"], requirement: "必需" },
                { label: "判断依据", type: "textarea", placeholder: "记录官网、名片、沟通内容、历史询盘等依据", requirement: "必需" },
              ],
            },
            {
              title: "合同主体结构（来自正式订单合同）",
              fields: [
                { label: "终端客户", type: "input", placeholder: "End Customer", requirement: "可后补" },
                { label: "下单主体 / 指定主体", type: "input", placeholder: "Ordering Party / Nominating Party", requirement: "可后补" },
                { label: "付款主体", type: "input", placeholder: "Paying Party", requirement: "可后补" },
                { label: "收货主体", type: "input", placeholder: "Consignee / Ship To", requirement: "可后补" },
                { label: "信用归属主体", type: "input", placeholder: "Credit Assigned To", requirement: "可后补" },
                { label: "开票对象", type: "input", placeholder: "Invoice To", requirement: "可后补" },
                { label: "信用额度", type: "input", placeholder: "如 USD 100,000", requirement: "可后补" },
                { label: "账期额度", type: "input", placeholder: "如 USD 70,000 / 30 Days", requirement: "可后补" },
                { label: "主体关系说明", type: "textarea", placeholder: "说明终端客户、下单、付款、收货和授信主体之间的关系", requirement: "可后补" },
              ],
            },
            {
              title: "客户信息：采购潜力",
              fields: [
                { label: "采购场景", type: "input", placeholder: "输入采购场景", requirement: "必需" },
                { label: "目标市场", type: "input", placeholder: "输入目标市场", requirement: "可后补" },
                { label: "目标品类", type: "input", placeholder: "输入目标品类", requirement: "必需" },
                { label: "预计采购频率", type: "select", placeholder: "高 / 中 / 低 / 未知", requirement: "可后补" },
                { label: "预计订单规模", type: "input", placeholder: "输入预计订单规模", requirement: "可后补" },
                { label: "价格敏感度", type: "select", placeholder: "高 / 中 / 低", requirement: "可后补" },
                { label: "品质要求等级", type: "select", placeholder: "高 / 中 / 低 / 未知", requirement: "可后补" },
                { label: "合作潜力判断", type: "textarea", placeholder: "记录合作潜力判断", requirement: "必需" },
              ],
            },
            {
              title: "客户分级",
              fields: [
                { label: "客户等级", type: "radio", options: ["A 重点跟进", "B 普通跟进", "C 观察培育", "D 暂缓跟进", "放弃", "风险客户"], requirement: "必需" },
                { label: "分级依据", type: "textarea", placeholder: "说明客户分级依据", requirement: "必需" },
                { label: "匹配度判断", type: "select", placeholder: "高 / 中 / 低 / 不匹配", requirement: "必需" },
                { label: "风险标记", type: "input", placeholder: "记录风险点", requirement: "可后补" },
              ],
            },
            {
              title: "跟进策略",
              fields: [
                { label: "跟进策略", type: "radio", options: ["重点跟进", "普通跟进", "观察培育", "暂缓跟进", "放弃", "风险谨慎推进"], requirement: "必需" },
                { label: "下一步动作", type: "textarea", placeholder: "记录下一步动作", requirement: "必需" },
                { label: "响应优先级", type: "select", placeholder: "高 / 中 / 低", requirement: "必需" },
                { label: "是否进入需求确认", type: "radio", options: ["是", "否", "待补充"], requirement: "必需" },
              ],
            },
            {
              title: "放行结论",
              fields: [
                { label: "放行结果", type: "radio", options: ["进入需求确认", "待补充客户信息", "观察培育", "暂缓跟进", "放弃", "风险客户谨慎推进"] },
                { label: "放行依据", type: "textarea", placeholder: "记录放行依据" },
                { label: "备注", type: "textarea", placeholder: "补充说明" },
              ],
            },
          ],
          agents: ["自动检索客户背景", "自动建议客户类型", "自动生成客户分级依据", "自动提示风险标记", "自动生成跟进策略草案"],
        },
      },
    ],
  },
  {
    parentId: "03",
    goal: "把客户模糊、零散、口头化的需求，转化为内部可推荐、可报价、可打样的标准需求。",
    input: "客户询盘 / 图片 / 样品 / 应用场景 / 目标价格 / 交期 / 测试标准",
    output: "清晰、完整、可执行的客户需求",
    deliverable: "面料需求Brief / 客户需求确认单",
    control: {
      name: "标准需求形成判断",
      question: "客户需求是否已经足够清楚，可以支持产品推荐、报价或后续样品推进？",
      gate: [
        "开发季节已确认或已标记为非必须",
        "用途 / 场景已确认",
        "价格带或目标价格已确认",
        "认证 / 测试要求已识别",
        "成分、克重、幅宽、手感、功能、颜色、数量、交期等核心条件已确认或已标记缺口",
        "已区分必须确认条件与非必须确认条件",
        "必须确认条件已完成补充确认",
        "已形成需求确认记录",
      ],
      fail: [
        "关键信息缺失 → 补充询问客户",
        "客户需求模糊 → 要求图片 / 样品 / 历史订单 / 目标品质参考",
        "必须条件未确认 → 暂不进入产品推荐或报价",
        "非必须条件缺失 → 标记为后续补充项",
        "需求变化频繁 → 更新需求版本并保留记录",
      ],
      execution: "03.4 需求确认记录",
      fields: [
        "开发季节",
        "用途",
        "场景",
        "价格带",
        "认证要求",
        "成分",
        "克重",
        "幅宽",
        "手感",
        "功能",
        "颜色",
        "数量",
        "交期",
        "测试标准",
        "必须确认条件",
        "非必须确认条件",
        "缺口项",
        "补充确认记录",
        "需求版本",
      ],
      states: ["待需求收集", "待条件识别", "待补充确认", "需求不完整", "需求已确认", "需求变更中", "可进入产品推荐"],
    },
    nodes: [
      {
        id: "03.1",
        title: "需求信息收集",
        desc: "收集开发季节、用途、场景、价格带、认证、成分、克重、幅宽、手感、功能、颜色、数量、交期和测试标准等信息。",
      },
      {
        id: "03.2",
        title: "必须/非必须条件识别",
        desc: "判断哪些条件必须确认后才能继续推进，哪些属于非必须条件，可在后续推荐、报价或样品阶段逐步补齐。",
      },
      {
        id: "03.3",
        title: "需求补充确认",
        desc: "围绕必须确认但尚不清楚的信息，向客户补问关键缺口，并确认图片、样品、历史订单或品质参考。",
      },
      {
        id: "03.4",
        title: "需求确认记录",
        desc: "把最终确认的信息整理成标准需求记录，作为产品推荐、报价和样品推进依据。",
        formTemplate: {
          name: "面料需求Brief / 客户需求确认单",
          purpose: "把客户模糊、零散、口头化的需求转化为内部可推荐、可报价、可打样的标准输入。",
          sections: [
            {
              title: "客户与需求基础信息",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称" },
                { label: "公司名称", type: "input", placeholder: "输入公司名称" },
                { label: "客户等级", type: "select", placeholder: "A / B / C / D" },
                { label: "需求来源", type: "select", placeholder: "询盘 / 推荐 / 复购 / 开发" },
                { label: "需求日期", type: "input", placeholder: "YYYY-MM-DD" },
                { label: "需求版本", type: "input", placeholder: "V1 / V2 / V3" },
              ],
            },
            {
              title: "开发与应用信息",
              fields: [
                { label: "开发季节", type: "input", placeholder: "如 2026SS / 2026FW", requirement: "必需" },
                { label: "用途", type: "input", placeholder: "输入用途", requirement: "可后补" },
                { label: "应用场景", type: "input", placeholder: "运动 / 休闲 / 户外 / 内衣等", requirement: "可后补" },
                { label: "目标市场", type: "input", placeholder: "输入目标市场", requirement: "可后补" },
                { label: "终端客户 / 品牌", type: "input", placeholder: "如有，输入品牌", requirement: "可后补" },
              ],
            },
            {
              title: "产品规格需求",
              fields: [
                { label: "目标品类", type: "input", placeholder: "输入目标品类", requirement: "可后补" },
                { label: "成分", type: "input", placeholder: "输入成分", requirement: "可后补" },
                { label: "克重", type: "input", placeholder: "输入克重", requirement: "可后补" },
                { label: "幅宽", type: "input", placeholder: "输入幅宽", requirement: "可后补" },
                { label: "组织 / 结构", type: "input", placeholder: "输入组织结构", requirement: "可后补" },
                { label: "手感", type: "input", placeholder: "输入手感要求", requirement: "可后补" },
                { label: "功能", type: "input", placeholder: "吸湿排汗 / 抗菌 / 防晒等", requirement: "可后补" },
                { label: "颜色", type: "input", placeholder: "输入颜色要求", requirement: "可后补" },
                { label: "数量", type: "input", placeholder: "输入数量", requirement: "必需" },
                { label: "价格带 / 目标价", type: "input", placeholder: "输入目标价格", requirement: "必需" },
                { label: "交期", type: "input", placeholder: "输入交期要求", requirement: "可后补" },
              ],
            },
            {
              title: "质量与合规要求",
              fields: [
                { label: "认证要求", type: "input", placeholder: "GRS / OEKO-TEX / Bluesign 等", requirement: "必需" },
                { label: "测试标准", type: "input", placeholder: "输入测试标准", requirement: "必需" },
                { label: "环保要求", type: "input", placeholder: "输入环保要求", requirement: "必需" },
                { label: "特殊要求", type: "textarea", placeholder: "色牢度 / 缩率 / 起毛起球等特殊要求", requirement: "必需" },
                { label: "客户品质标准", type: "textarea", placeholder: "记录客户品质标准", requirement: "必需" },
              ],
            },
            {
              title: "参考资料",
              fields: [
                { label: "客户图片", type: "input", placeholder: "上传或记录图片链接" },
                { label: "客户样品", type: "input", placeholder: "记录样品信息" },
                { label: "历史订单参考", type: "input", placeholder: "关联历史订单" },
                { label: "目标品质参考", type: "textarea", placeholder: "记录目标品质参考" },
                { label: "竞品参考", type: "textarea", placeholder: "记录竞品信息" },
              ],
            },
            {
              title: "需求缺口与补充确认",
              fields: [
                { label: "缺口项", type: "textarea", placeholder: "记录缺失或模糊信息" },
                { label: "补充确认记录", type: "textarea", placeholder: "记录补问和客户回复" },
                { label: "需求版本", type: "input", placeholder: "记录更新后的版本" },
              ],
            },
            {
              title: "放行结论",
              fields: [
                { label: "需求状态", type: "radio", options: ["待补充确认", "需求不完整", "需求已确认", "需求变更中"] },
                { label: "是否可进入产品推荐", type: "radio", options: ["是", "否", "待补充"] },
                { label: "不通过原因", type: "textarea", placeholder: "如未通过，记录原因" },
                { label: "下一步动作", type: "textarea", placeholder: "记录下一步动作" },
                { label: "备注", type: "textarea", placeholder: "补充说明" },
              ],
            },
          ],
          agents: ["自动提取需求字段", "自动识别缺口项", "自动区分必须 / 非必须条件", "自动生成需求摘要", "自动提示相似历史需求"],
        },
      },
    ],
  },
  {
    parentId: "04",
    goal: "把客户需求转化为具体、可选择、可感知的产品方向，并通过吊卡/色卡让客户确认品质和风格兴趣。",
    input: "客户需求确认单 / 面料需求Brief / 历史推荐记录 / 现货资料 / 开发款资料 / 替代款资料 / 趋势款资料",
    output: "客户认可或反馈的产品方向",
    deliverable: "产品推荐方案 / 吊卡 / 色卡 / 推荐记录 / 客户方向反馈",
    control: {
      name: "产品方向与报价路径判断",
      question: "客户是否已经具备进入报价的产品方向基础？应走标准报价、同步报价，还是快速报价？",
      gate: [
        "推荐方向已判断",
        "候选产品已完成内部筛选",
        "推荐方案已整理",
        "已判断报价路径：标准路径 / 同步路径 / 快速路径",
        "标准路径下：客户已对产品方向、品质、质地、风格给出反馈",
        "同步路径下：产品为成熟款 / 老客户 / 历史推荐款 / 明确规格产品",
        "快速路径下：客户需求清晰、价格询问明确、无需吊卡 / 色卡确认",
        "已判断是否需要替代方案或重新推荐",
        "产品方向具备报价基础",
      ],
      fail: [
        "产品方向不清 → 重新回到需求确认",
        "候选产品不合适 → 重新筛选或开发替代款",
        "客户无明确反馈 → 继续跟进产品方向反馈",
        "客户否定方向 → 调整推荐方案",
        "报价基础不足 → 补充产品参数或需求条件",
      ],
      execution: "04.6 客户方向反馈确认",
      paths: [
        {
          name: "标准路径",
          desc: "推荐方案 / 吊卡 / 色卡已发送，客户对产品方向、品质、质地、风格反馈明确，再进入报价。",
        },
        {
          name: "同步路径",
          desc: "成熟款 / 老客户 / 历史推荐款 / 明确规格产品，可推荐方案与报价同步输出。",
        },
        {
          name: "快速路径",
          desc: "客户需求清晰、价格询问明确、无需吊卡 / 色卡确认，可直接进入报价。",
        },
        {
          name: "返回路径",
          desc: "客户方向不清、产品不合适或报价基础不足时，回到需求确认、重新推荐或补充参数。",
        },
      ],
      fields: [
        "推荐方向",
        "推荐产品清单",
        "推荐理由",
        "产品参数",
        "报价路径",
        "吊卡 / 色卡状态",
        "客户方向反馈",
        "品质反馈",
        "质地反馈",
        "风格反馈",
        "替代方案判断",
        "是否具备报价基础",
      ],
      states: ["待推荐方向判断", "待产品筛选", "待方案整理", "待路径判断", "待客户反馈", "方向已认可", "同步报价", "快速报价", "需替代方案", "重新推荐", "可进入报价"],
    },
    nodes: [
      {
        id: "04.1",
        title: "推荐方向判断",
        desc: "判断客户适合现货、开发款、替代款、趋势款，还是组合推荐。",
      },
      {
        id: "04.2",
        title: "产品内部筛选",
        desc: "从现货、历史款、开发款、替代款和趋势款中筛选候选产品。",
      },
      {
        id: "04.3",
        title: "推荐方案整理",
        desc: "整理推荐理由、产品参数、适用场景、价格带、交期可行性和替代方案。",
      },
      {
        id: "04.4",
        title: "吊卡/色卡准备",
        desc: "准备可寄送或可展示的吊卡、色卡和面料资料。",
      },
      {
        id: "04.5",
        title: "推荐方案与吊卡/色卡发送",
        desc: "把推荐方案、吊卡/色卡或面料资料发给客户，并说明推荐逻辑和选择建议。",
      },
      {
        id: "04.6",
        title: "客户方向反馈确认",
        desc: "确认客户对产品方向、品质、质地和风格的反馈，决定是否进入报价。",
        formTemplate: {
          title: "产品方向与报价路径判断表",
          subtitle: "04.6 控制点表单",
          sections: [
            {
              title: "推荐方案基础信息",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称", requirement: "必需" },
                { label: "需求编号 / 项目编号", type: "input", placeholder: "关联03需求记录", requirement: "必需" },
                { label: "推荐批次", type: "input", placeholder: "如 2026SS-第一轮", requirement: "可后补" },
                { label: "推荐日期", type: "input", placeholder: "YYYY-MM-DD", requirement: "必需" },
                { label: "推荐负责人", type: "input", placeholder: "记录负责人", requirement: "可后补" },
              ],
            },
            {
              title: "产品推荐内容",
              fields: [
                { label: "推荐方向", type: "textarea", placeholder: "现货 / 开发款 / 替代款 / 趋势款 / 组合推荐", requirement: "必需" },
                { label: "推荐产品清单", type: "textarea", placeholder: "记录吊卡号、色卡号、品名或内部款号", requirement: "必需" },
                { label: "推荐理由", type: "textarea", placeholder: "说明为什么推荐这些产品", requirement: "必需" },
                { label: "核心产品参数", type: "textarea", placeholder: "成分、克重、幅宽、功能、价格带等", requirement: "必需" },
                { label: "替代方案", type: "textarea", placeholder: "可选替代款、备选方案或后续开发方向", requirement: "可后补" },
              ],
            },
            {
              title: "吊卡 / 色卡发送记录",
              fields: [
                { label: "吊卡 / 色卡状态", type: "radio", options: ["已准备", "已发送", "无需发送", "待补充"], requirement: "必需" },
                { label: "寄送 / 发送方式", type: "input", placeholder: "快递 / WhatsApp / 邮件 / 现场展示", requirement: "可后补" },
                { label: "寄送单号 / 发送记录", type: "input", placeholder: "记录单号或沟通记录链接", requirement: "可后补" },
                { label: "客户是否收到", type: "radio", options: ["已收到", "未确认", "无需寄送"], requirement: "可后补" },
              ],
            },
            {
              title: "客户方向反馈",
              fields: [
                { label: "产品方向反馈", type: "textarea", placeholder: "客户是否认可推荐方向", requirement: "必需" },
                { label: "品质反馈", type: "textarea", placeholder: "客户对品质、结构、功能的反馈", requirement: "必需" },
                { label: "质地 / 手感反馈", type: "textarea", placeholder: "客户对手感、厚薄、弹力等反馈", requirement: "必需" },
                { label: "风格 / 颜色反馈", type: "textarea", placeholder: "客户对风格、颜色、视觉效果的反馈", requirement: "可后补" },
                { label: "客户异议", type: "textarea", placeholder: "记录不接受原因、疑问或调整要求", requirement: "可后补" },
              ],
            },
            {
              title: "报价路径判断",
              fields: [
                { label: "报价路径", type: "radio", options: ["标准路径", "同步路径", "快速路径", "返回路径"], requirement: "必需" },
                { label: "路径判断依据", type: "textarea", placeholder: "说明为什么选择该路径", requirement: "必需" },
                { label: "是否具备报价基础", type: "radio", options: ["是", "否", "待补充"], requirement: "必需" },
                { label: "需补充信息", type: "textarea", placeholder: "若不能报价，记录缺口信息", requirement: "可后补" },
                { label: "下一步动作", type: "textarea", placeholder: "进入报价 / 重新推荐 / 回到需求确认", requirement: "必需" },
              ],
            },
          ],
          agents: ["自动汇总推荐产品", "自动识别客户反馈倾向", "自动判断报价路径", "自动提示替代方案", "自动生成下一步动作"],
        },
      },
    ],
  },
  {
    parentId: "05",
    goal: "把推荐方案转化为可谈判、可执行、有利润且风险可控的报价条件。",
    input: "推荐产品方案 / 客户需求确认单 / 成本资料 / MOQ-MCQ / 交期 / 贸易条款 / 付款方式 / 测试要求",
    output: "可发送给客户的报价条件",
    deliverable: "报价单 / 报价策略记录 / 成本与毛利测算记录",
    control: {
      name: "报价策略放行判断",
      question: "报价是否已经完成历史校对、成本交期核算和毛利判断，是否可以对客户输出或继续谈判？",
      gate: [
        "报价基础信息完整",
        "历史报价已校对",
        "历史成交价与毛利已校对",
        "当前成本与交期已核算",
        "MOQ / MCQ / 测试 / 包装 / 物流等关键成本项已识别",
        "目标毛利或最低毛利底线已明确",
        "报价策略已形成",
        "报价条件已可对客户说明",
      ],
      fail: [
        "报价信息不完整 → 回到需求确认或产品推荐补充信息",
        "历史报价缺失 → 标记为新报价逻辑",
        "成本不清 → 补充成本核算",
        "交期不清 → 补充供应链或生产可行性确认",
        "毛利不足 → 调整报价策略或触发审批",
        "客户目标价明显不可行 → 反馈替代方案或重新谈判",
      ],
      execution: "05.5 报价策略形成",
      fields: [
        "报价产品",
        "客户目标价",
        "历史报价",
        "历史成交价",
        "历史毛利",
        "当前成本",
        "MOQ",
        "MCQ",
        "交期",
        "测试成本",
        "包装成本",
        "物流成本",
        "付款方式",
        "贸易条款",
        "目标毛利",
        "最低毛利底线",
        "报价策略",
        "审批标记",
        "报价有效期",
      ],
      states: [
        "待报价信息确认",
        "待历史报价校对",
        "待历史成交校对",
        "待成本交期核算",
        "待报价策略",
        "毛利不足",
        "需审批",
        "可报价",
        "已报价",
        "待反馈",
        "需调整报价",
      ],
    },
    nodes: [
      {
        id: "05.1",
        title: "报价基础信息确认",
        desc: "确认产品、规格、数量、颜色、测试、包装、贸易条款、付款方式、目标价格等是否足以启动报价。",
      },
      {
        id: "05.2",
        title: "历史报价校对",
        desc: "查看同客户、同类产品、类似规格、类似市场的历史报价记录，避免报价逻辑前后不一致。",
      },
      {
        id: "05.3",
        title: "历史成交价与毛利校对",
        desc: "查看历史成交价、成交数量、实际毛利、异常扣费和后续履约结果。",
      },
      {
        id: "05.4",
        title: "成本与交期核算",
        desc: "确认材料、加工、包装、测试、物流、MOQ、MCQ、交期和供应可行性。",
      },
      {
        id: "05.5",
        title: "报价策略形成",
        desc: "结合客户等级、历史价格、目标毛利、谈判空间、汇率风险和订单价值，确定报价逻辑。",
        formTemplate: {
          title: "报价策略放行表",
          subtitle: "05.5 控制点表单",
          sections: [
            {
              title: "报价基础信息",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称", requirement: "必需" },
                { label: "报价产品 / 款号", type: "input", placeholder: "输入品名、款号或推荐编号", requirement: "必需" },
                { label: "客户目标价", type: "input", placeholder: "记录客户目标价或价格带", requirement: "必需" },
                { label: "报价数量", type: "input", placeholder: "输入数量 / MOQ / MCQ", requirement: "必需" },
                { label: "币种", type: "select", placeholder: "USD / RMB / VND / 其他", requirement: "必需" },
                { label: "报价版本", type: "input", placeholder: "V1 / V2 / V3", requirement: "可后补" },
                { label: "交货地点 / 目的港", type: "input", placeholder: "Destination / Delivery Place", requirement: "可后补" },
                { label: "是否分批", type: "radio", options: ["是", "否", "待确认"], requirement: "可后补" },
                { label: "要求ETD / ETA", type: "input", placeholder: "如 ETD: 2026-05-20 / ETA: 2026-05-30", requirement: "可后补" },
              ],
            },
            {
              title: "历史校对",
              fields: [
                { label: "历史报价", type: "input", placeholder: "同客户或类似产品历史报价", requirement: "必需" },
                { label: "历史成交价", type: "input", placeholder: "历史成交价格", requirement: "必需" },
                { label: "历史毛利", type: "input", placeholder: "历史毛利或毛利率", requirement: "必需" },
                { label: "历史异常记录", type: "textarea", placeholder: "扣费、质量、交期、补货等异常", requirement: "可后补" },
                { label: "历史校对结论", type: "textarea", placeholder: "本次报价是否与历史逻辑一致", requirement: "必需" },
              ],
            },
            {
              title: "成本与交期核算",
              fields: [
                { label: "当前成本", type: "input", placeholder: "面料 / 加工 / 后整综合成本", requirement: "必需" },
                { label: "测试成本", type: "input", placeholder: "如有测试，记录成本", requirement: "可后补" },
                { label: "包装成本", type: "input", placeholder: "特殊包装成本", requirement: "可后补" },
                { label: "物流成本", type: "input", placeholder: "内陆 / 国际物流成本", requirement: "可后补" },
                { label: "预计交期", type: "input", placeholder: "记录可承诺交期", requirement: "必需" },
                { label: "供应可行性", type: "radio", options: ["可供应", "待确认", "不可供应"], requirement: "必需" },
              ],
            },
            {
              title: "利润与风险判断",
              fields: [
                { label: "目标毛利", type: "input", placeholder: "目标毛利或毛利率", requirement: "必需" },
                { label: "最低毛利底线", type: "input", placeholder: "底线毛利或审批线", requirement: "必需" },
                { label: "汇率风险", type: "input", placeholder: "记录汇率假设或风险", requirement: "可后补" },
                { label: "付款方式", type: "input", placeholder: "TT / LC / OA / 账期", requirement: "必需" },
                { label: "贸易条款", type: "input", placeholder: "FOB / CIF / EXW 等", requirement: "必需" },
                { label: "付款节点明细", type: "textarea", placeholder: "定金 / 船款 / 尾款比例、触发条件、赊账天数", requirement: "可后补" },
                { label: "预计账期占用金额", type: "input", placeholder: "Expected AR Exposure", requirement: "可后补" },
                { label: "是否需要审批", type: "radio", options: ["不需要", "需要", "待判断"], requirement: "必需" },
              ],
            },
            {
              title: "报价策略结论",
              fields: [
                { label: "报价策略", type: "textarea", placeholder: "高开 / 正常报价 / 贴近目标价 / 分阶梯报价等", requirement: "必需" },
                { label: "谈判空间", type: "input", placeholder: "可让价范围或谈判边界", requirement: "必需" },
                { label: "报价有效期", type: "input", placeholder: "记录有效期", requirement: "必需" },
                { label: "是否可报价", type: "radio", options: ["可报价", "暂不报价", "需补充信息", "需审批"], requirement: "必需" },
                { label: "下一步动作", type: "textarea", placeholder: "输出报价单 / 补成本 / 触发审批 / 返回推荐", requirement: "必需" },
              ],
            },
          ],
          agents: ["自动拉取历史报价", "自动校对历史成交毛利", "自动测算毛利区间", "自动识别审批触发点", "自动生成报价策略摘要"],
        },
      },
      {
        id: "05.6",
        title: "报价输出",
        desc: "形成报价单，明确价格、币种、有效期、MOQ、MCQ、交期、付款方式和贸易条款。",
      },
      {
        id: "05.7",
        title: "报价反馈跟进",
        desc: "跟进客户反馈，记录价格异议、竞品信息、调整要求和下一步推进动作。",
      },
    ],
  },
  {
    parentId: "06",
    goal: "在产品方向和价格大致确认后，通过打板、散剪、测试等方式确认大货可行性。",
    input: "客户认可的产品方向 / 报价反馈 / 打板或散剪需求 / 测试要求 / 品质标准",
    output: "大货可行性确认结果",
    deliverable: "打样记录 / 散剪记录 / 测试或TDS资料 / 样品内部评语 / 样品外部评语",
    control: {
      name: "大货可行性放行判断",
      question: "打板 / 散剪 / 测试结果是否足以支持进入订单确认？",
      gate: [
        "打板 / 散剪需求已确认",
        "大货面料、工艺、颜色、手感、功能和测试要求已评估",
        "内部质量、质地、手感、颜色和工艺风险已确认",
        "测试或TDS资料已整理",
        "客户外部评语已收集",
        "大货风险点已记录",
        "已形成是否进入订单确认的结论",
      ],
      fail: [
        "内部确认不通过 → 重新打样 / 调整工艺 / 更换方案",
        "测试不通过 → 补充测试或调整品质方案",
        "客户外部反馈不通过 → 修改样品或返回产品推荐",
        "大货风险不可控 → 暂不进入订单确认",
        "反馈不完整 → 继续跟进客户样品评语",
      ],
      execution: "06.7 大货可行性结论记录",
      fields: [
        "打板 / 散剪类型",
        "样品编号",
        "品质标准",
        "内部质量评语",
        "内部质地评语",
        "手感 / 颜色 / 风格评语",
        "测试结果",
        "TDS资料",
        "客户外部评语",
        "大货风险点",
        "是否可大货",
        "后续动作",
      ],
      states: [
        "待样品需求确认",
        "待大货可行性判断",
        "待内部确认",
        "待资料整理",
        "待寄样",
        "待外部反馈",
        "需重打样",
        "需调整方案",
        "大货可行",
        "可进入订单确认",
      ],
    },
    nodes: [
      {
        id: "06.1",
        title: "打板/散剪需求确认",
        desc: "确认客户需要打板、散剪、测试样，还是大货前确认样。",
      },
      {
        id: "06.2",
        title: "大货可行性判断",
        desc: "判断面料、工艺、颜色、手感、功能、测试和交期是否具备大货执行条件。",
      },
      {
        id: "06.3",
        title: "内部样品确认",
        desc: "内部确认质量、质地、手感、颜色、测试、工艺和大货风险。",
      },
      {
        id: "06.4",
        title: "样品资料整理",
        desc: "整理测试或TDS资料、打样记录、散剪记录和内部评语。",
      },
      {
        id: "06.5",
        title: "样品寄送与状态跟进",
        desc: "寄送打板/散剪样，并跟踪签收和客户查看状态。",
      },
      {
        id: "06.6",
        title: "外部样品反馈确认",
        desc: "确认客户对风格、品质、质地、颜色、手感和大货意向的反馈。",
      },
      {
        id: "06.7",
        title: "大货可行性结论记录",
        desc: "沉淀内部确认、外部反馈、风险点和是否进入订单确认。",
        formTemplate: {
          title: "大货可行性结论表",
          subtitle: "06.7 控制点表单",
          sections: [
            {
              title: "样品任务信息",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称", requirement: "必需" },
                { label: "产品 / 款号", type: "input", placeholder: "输入产品名称或内部款号", requirement: "必需" },
                { label: "打板 / 散剪类型", type: "radio", options: ["打板", "散剪", "测试样", "大货前确认样"], requirement: "必需" },
                { label: "样品编号", type: "input", placeholder: "记录样品编号", requirement: "必需" },
                { label: "样品版本", type: "input", placeholder: "V1 / V2 / V3", requirement: "可后补" },
                { label: "样品完成日期", type: "input", placeholder: "YYYY-MM-DD", requirement: "可后补" },
                { label: "头缸版数量", type: "input", placeholder: "First Batch Qty，如 300 M / Color", requirement: "可后补" },
                { label: "外测送版数量", type: "input", placeholder: "External Testing Sample Qty", requirement: "可后补" },
                { label: "船样数量", type: "input", placeholder: "Shipment Sample Qty", requirement: "可后补" },
              ],
            },
            {
              title: "内部确认",
              fields: [
                { label: "品质标准", type: "textarea", placeholder: "记录大货应满足的品质标准", requirement: "必需" },
                { label: "内部质量评语", type: "textarea", placeholder: "质量、瑕疵、稳定性等内部判断", requirement: "必需" },
                { label: "内部质地评语", type: "textarea", placeholder: "质地、厚薄、弹力、垂感等", requirement: "必需" },
                { label: "手感 / 颜色 / 风格评语", type: "textarea", placeholder: "内部对手感、颜色、风格的判断", requirement: "必需" },
                { label: "工艺可行性", type: "radio", options: ["可行", "待确认", "不可行"], requirement: "必需" },
              ],
            },
            {
              title: "测试与资料",
              fields: [
                { label: "测试要求", type: "textarea", placeholder: "客户要求或内部建议测试项", requirement: "必需" },
                { label: "测试结果", type: "textarea", placeholder: "记录测试结果或待测状态", requirement: "必需" },
                { label: "TDS资料", type: "radio", options: ["已整理", "待整理", "不需要"], requirement: "可后补" },
                { label: "测试报告 / 资料链接", type: "input", placeholder: "记录文件链接或编号", requirement: "可后补" },
              ],
            },
            {
              title: "客户外部反馈",
              fields: [
                { label: "寄样记录", type: "input", placeholder: "快递单号 / 发送记录 / 签收情况", requirement: "可后补" },
                { label: "客户外部评语", type: "textarea", placeholder: "客户对风格、品质、质地、颜色、手感的反馈", requirement: "必需" },
                { label: "客户是否认可", type: "radio", options: ["认可", "不认可", "待反馈", "需修改"], requirement: "必需" },
                { label: "客户修改意见", type: "textarea", placeholder: "记录修改方向或新要求", requirement: "可后补" },
              ],
            },
            {
              title: "大货可行性结论",
              fields: [
                { label: "大货风险点", type: "textarea", placeholder: "记录质量、交期、工艺、测试、颜色等风险", requirement: "必需" },
                { label: "是否可大货", type: "radio", options: ["可大货", "有条件可大货", "暂不可大货", "待补充确认"], requirement: "必需" },
                { label: "放行条件", type: "textarea", placeholder: "若有条件放行，记录条件", requirement: "可后补" },
                { label: "是否可进入订单确认", type: "radio", options: ["是", "否", "待补充"], requirement: "必需" },
                { label: "后续动作", type: "textarea", placeholder: "进入订单确认 / 重打样 / 补测试 / 返回推荐", requirement: "必需" },
              ],
            },
          ],
          agents: ["自动汇总内外部评语", "自动识别大货风险点", "自动提示补测项目", "自动生成可行性结论", "自动关联样品记录"],
        },
      },
    ],
  },
  {
    parentId: "07",
    goal: "把客户确认的价格、产品、数量、交期和交易条件，转化为可执行、可交接、可履约的正式订单。",
    input: "客户确认意见 / 报价记录 / 样品确认结果 / 产品规格 / 颜色数量 / 交期要求 / 付款方式 / 贸易条款",
    output: "内部订单合同模板",
    deliverable: "客户PO / PI / 合同 / 订单确认记录 / 订单交接资料包",
    control: {
      name: "订单交接条件放行判断",
      question: "订单是否已经具备进入OTC订单交接的资料完整性和风险检查结果？",
      gate: [
        "产品、规格、颜色、数量、价格和交期已确认",
        "付款方式和贸易条款已确认",
        "样品与大货一致性已确认",
        "PO / PI / 合同内容已核对",
        "交期、质量、付款、利润和特殊条款风险已检查",
        "内部订单合同模板已完成",
        "订单交接资料包已具备移交条件",
      ],
      fail: [
        "订单条件不完整 → 回到客户确认或报价补充",
        "样品与大货标准不一致 → 回到样品推进或品质确认",
        "PO / PI / 合同不一致 → 修正合同或重新确认条款",
        "订单风险较高 → 标记风险并触发复核",
        "资料包不完整 → 补齐订单交接资料",
      ],
      execution: "07.6 订单交接准备",
      fields: [
        "客户PO",
        "PI / 合同",
        "内部订单合同模板",
        "产品规格",
        "颜色数量",
        "价格",
        "交期",
        "付款方式",
        "贸易条款",
        "样品确认结果",
        "大货一致性确认",
        "风险检查结果",
        "订单交接资料包",
      ],
      states: [
        "待订单条件确认",
        "待样品一致性确认",
        "待PO/PI/合同确认",
        "待风险检查",
        "待资料整理",
        "资料不完整",
        "风险待复核",
        "内部订单合同模板完成",
        "可进入订单交接",
      ],
    },
    nodes: [
      {
        id: "07.1",
        title: "订单条件确认",
        desc: "确认产品、规格、颜色、数量、价格、交期、付款方式、贸易条款和特殊要求。",
      },
      {
        id: "07.2",
        title: "样品与大货一致性确认",
        desc: "确认客户认可的样品、品质标准、颜色标准、手感标准是否可作为大货依据。",
      },
      {
        id: "07.3",
        title: "PO / PI / 合同确认",
        desc: "确认客户PO、PI或合同内容与报价、样品、交期和付款条件一致。",
      },
      {
        id: "07.4",
        title: "订单风险检查",
        desc: "检查交期风险、质量风险、付款风险、利润风险和特殊条款风险。",
      },
      {
        id: "07.5",
        title: "订单资料整理",
        desc: "整理客户需求、产品规格、颜色数量、包装要求、测试要求、付款条款和贸易条款。",
      },
      {
        id: "07.6",
        title: "订单交接准备",
        desc: "形成可移交给OTC的订单资料包，准备进入订单交接。",
        formTemplate: {
          title: "订单交接条件放行表",
          subtitle: "07.6 控制点表单",
          sections: [
            {
              title: "订单基础信息",
              fields: [
                { label: "客户名称", type: "input", placeholder: "输入客户名称", requirement: "必需" },
                { label: "客户PO号", type: "input", placeholder: "输入PO号或待补标记", requirement: "必需" },
                { label: "PI / 合同编号", type: "input", placeholder: "输入PI或合同编号", requirement: "必需" },
                { label: "内部订单合同模板", type: "radio", options: ["已生成", "待生成", "需修改"], requirement: "必需" },
                { label: "内部合同号", type: "input", placeholder: "Internal Contract No.", requirement: "可后补" },
                { label: "制单日期", type: "input", placeholder: "Created Date", requirement: "可后补" },
                { label: "订单版本", type: "input", placeholder: "V1 / V2 / V3", requirement: "可后补" },
              ],
            },
            {
              title: "订单条件确认",
              fields: [
                { label: "产品规格", type: "textarea", placeholder: "品名、成分、克重、幅宽、组织等", requirement: "必需" },
                { label: "颜色数量", type: "textarea", placeholder: "颜色、色号、数量、单位", requirement: "必需" },
                { label: "价格", type: "input", placeholder: "最终成交价、币种、单位", requirement: "必需" },
                { label: "交期", type: "input", placeholder: "客户要求交期 / 内部可交期", requirement: "必需" },
                { label: "订单总金额", type: "input", placeholder: "Total Amount", requirement: "可后补" },
                { label: "计价单位", type: "input", placeholder: "Pricing Unit，如 USD/KG", requirement: "可后补" },
                { label: "Article No.", type: "input", placeholder: "行项目 Article No.", requirement: "可后补" },
                { label: "Style No.", type: "input", placeholder: "客户款号 / 内部款号", requirement: "可后补" },
                { label: "HS Code", type: "input", placeholder: "海关编码", requirement: "可后补" },
                { label: "包装要求", type: "textarea", placeholder: "包装、唛头、卷长等", requirement: "可后补" },
                { label: "测试要求", type: "textarea", placeholder: "测试项目、标准、报告要求", requirement: "可后补" },
              ],
            },
            {
              title: "合同主体与发票信息",
              fields: [
                { label: "终端客户", type: "input", placeholder: "End Customer", requirement: "可后补" },
                { label: "下单主体 / 指定主体", type: "input", placeholder: "Ordering Party / Nominating Party", requirement: "可后补" },
                { label: "付款主体", type: "input", placeholder: "Paying Party", requirement: "可后补" },
                { label: "收货主体", type: "input", placeholder: "Consignee / Ship To", requirement: "可后补" },
                { label: "信用归属主体", type: "input", placeholder: "Credit Assigned To", requirement: "可后补" },
                { label: "开票对象", type: "input", placeholder: "Invoice To", requirement: "可后补" },
                { label: "发票品名", type: "input", placeholder: "Invoice Description", requirement: "可后补" },
                { label: "是否需要原产地证", type: "radio", options: ["是", "否", "待确认"], requirement: "可后补" },
              ],
            },
            {
              title: "交易条件确认",
              fields: [
                { label: "付款方式", type: "input", placeholder: "定金、尾款、账期、LC、OA等", requirement: "必需" },
                { label: "贸易条款", type: "input", placeholder: "FOB / CIF / EXW 等", requirement: "必需" },
                { label: "收款节点", type: "textarea", placeholder: "定金、尾款、账期提醒节点", requirement: "必需" },
                { label: "要求ETD / ETA", type: "input", placeholder: "Required ETD / ETA", requirement: "可后补" },
                { label: "交货地点 / 目的港", type: "input", placeholder: "Destination / Delivery Place", requirement: "可后补" },
                { label: "是否分批", type: "radio", options: ["是", "否", "待确认"], requirement: "可后补" },
                { label: "本单预计占用账期金额", type: "input", placeholder: "Expected AR Exposure", requirement: "可后补" },
                { label: "本单授信占用", type: "input", placeholder: "Credit Utilized", requirement: "可后补" },
                { label: "本单账期", type: "input", placeholder: "Days Used", requirement: "可后补" },
                { label: "回款关联主键", type: "input", placeholder: "Collection Reference", requirement: "可后补" },
                { label: "特殊条款", type: "textarea", placeholder: "客户特殊要求或合同条款", requirement: "可后补" },
              ],
            },
            {
              title: "OTC交付移交信息",
              fields: [
                { label: "订单短溢装", type: "input", placeholder: "Tolerance，如 10%", requirement: "可后补" },
                { label: "每色短溢装推荐规则", type: "textarea", placeholder: "101-300KG +/-15KG；301-1000KG +/-5%；1001KG以上 +/-3%", requirement: "可后补" },
                { label: "唛头信息", type: "textarea", placeholder: "PO No. / Style No. / Color / Roll No. / Made in China / 客户要求", requirement: "可后补" },
                { label: "送货地", type: "input", placeholder: "Forwarder Warehouse / Port Warehouse", requirement: "可后补" },
                { label: "货代信息", type: "textarea", placeholder: "货代公司、联系人、电话、邮箱、送仓地址、SO号、装运港", requirement: "可后补" },
                { label: "订单摘要", type: "textarea", placeholder: "Customer Order Summary", requirement: "可后补" },
                { label: "内部执行备注", type: "textarea", placeholder: "价格、门幅、克重、成分及包装方式按最终确认版本执行", requirement: "可后补" },
              ],
            },
            {
              title: "样品与大货一致性",
              fields: [
                { label: "样品确认结果", type: "textarea", placeholder: "关联06样品确认结论", requirement: "必需" },
                { label: "大货一致性确认", type: "radio", options: ["一致", "有差异已确认", "待确认", "不一致"], requirement: "必需" },
                { label: "一致性依据", type: "textarea", placeholder: "样品编号、品质标准、客户确认记录", requirement: "必需" },
                { label: "差异说明", type: "textarea", placeholder: "若有差异，说明差异和客户确认方式", requirement: "可后补" },
              ],
            },
            {
              title: "风险检查与交接结论",
              fields: [
                { label: "交期风险", type: "radio", options: ["低", "中", "高", "待复核"], requirement: "必需" },
                { label: "质量风险", type: "radio", options: ["低", "中", "高", "待复核"], requirement: "必需" },
                { label: "付款风险", type: "radio", options: ["低", "中", "高", "待复核"], requirement: "必需" },
                { label: "利润风险", type: "radio", options: ["低", "中", "高", "待复核"], requirement: "必需" },
                { label: "订单交接资料包", type: "textarea", placeholder: "PO、PI、合同、规格、颜色数量、测试、包装、样品确认等", requirement: "必需" },
                { label: "是否可进入订单交接", type: "radio", options: ["是", "否", "待补充", "需复核"], requirement: "必需" },
                { label: "下一步动作", type: "textarea", placeholder: "移交OTC / 补资料 / 风险复核 / 返回确认", requirement: "必需" },
              ],
            },
          ],
          agents: ["自动核对PO/PI/合同差异", "自动检查资料包完整性", "自动识别订单风险", "自动生成内部订单合同模板", "自动生成OTC交接摘要"],
        },
      },
    ],
  },
];

const stagePosition = {
  LTO: "把客户机会推进成订单，先看销售主线怎么流。",
  OTC: "把已确认订单稳定执行、交付并回款。",
  RTR: "从问题处理中沉淀经验，并推动客户复购。",
};

const NODE_ARTIFACTS = {
  "02.1": ["客户信息记录（身份/类型/采购潜力）", "写入客户识别放行表"],
  "02.2": ["客户分级结果", "写入客户识别放行表"],
  "02.3": ["跟进策略和依据", "客户识别放行表"],
  "03.1": ["原始需求记录", "写入面料需求Brief"],
  "03.2": ["必须/非必须条件清单", "写入面料需求Brief"],
  "03.3": ["需求补充确认记录", "写入面料需求Brief"],
  "03.4": ["客户需求确认单", "面料需求Brief"],
  "04.1": ["推荐方向判断记录", "写入产品方向与报价路径判断表"],
  "04.2": ["候选产品清单", "写入产品方向与报价路径判断表"],
  "04.3": ["产品推荐方案草稿", "写入产品方向与报价路径判断表"],
  "04.4": ["吊卡/色卡准备记录", "写入产品方向与报价路径判断表"],
  "04.5": ["推荐发送记录", "写入产品方向与报价路径判断表"],
  "04.6": ["客户方向反馈", "产品方向与报价路径判断表"],
  "05.1": ["报价基础信息记录", "写入报价策略放行表"],
  "05.2": ["历史报价校对记录", "写入报价策略放行表"],
  "05.3": ["历史成交价与毛利校对记录", "写入报价策略放行表"],
  "05.4": ["成本与交期核算记录", "写入报价策略放行表"],
  "05.5": ["报价策略记录", "报价策略放行表"],
  "05.6": ["报价单", "由报价策略放行表生成"],
  "05.7": ["报价反馈记录", "写入报价策略放行表 / 客户沟通记录"],
  "06.1": ["打板/散剪需求记录", "写入大货可行性结论表"],
  "06.2": ["大货可行性初判记录", "写入大货可行性结论表"],
  "06.3": ["样品内部评语", "写入大货可行性结论表"],
  "06.4": ["样品资料包", "写入大货可行性结论表"],
  "06.5": ["寄样记录", "写入大货可行性结论表 / 寄样记录"],
  "06.6": ["样品外部评语", "写入大货可行性结论表"],
  "06.7": ["大货可行性确认结果", "大货可行性结论表"],
  "07.1": ["订单条件确认记录", "写入订单交接条件放行表"],
  "07.2": ["样品与大货一致性记录", "写入订单交接条件放行表"],
  "07.3": ["PO / PI / 合同核对记录", "写入订单交接条件放行表"],
  "07.4": ["订单风险检查记录", "写入订单交接条件放行表"],
  "07.5": ["订单资料包草稿", "写入订单交接条件放行表"],
  "07.6": ["订单交接资料包", "订单交接条件放行表"],
};

const LTO_ROUTE_RULES = {
  "04": {
    title: "04 产品推荐后的路径规则",
    desc: "产品推荐不是单一路径。根据客户成熟度、产品明确程度和是否需要吊卡 / 色卡确认，选择进入报价、同步报价或返回补充。",
    routes: [
      { name: "标准路径", trigger: "新客户 / 新开发方向 / 需要客户先看吊卡色卡确认品质风格", next: "04.6 客户方向反馈确认 → 05 报价" },
      { name: "同步路径", trigger: "老客户 / 成熟款 / 历史推荐款 / 明确规格产品", next: "04 推荐方案 + 05 报价同步输出" },
      { name: "快速路径", trigger: "客户需求非常清楚，直接问价，且不需要吊卡色卡确认", next: "直接进入 05 报价" },
      { name: "返回路径", trigger: "产品方向不清、推荐不合适、客户反馈否定", next: "返回 03 需求确认，或在 04 重新推荐" },
    ],
  },
  "05": {
    title: "05 报价后的路径规则",
    desc: "报价后要判断客户是否接受、是否仍有谈判空间、是否需要替代方案，或者是否因信息不足返回前序节点。",
    routes: [
      { name: "接受路径", trigger: "客户接受价格、MOQ、交期、付款方式等报价条件", next: "进入 06 样品推进，或直接进入 07 订单确认" },
      { name: "谈判路径", trigger: "客户对价格、数量、交期、付款方式有异议，但仍有成交机会", next: "回到 05.5 报价策略调整，再重新输出报价" },
      { name: "替代路径", trigger: "客户目标价明显低于当前方案可行范围", next: "返回 04 产品推荐，提供替代款 / 降本方案" },
      { name: "补充路径", trigger: "规格、数量、测试、包装、贸易条款等报价信息不足", next: "返回 03 需求确认补信息" },
      { name: "暂停路径", trigger: "客户暂不决策、预算不足、项目延期、无明确反馈", next: "停留在 05.7 报价反馈跟进，进入定期跟进状态" },
    ],
  },
  "06": {
    title: "06 样品推进后的路径规则",
    desc: "06 关注打板 / 散剪 / 测试样的大货可行性，不是 04 阶段吊卡 / 色卡确认的重复。",
    routes: [
      { name: "放行路径", trigger: "内部质量、质地、手感、颜色、测试、客户外部评语都支持大货", next: "进入 07 订单确认" },
      { name: "修改路径", trigger: "客户认可方向，但样品细节需要调整，如手感、颜色、克重、风格", next: "回到 06.1 / 06.3 重新打板或调整样品" },
      { name: "测试路径", trigger: "样品基本认可，但测试、TDS、认证资料还没完成", next: "停留在 06.4 样品资料整理 / 补测试" },
      { name: "返回推荐路径", trigger: "样品结果证明产品方向不合适，或客户否定品质风格", next: "返回 04 产品推荐" },
      { name: "暂停路径", trigger: "客户未反馈、项目暂停、客户内部评审中", next: "停留在 06.6 外部样品反馈确认，进入定期跟进" },
    ],
  },
  "07": {
    title: "07 订单确认后的路径规则",
    desc: "07 的结束标准不是客户口头说下单，而是订单资料包完整、风险已检查，并可正式移交 OTC。",
    routes: [
      { name: "交接路径", trigger: "PO / PI / 合同、产品规格、颜色数量、价格、交期、付款方式、贸易条款、样品一致性都确认", next: "进入 OTC：08 订单交接" },
      { name: "补资料路径", trigger: "客户有下单意向，但颜色数量、包装、测试、付款条款等资料不完整", next: "停留在 07.5 订单资料整理，补齐后再 07.6 放行" },
      { name: "合同修正路径", trigger: "PO / PI / 合同与报价、样品、交期、付款条件不一致", next: "回到 07.3 PO / PI / 合同确认" },
      { name: "风险复核路径", trigger: "交期、质量、付款、利润或特殊条款存在高风险", next: "停留在 07.4 订单风险检查，触发复核" },
      { name: "返回谈判路径", trigger: "客户临门变更价格、数量、交期或付款方式", next: "返回 05 报价 / 谈判调整" },
    ],
  },
};

const LTO_STATUS_DICTIONARY = {
  "01": {
    title: "01 线索进入状态",
    desc: "用于判断线索的入池结果，而不是记录登记或去重这类处理动作。",
    statuses: ["新线索", "可入池", "待补充", "重复线索", "无效线索", "已入池"],
  },
  "02": {
    title: "02 客户识别状态",
    desc: "用于判断客户信息、分级和跟进策略是否已经形成。",
    statuses: ["待识别", "重点跟进", "普通跟进", "观察培育", "暂缓跟进", "放弃", "风险客户"],
  },
  "03": {
    title: "03 需求确认状态",
    desc: "用于判断客户需求是否完整、是否需要补充、是否可以进入产品推荐。",
    statuses: ["待需求", "需求不完整", "待补充确认", "需求已确认", "需求变更中"],
  },
  "04": {
    title: "04 产品推荐状态",
    desc: "用于判断产品方案是否已推荐、客户是否反馈、是否需要替代方案。",
    statuses: ["待推荐", "待筛选", "已推荐", "待客户反馈", "方向认可", "需替代方案", "返回需求"],
  },
  "05": {
    title: "05 报价状态",
    desc: "用于判断报价是否可输出、是否进入谈判、是否需要重新核价或暂停。",
    statuses: ["待报价", "待核价", "可报价", "已报价", "谈判中", "需调整报价", "暂停跟进"],
  },
  "06": {
    title: "06 样品推进状态",
    desc: "用于判断打板 / 散剪 / 测试样是否已完成内外部确认，是否支持大货。",
    statuses: ["待样品需求", "待打板散剪", "待内部确认", "待寄样", "待外部反馈", "大货可行", "需重打样"],
  },
  "07": {
    title: "07 订单确认状态",
    desc: "用于判断订单条件、合同、风险和资料包是否满足移交 OTC。",
    statuses: ["待订单条件", "待合同确认", "待风险检查", "待资料包", "可交接", "已交接OTC", "返回谈判"],
  },
};

const LTO_STATUS_TRIGGER_RULES = {
  "01": [
    { status: "新线索", criteria: "线索已进入系统、表单或渠道，尚未完成入池判断。", action: "进入 01.2 最小信息校验 + 01.3 重复与归属判断。", exit: "已形成入池判断结果。" },
    { status: "可入池", criteria: "线索具备最小可追踪信息，且不是需关闭的重复或无效线索。", action: "进入 01.4 入池处理。", exit: "线索已进入客户池。" },
    { status: "待补充", criteria: "缺少线索名称、联系方式、国家/地区、初步需求等最小可追踪信息。", action: "补充最小信息。", exit: "信息补齐后重新判断是否可入池。" },
    { status: "重复线索", criteria: "已存在相同客户、公司、联系人、项目或历史询盘。", action: "归并到已有客户/线索，或转交已有归属。", exit: "已完成归并或归属处理。" },
    { status: "无效线索", criteria: "无有效联系方式、明显不匹配、无法追踪或明显垃圾信息。", action: "记录无效原因，关闭线索。", exit: "无效原因已记录。" },
    { status: "已入池", criteria: "线索已完成入池处理，可分配或认领。", action: "进入 02 客户识别。", exit: "客户识别流程启动。" },
  ],
  "02": [
    { status: "待识别", criteria: "客户已入池，但客户信息、客户分级或跟进策略尚未形成。", action: "进入 02.1 客户信息，补充身份、类型、采购潜力。", exit: "已形成客户信息、客户分级和跟进策略。" },
    { status: "重点跟进", criteria: "客户信息清晰，采购潜力高，需求真实，匹配度高，风险可控。", action: "进入 03 需求确认，按高优先级推进。", exit: "已启动需求确认。" },
    { status: "普通跟进", criteria: "客户有效，但采购潜力、紧迫度、订单规模或匹配度一般。", action: "进入 03 需求确认，按普通优先级推进。", exit: "已启动需求确认或进入常规跟进。" },
    { status: "观察培育", criteria: "客户可能有价值，但需求不清、采购时间远、信息不足或响应不稳定。", action: "保持培育，继续补充客户背景和需求线索。", exit: "客户出现明确需求或价值信号后，重新进入 02.2 客户分级。" },
    { status: "暂缓跟进", criteria: "客户当前无明确需求、项目暂停、短期无采购计划或优先级很低。", action: "记录暂缓原因，设定后续观察节点。", exit: "客户重新响应或出现新需求。" },
    { status: "放弃", criteria: "客户明显不匹配、无真实采购可能、价值过低、长期无效或无法继续沟通。", action: "记录放弃原因，关闭客户识别流程。", exit: "放弃原因已记录。" },
    { status: "风险客户", criteria: "存在付款、信用、合规、身份、地区、异常交易或沟通风险。", action: "标记风险，谨慎推进或触发复核。", exit: "风险结论已记录，并明确是否继续推进。" },
  ],
  "03": [
    { status: "待需求", criteria: "客户尚未表达清楚要什么，只有模糊询盘或方向性信息。", action: "进入 03.1 初步需求收集。", exit: "已形成初步需求记录。" },
    { status: "需求不完整", criteria: "开发季、价格带、数量、质量与合规要求等必需字段缺失。", action: "进入 03.2 条件识别，并补问必需字段。", exit: "必需字段已确认或已形成明确缺口。" },
    { status: "待补充确认", criteria: "必需字段存在模糊、冲突或客户表达不清，需要进一步确认。", action: "进入 03.3 补充确认。", exit: "客户已补充确认，或缺口已被记录。" },
    { status: "需求已确认", criteria: "开发季、价格带、数量、质量与合规要求已确认，其他可后补字段已标记。", action: "进入 04 产品推荐。", exit: "已进入产品推荐流程。" },
    { status: "需求变更中", criteria: "客户修改用途、规格、价格、数量、质量要求或开发方向，导致原需求 Brief 需要更新。", action: "更新 03.4 客户需求确认单 / 面料需求 Brief。", exit: "新版本需求 Brief 已形成，并重新判断是否可进入 04。" },
  ],
  "04": [
    { status: "待推荐", criteria: "需求已确认，但尚未判断推荐方向。", action: "进入 04.1 推荐方向判断。", exit: "已明确现货、开发款、替代款、趋势款或组合推荐方向。" },
    { status: "待筛选", criteria: "推荐方向已定，但候选产品尚未完成内部筛选。", action: "进入 04.2 产品内部筛选。", exit: "候选产品清单已形成。" },
    { status: "已推荐", criteria: "推荐方案、吊卡/色卡或产品资料已发送给客户。", action: "进入 04.6 客户方向反馈确认。", exit: "客户已反馈产品方向、品质、质地或风格意见。" },
    { status: "待客户反馈", criteria: "推荐已发出，但客户尚未反馈或反馈不足以判断下一步。", action: "继续跟进客户方向反馈。", exit: "客户反馈足以判断进入报价、替代推荐或返回需求确认。" },
    { status: "方向认可", criteria: "客户认可产品方向、品质、质地或风格，具备报价基础。", action: "进入 05 报价。", exit: "报价流程启动。" },
    { status: "需替代方案", criteria: "客户不认可当前方案，或目标价/风格/品质与当前推荐不匹配。", action: "回到 04.1-04.3 重新判断和整理替代方案。", exit: "替代推荐方案已形成并发送。" },
    { status: "返回需求", criteria: "产品方向不清、报价基础不足，或客户反馈暴露需求理解偏差。", action: "返回 03 需求确认，补充或修正需求 Brief。", exit: "需求重新确认后，再进入 04 产品推荐。" },
  ],
  "05": [
    { status: "待报价", criteria: "客户已具备报价意向，但报价基础信息尚未确认完整。", action: "进入 05.1 报价基础信息确认。", exit: "报价基础信息已完整，可进入核价。" },
    { status: "待核价", criteria: "成本、交期、MOQ、MCQ、测试、包装或物流成本尚未确认。", action: "进入 05.2-05.4 历史校对与成本交期核算。", exit: "成本、交期和关键成本项已确认。" },
    { status: "可报价", criteria: "历史校对、成本交期核算和毛利判断已完成，报价策略已放行。", action: "进入 05.6 报价输出。", exit: "报价单已输出给客户。" },
    { status: "已报价", criteria: "报价已发送，但客户尚未反馈或反馈未记录。", action: "进入 05.7 报价反馈跟进。", exit: "客户反馈已记录，并判断进入谈判、样品或订单确认。" },
    { status: "谈判中", criteria: "客户对价格、数量、交期或付款方式有异议，但仍有成交机会。", action: "回到 05.5 报价策略形成，调整谈判方案。", exit: "形成新报价策略或客户接受报价条件。" },
    { status: "需调整报价", criteria: "成本、毛利、目标价或客户反馈显示当前报价不可行。", action: "回到 05.2-05.5 重新校对历史报价、成本和毛利。", exit: "新报价策略已形成，或返回 04 替代推荐。" },
    { status: "暂停跟进", criteria: "客户项目延期、预算不足、暂不决策或长期无反馈。", action: "停留在 05.7，记录暂停原因和后续观察节点。", exit: "客户重新反馈或项目恢复。" },
  ],
  "06": [
    { status: "待样品需求", criteria: "产品方向和价格大致确认，但打板/散剪/测试样需求尚未明确。", action: "进入 06.1 打板/散剪需求确认。", exit: "样品类型、目的和要求已明确。" },
    { status: "待打板散剪", criteria: "样品需求已明确，但样品尚未完成制作或准备。", action: "推进打板、散剪或测试样准备。", exit: "样品已完成并可进入内部确认。" },
    { status: "待内部确认", criteria: "样品已形成，但内部质量、质地、手感、颜色、工艺或风险未确认。", action: "进入 06.3 内部样品确认。", exit: "内部评语和风险判断已完成。" },
    { status: "待寄样", criteria: "内部确认通过或有条件通过，但样品尚未寄出或资料未整理。", action: "进入 06.4-06.5 样品资料整理与寄送。", exit: "样品已寄出，寄样记录和资料已完成。" },
    { status: "待外部反馈", criteria: "样品已寄出，客户尚未反馈风格、品质、质地、颜色、手感或大货意向。", action: "进入 06.6 外部样品反馈确认。", exit: "客户外部评语已收集。" },
    { status: "大货可行", criteria: "内部确认、测试/TDS资料、客户外部评语和风险判断均支持大货。", action: "进入 07 订单确认。", exit: "订单确认流程启动。" },
    { status: "需重打样", criteria: "内部确认、测试结果或客户反馈显示样品需要调整。", action: "回到 06.1/06.3 重新打样、调整工艺或补测试。", exit: "新样品完成并重新进入可行性判断。" },
  ],
  "07": [
    { status: "待订单条件", criteria: "客户有下单意向，但产品、规格、颜色、数量、价格、交期或交易条件未完全确认。", action: "进入 07.1 订单条件确认。", exit: "订单关键条件已确认。" },
    { status: "待合同确认", criteria: "PO / PI / 合同尚未形成，或与报价、样品、交期、付款条件不一致。", action: "进入 07.3 PO / PI / 合同确认。", exit: "PO / PI / 合同内容已核对一致。" },
    { status: "待风险检查", criteria: "交期、质量、付款、利润或特殊条款风险尚未检查。", action: "进入 07.4 订单风险检查。", exit: "风险检查结果已记录，并明确是否可交接。" },
    { status: "待资料包", criteria: "订单条件已确认，但订单交接资料包尚不完整。", action: "进入 07.5 订单资料整理。", exit: "订单资料包完整，可进入 07.6 放行。" },
    { status: "可交接", criteria: "内部订单合同模板完成，资料包完整，关键风险已检查。", action: "进入 08 订单交接。", exit: "OTC 订单交接已启动。" },
    { status: "已交接OTC", criteria: "订单资料包已正式移交给 OTC 执行团队。", action: "关闭 LTO，本订单进入 OTC。", exit: "OTC 接收确认完成。" },
    { status: "返回谈判", criteria: "客户临门变更价格、数量、交期或付款方式。", action: "返回 05 报价 / 谈判调整。", exit: "新交易条件已确认后，重新进入 07。" },
  ],
};

applyNodeArtifacts();

function applyNodeArtifacts() {
  LTO_LEVEL2.forEach((group) => {
    group.nodes.forEach((node) => {
      const artifact = NODE_ARTIFACTS[node.id];
      if (!artifact) return;
      const [deliverable, form] = artifact;
      node.deliverable ||= deliverable;
      const isControlNode = group.control?.execution?.startsWith(node.id);
      if (isControlNode || node.formTemplate) {
        node.form ||= form;
      } else {
        node.recordMethod ||= form;
      }
    });
  });
}

let selectedIndex = 0;
let playing = true;
let timerId = null;
let activeLtoParentId = "01";
let activeFormNodeId = "01.3";

const flowContent = document.querySelector("#flowContent");
const topologyLayer = document.querySelector("#topologyLayer");
const detailPanel = document.querySelector("#detailPanel");
const stageSummary = document.querySelector("#stageSummary");
const level2Panel = document.querySelector("#level2Panel");
const ltoLevel1Nav = document.querySelector("#ltoLevel1Nav");
const ltoLevel2Header = document.querySelector("#ltoLevel2Header");
const ltoLevel2 = document.querySelector("#ltoLevel2");
const finalReport = document.querySelector("#finalReport");
const backToLevel1 = document.querySelector("#backToLevel1");
const neuralField = document.querySelector("#neuralField");
const leadTool = document.querySelector("#leadTool");
const otcTool = document.querySelector("#otcTool");
const rtrTool = document.querySelector("#rtrTool");
const appTabButtons = document.querySelectorAll("[data-tab-target]");

const topologyPositions = {
  "01": { x: 110, y: 170 },
  "02": { x: 255, y: 105 },
  "03": { x: 405, y: 160 },
  "04": { x: 535, y: 250 },
  "05": { x: 415, y: 350 },
  "06": { x: 255, y: 405 },
  "07": { x: 120, y: 330 },
  "08": { x: 650, y: 315 },
  "09": { x: 785, y: 245 },
  "10": { x: 920, y: 320 },
  "11": { x: 785, y: 430 },
  "12": { x: 650, y: 500 },
  "13": { x: 1015, y: 470 },
  "14": { x: 1080, y: 585 },
};

const clusterMeta = {
  LTO: { x: 64, y: 70, w: 555, h: 410, tone: "cyan" },
  OTC: { x: 620, y: 220, w: 390, h: 360, tone: "blue" },
  RTR: { x: 945, y: 430, w: 210, h: 210, tone: "teal" },
};

const REPORT_DIAGNOSIS = {
  summary: [
    { label: "高优先级", value: "5项", note: "先校对并形成改进动作" },
    { label: "中优先级", value: "16项", note: "进入第二轮优化池" },
    { label: "低优先级", value: "16项", note: "保留记录，暂不展开" },
    { label: "核心判断", value: "资料/标准/等待", note: "不是单纯人员效率问题" },
  ],
  hotIssues: [
    "产品资料可信度不足：幅宽、克重、下架和大货风险未稳定标记。",
    "推荐方案整理反复确认成本、报价和参数，消耗明显。",
    "吊卡/色卡准备等待较长，尤其无库存或定制标签场景。",
    "报价缺历史校对和策略层，容易依赖个人经验。",
    "样品推进里人工时间与客户/供应链等待混在一起，需要重新拆口径。",
  ],
  improvement: [
    "先建立标准话术、必填字段和表单模板。",
    "建立产品资料校验、下架/大货风险标记和推荐前检查。",
    "把等待拆成客户等待、内部等待、供应链等待和系统资料等待。",
    "把报价历史校对、成交价/毛利校对、报价策略形成显性化。",
    "责任边界暂不定死，先区分销售必须做、助理/系统可承接、产品/供应链支持。",
  ],
};

const REPORT_SECTIONS = [
  { id: "overview", title: "01 总览", desc: "LTO 一级流程地图，统一业务主线。" },
  { id: "level2", title: "02 二级流程", desc: "01-07 每个一级节点下挂二级动作。" },
  { id: "controls", title: "03 控制点与交付物", desc: "关键放行点、表单和输出物。" },
  { id: "rules", title: "04 状态与路径规则", desc: "真实业务里的跳转、返回和暂停。" },
  { id: "diagnosis", title: "05 诊断结论", desc: "基于主观反馈形成痛点热力。" },
  { id: "boundary", title: "06 责任边界", desc: "先做边界建议，不急着定组织架构。" },
];

const LEAD_STORAGE_KEY = "lto.leadIntake.records.v1";

let leadRecords = loadLeadRecords();

function loadLeadRecords() {
  try {
    const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.warn("Lead records could not be loaded.", error);
    return [];
  }
}

function saveLeadRecords() {
  try {
    window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(leadRecords));
  } catch (error) {
    console.warn("Lead records could not be saved.", error);
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");
}

function makeLeadId() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const seq = String(leadRecords.length + 1).padStart(3, "0");
  return `LTO-${date}-${seq}`;
}

function getLeadDraft(form) {
  return {
    source: form.elements.leadSource?.value.trim() || "",
    channel: form.elements.channel?.value.trim() || "",
    entryDate: form.elements.entryDate?.value || "",
    leadName: form.elements.leadName?.value.trim() || "",
    companyName: form.elements.companyName?.value.trim() || "",
    country: form.elements.country?.value.trim() || "",
    contactName: form.elements.contactName?.value.trim() || "",
    contactMethod: form.elements.contactMethod?.value.trim() || "",
    initialDemand: form.elements.initialDemand?.value.trim() || "",
    attachmentNote: form.elements.attachmentNote?.value.trim() || "",
    ownerHint: form.elements.ownerHint?.value.trim() || "",
    ownershipStatus: form.elements.ownershipStatus?.value || "待确认",
  };
}

function findDuplicateLead(draft) {
  const company = normalize(draft.companyName);
  const leadName = normalize(draft.leadName);
  const contact = normalize(draft.contactMethod);
  if (!company && !leadName && !contact) return null;

  return leadRecords.find((record) => {
    const sameCompany = company && company === normalize(record.companyName);
    const sameLeadName = leadName && leadName === normalize(record.leadName);
    const sameContact = contact && contact === normalize(record.contactMethod);
    return sameCompany || sameLeadName || sameContact;
  });
}

function evaluateLead(draft) {
  const missing = [];
  const hasIdentity = draft.leadName || draft.companyName || draft.contactName;
  const duplicate = findDuplicateLead(draft);

  if (!draft.source) missing.push("线索来源");
  if (!draft.channel) missing.push("来源渠道");
  if (!hasIdentity) missing.push("客户名称 / 公司 / 联系人至少一项");
  if (!draft.contactMethod) missing.push("联系方式");
  if (!draft.country) missing.push("国家 / 区域");
  if (!draft.initialDemand) missing.push("初步需求 / 沟通背景");

  if (duplicate) {
    return {
      status: "重复线索",
      tone: "warning",
      next: `归并到 ${duplicate.id}，或转交已有归属后关闭本次入池。`,
      missing,
      duplicate,
    };
  }

  if (missing.length) {
    return {
      status: "待补充",
      tone: "danger",
      next: "补齐最小信息后重新判断是否可入池。",
      missing,
      duplicate: null,
    };
  }

  return {
    status: "可入池",
    tone: "success",
    next: "保存后进入客户池，等待分配或认领，并进入 02 客户识别。",
    missing,
    duplicate: null,
  };
}

function getLeadMetrics() {
  const byStatus = leadRecords.reduce((acc, record) => {
    acc[record.status] = (acc[record.status] || 0) + 1;
    return acc;
  }, {});
  return {
    total: leadRecords.length,
    pooled: byStatus["已入池"] || 0,
    pending: byStatus["待补充"] || 0,
    duplicate: byStatus["重复线索"] || 0,
  };
}

function renderLeadTool() {
  if (!leadTool) return;
  const metrics = getLeadMetrics();
  const today = new Date().toISOString().slice(0, 10);
  const rows = leadRecords
    .slice()
    .reverse()
    .map(
      (record) => `
        <tr>
          <td><strong>${escapeHtml(record.id)}</strong><span>${escapeHtml(record.entryDate || record.createdAt)}</span></td>
          <td>${escapeHtml(record.leadName || record.companyName || "未命名线索")}</td>
          <td>${escapeHtml(record.source)}<span>${escapeHtml(record.channel)}</span></td>
          <td>${escapeHtml(record.country || "-")}</td>
          <td>${escapeHtml(record.ownerHint || record.ownershipStatus || "-")}</td>
          <td><span class="lead-status ${record.statusTone}">${escapeHtml(record.status)}</span></td>
          <td>${escapeHtml(record.initialDemand || "-")}</td>
        </tr>
      `
    )
    .join("");

  leadTool.innerHTML = `
    <section class="lead-workbench">
      <div class="lead-command">
        <div>
          <span class="section-kicker">LTO 01 · 线索进入</span>
          <h2>有效线索入池工具</h2>
          <p>把展会、转介绍、WhatsApp、邮件、官网、拜访等触点转成可追踪的线索记录，并完成最小信息校验、重复检查和入池判断。</p>
        </div>
        <div class="lead-metrics" aria-label="线索统计">
          <div><b>${metrics.total}</b><span>总记录</span></div>
          <div><b>${metrics.pooled}</b><span>已入池</span></div>
          <div><b>${metrics.pending}</b><span>待补充</span></div>
          <div><b>${metrics.duplicate}</b><span>重复</span></div>
        </div>
      </div>

      <div class="lead-grid">
        <form id="leadIntakeForm" class="lead-panel lead-form" autocomplete="off">
          <div class="lead-panel-head">
            <div>
              <h3>01.1 线索来源识别与录入</h3>
              <p>先记录可追踪的原始线索，不在这里做复杂销售判断。</p>
            </div>
            <span>Draft</span>
          </div>

          <div class="form-section">
            <h4>来源信息</h4>
            <label>
              <span>线索来源</span>
              <input name="leadSource" type="text" placeholder="例如：2026 上海展会 / 老客户介绍" />
            </label>
            <label>
              <span>来源渠道</span>
              <select name="channel">
                <option value="">选择渠道</option>
                <option>展会</option>
                <option>转介绍</option>
                <option>WhatsApp</option>
                <option>邮件</option>
                <option>官网</option>
                <option>拜访</option>
                <option>市场开发</option>
              </select>
            </label>
            <label>
              <span>进入日期</span>
              <input name="entryDate" type="date" value="${today}" />
            </label>
          </div>

          <div class="form-section">
            <h4>客户基础信息</h4>
            <label>
              <span>线索名称 / 客户名称</span>
              <input name="leadName" type="text" placeholder="客户简称、项目名或沟通对象" />
            </label>
            <label>
              <span>公司名称</span>
              <input name="companyName" type="text" placeholder="公司英文名 / 中文名" />
            </label>
            <label>
              <span>国家 / 区域</span>
              <input name="country" type="text" placeholder="例如：越南 / 美国 / 欧洲" />
            </label>
            <label>
              <span>联系人</span>
              <input name="contactName" type="text" placeholder="联系人姓名" />
            </label>
            <label class="wide">
              <span>联系方式</span>
              <input name="contactMethod" type="text" placeholder="WhatsApp / 邮箱 / 电话 / 社媒链接" />
            </label>
          </div>

          <div class="form-section">
            <h4>初步需求与归属</h4>
            <label class="wide">
              <span>初步需求 / 沟通背景</span>
              <textarea name="initialDemand" rows="4" placeholder="记录用途、品类、图片、数量、价格带、交期或客户说过的关键信息"></textarea>
            </label>
            <label>
              <span>附件 / 样品线索</span>
              <input name="attachmentNote" type="text" placeholder="图片、名片、样布、附件说明" />
            </label>
            <label>
              <span>可能归属</span>
              <input name="ownerHint" type="text" placeholder="销售 / 团队 / 已有客户" />
            </label>
            <label>
              <span>归属状态</span>
              <select name="ownershipStatus">
                <option>待确认</option>
                <option>无冲突</option>
                <option>疑似已有归属</option>
                <option>需负责人确认</option>
              </select>
            </label>
          </div>

          <div class="lead-actions">
            <button class="primary-action" type="submit">保存并判断入池</button>
            <button class="secondary-action" type="button" data-lead-action="sample">填入测试样例</button>
            <button class="secondary-action" type="reset">清空</button>
          </div>
        </form>

        <aside class="lead-panel lead-review">
          <div class="lead-panel-head">
            <div>
              <h3>01.2 / 01.3 校验与判断</h3>
              <p>最小信息、重复线索、客户归属先在这里过一遍。</p>
            </div>
            <span>Gate</span>
          </div>
          <div id="leadValidationPanel" class="validation-panel"></div>
          <div class="gate-checklist">
            <strong>入池检查口径</strong>
            <ul>
              <li>有明确客户来源和来源渠道</li>
              <li>客户名称、公司或联系人至少有一项</li>
              <li>有可继续追踪的联系方式</li>
              <li>有国家 / 区域和初步需求背景</li>
              <li>完成重复线索和归属冲突检查</li>
            </ul>
          </div>
        </aside>
      </div>

      <section class="lead-panel lead-records">
        <div class="lead-panel-head">
          <div>
            <h3>01.4 客户池记录</h3>
            <p>保存后的记录先存放在本机浏览器，后续可以再升级为共享数据库或 CRM 接口。</p>
          </div>
          <button class="secondary-action" type="button" data-lead-action="clear-records">清空测试记录</button>
        </div>
        <div class="lead-table-wrap">
          <table class="lead-table">
            <thead>
              <tr>
                <th>编号 / 日期</th>
                <th>客户</th>
                <th>来源</th>
                <th>区域</th>
                <th>归属</th>
                <th>状态</th>
                <th>需求摘要</th>
              </tr>
            </thead>
            <tbody>
              ${rows || `<tr class="empty-row"><td colspan="7">还没有线索记录。先录入一条测试线索，检查 01 节点是否跑通。</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;

  updateLeadPreview();
}

function updateLeadPreview() {
  const form = document.querySelector("#leadIntakeForm");
  const panel = document.querySelector("#leadValidationPanel");
  if (!form || !panel) return;

  const draft = getLeadDraft(form);
  const evaluation = evaluateLead(draft);
  const missingMarkup = evaluation.missing.length
    ? `<ul>${evaluation.missing.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : "<p>最小信息已满足，可以进入入池判断。</p>";
  const duplicateMarkup = evaluation.duplicate
    ? `<p>发现疑似重复：<strong>${escapeHtml(evaluation.duplicate.id)}</strong> · ${escapeHtml(evaluation.duplicate.leadName || evaluation.duplicate.companyName)}</p>`
    : "<p>当前未发现同名公司、线索名或联系方式重复。</p>";

  panel.innerHTML = `
    <div class="decision-card ${evaluation.tone}">
      <span>当前判断</span>
      <strong>${escapeHtml(evaluation.status)}</strong>
      <p>${escapeHtml(evaluation.next)}</p>
    </div>
    <div class="validation-block">
      <strong>缺失字段</strong>
      ${missingMarkup}
    </div>
    <div class="validation-block">
      <strong>重复检查</strong>
      ${duplicateMarkup}
    </div>
  `;
}

function fillLeadSample() {
  const form = document.querySelector("#leadIntakeForm");
  if (!form) return;
  form.elements.leadSource.value = "2026 上海面料展";
  form.elements.channel.value = "展会";
  form.elements.entryDate.value = new Date().toISOString().slice(0, 10);
  form.elements.leadName.value = "越南运动面料询盘";
  form.elements.companyName.value = "Vina Active Garment";
  form.elements.country.value = "越南";
  form.elements.contactName.value = "Linh";
  form.elements.contactMethod.value = "linh@example.com / WhatsApp +84 900 000 000";
  form.elements.initialDemand.value = "客户寻找 180gsm 弹力针织面料，用于运动上衣，目标价中低档，需要先看色卡和现货方向。";
  form.elements.attachmentNote.value = "展会名片 + 手机拍摄样衣图片";
  form.elements.ownerHint.value = "待销售经理分配";
  form.elements.ownershipStatus.value = "待确认";
  updateLeadPreview();
}

const LTO_WORKSPACE_KEY = "lto.workspace.forms.v1";
const LTO_STAGE_GROUPS = [
  { id: "customer", title: "01-03 客户与需求", desc: "线索入池、客户识别、需求确认", steps: ["01", "02", "03"] },
  { id: "quote", title: "04-05 产品与报价", desc: "产品推荐、面料匹配、报价策略", steps: ["04", "05"] },
  { id: "sample", title: "06-07 样品与订单", desc: "样品推进、订单确认、移交OTC", steps: ["06", "07"] },
];

const CRM_TAG_GROUPS = {
  source: {
    title: "来源 / 渠道",
    tags: ["展会", "老客户转介绍", "WhatsApp", "邮件询盘", "官网询盘", "客户来访", "平台线索", "样品复购"],
  },
  customer: {
    title: "客户分类",
    tags: ["成衣厂", "品牌客户", "贸易商", "代理商", "新客户", "重点客户", "价格敏感", "品质敏感", "交期敏感"],
  },
  requirement: {
    title: "需求判断",
    tags: ["需求清晰", "需求待澄清", "现有面料可匹配", "需要开发新品", "样品先行", "大货风险待评估", "认证/测试要求"],
  },
  quote: {
    title: "报价 / 条款",
    tags: ["历史价可参考", "需成本复核", "需主管审批", "付款风险", "利润偏低", "可让价", "条款待确认"],
  },
  sample: {
    title: "样品 / 质量",
    tags: ["色卡优先", "散剪优先", "需TDS", "需外测", "客户已认可", "大货一致性风险", "颜色风险"],
  },
  order: {
    title: "订单 / 交付",
    tags: ["PO待补", "PI待确认", "资料包完整", "可移交OTC", "交期紧", "分批出货", "回款节点明确"],
  },
  responsibility: {
    title: "责任归因",
    tags: ["销售", "产品", "生产", "品控", "物流", "客户自身", "供应商", "财务", "单证", "系统/ERP"],
  },
  issue: {
    title: "问题类型",
    tags: ["质量异常", "交期异常", "数量/短溢装", "颜色/手感", "包装/唛头", "单证问题", "付款逾期", "沟通误差", "复购机会"],
  },
  action: {
    title: "后续动作",
    tags: ["补资料", "重报价", "重打样", "补货", "折扣/赔付", "催款", "客户回访", "复购开发", "进入复盘"],
  },
};

const CRM_TAG_GROUPS_BY_LTO_STEP = {
  "01": ["source", "customer", "requirement"],
  "02": ["customer", "requirement", "action"],
  "03": ["requirement", "sample", "action"],
  "04": ["requirement", "sample", "quote"],
  "05": ["quote", "responsibility", "action"],
  "06": ["sample", "responsibility", "issue"],
  "07": ["order", "quote", "responsibility"],
};

const CRM_TAG_GROUPS_BY_MODULE = {
  OTC: ["order", "responsibility", "issue", "action"],
  RTR: ["responsibility", "issue", "action", "customer"],
};

const CONTRACT_FIELD_MAP = {
  "02": [
    { field: "终端客户 / End Customer", source: "合同 Section 02", note: "识别真实终端客户和订单链路，可后补。" },
    { field: "下单主体 / 指定主体", source: "合同 Section 02", note: "用于区分谁指定、谁下单。" },
    { field: "付款主体 / 信用归属主体", source: "合同 Section 02", note: "后续授信、账期和付款风险判断的基础。" },
    { field: "收货主体 / 开票对象", source: "合同 Section 02", note: "通常在订单确认或OTC前补齐。" },
  ],
  "05": [
    { field: "贸易条款 / Incoterm", source: "合同 Section 03", note: "报价阶段必须明确成本与风险边界。" },
    { field: "币种 / Currency", source: "合同 Section 03", note: "报价单、PI和合同口径需一致。" },
    { field: "付款节点 / Payment Schedule", source: "合同 Section 03", note: "报价可先形成草案，订单确认时固化。" },
    { field: "目的港 / ETD-ETA / 分批", source: "合同 Section 03", note: "影响运费、交期和风险，先作为后补项。" },
  ],
  "06": [
    { field: "头缸版 / 外测送版 / 船样数量", source: "合同 Section 06", note: "样品到大货前确认样的执行准备。" },
    { field: "测试要求 / TDS / 报告链接", source: "合同 Section 06", note: "样品确认阶段应沉淀，OTC执行时沿用。" },
  ],
  "07": [
    { field: "内部合同号 / 客户PO / PI编号", source: "合同 Section 01", note: "LTO订单确认阶段必须核对。" },
    { field: "行项目 Article / Style / HS Code", source: "合同 Section 05", note: "移交OTC前需要形成可执行明细。" },
    { field: "订单金额 / 计价单位 / 发票品名", source: "合同 Section 05-06", note: "合同、发票和系统导入口径要一致。" },
    { field: "短溢装 / 包装 / 唛头 / 原产地证", source: "合同 Section 06", note: "LTO收集，OTC履约时继续完善。" },
    { field: "实际出货/收款/成本/毛利/复盘", source: "合同 Section 07-08", note: "归入OTC完成后和RTR复盘，不作为LTO必填。" },
  ],
};

const CORE_REQUIRED_FIELDS = {
  "01": ["线索名称 / 客户名称", "国家 / 区域", "联系方式 / 联系渠道", "线索来源", "进入日期", "初步需求一句话", "最小信息结论"],
  "02": ["客户名称", "国家 / 区域", "联系方式", "客户来源线索编号", "客户类型", "客户角色", "采购场景", "目标品类", "客户等级", "跟进策略", "是否进入需求确认"],
  "03": ["客户名称", "开发季节", "目标品类", "数量", "价格带 / 目标价", "认证要求", "测试标准", "客户品质标准", "需求确认结论", "是否进入产品推荐"],
  "04": ["客户名称", "需求编号 / 项目编号", "推荐日期", "推荐方向", "推荐产品清单", "核心产品参数", "报价路径", "是否具备报价基础", "下一步动作"],
  "05": ["客户名称", "报价产品 / 款号", "客户目标价", "报价数量", "币种", "当前成本", "预计交期", "供应可行性", "付款方式", "贸易条款", "报价策略", "报价有效期", "是否可报价", "下一步动作"],
  "06": ["客户名称", "产品 / 款号", "打板 / 散剪类型", "样品编号", "测试结果", "客户是否认可", "大货风险点", "是否可大货", "是否可进入订单确认", "后续动作"],
  "07": ["客户名称", "客户PO号", "PI / 合同编号", "内部订单合同模板", "产品规格", "颜色数量", "价格", "交期", "付款方式", "贸易条款", "收款节点", "样品确认结果", "订单交接资料包", "是否可进入订单交接", "下一步动作"],
};

const LTO_DEMO_PRESET = {
  forms: {
    "01": {
      "线索编号": "LTO-DEMO-20260522-001",
      "线索名称 / 客户名称": "越南运动服面料开发询盘",
      "公司名称": "Vina Active Garment Co., Ltd.",
      "国家 / 区域": "越南 / 胡志明",
      "联系人姓名": "Linh Nguyen",
      "联系方式 / 联系渠道": "WhatsApp +84 900 000 000 / linh@example.com",
      "线索来源": "展会",
      "进入日期": "2026-05-22",
      "初步需求一句话": "客户寻找运动上衣用弹力天丝针织面料，要求柔软、透气、可做 24#、25#、26#、29# 色号，目标价中档。",
      "附件 / 图片 / 样品信息": "报价截图、展会名片、客户样衣照片",
      "最小信息结论": "可继续判断",
      "检查结果": "未发现重复",
      "重复处理建议": "新建",
      "历史归属": "无历史归属",
      "归属确认结果": "无归属",
      "处理结果": "可入池",
      "线索状态": "已入池 / 待分配 / 已认领",
      "下一步动作": "进入 02 客户识别，判断客户类型、采购潜力和跟进策略。",
    },
    "02": {
      "客户名称": "越南运动服面料开发询盘",
      "公司名称": "Vina Active Garment Co., Ltd.",
      "国家 / 区域": "越南 / 胡志明",
      "联系人": "Linh Nguyen",
      "联系方式": "WhatsApp +84 900 000 000 / linh@example.com",
      "客户官网 / 社媒链接": "待补充",
      "客户来源线索编号": "LTO-DEMO-20260522-001",
      "客户类型": "成衣厂",
      "客户角色": "直接采购",
      "判断依据": "客户提供运动上衣样衣照片和面料参数，沟通内容集中在大货可行性、价格、交期和测试要求。",
      "采购场景": "运动服上衣开发，可能用于越南本地成衣厂打样和小批量试单。",
      "目标市场": "越南 / 东南亚运动休闲市场",
      "目标品类": "运动上衣 / 弹力针织面料",
      "预计采购频率": "中",
      "预计订单规模": "试单 300KG，稳定后 1000KG+",
      "价格敏感度": "中",
      "品质要求等级": "中高",
      "合作潜力判断": "需求清晰，有样衣参考，若报价和样品反馈顺利可进入试单。",
      "客户等级": "A 重点跟进",
      "分级依据": "客户需求真实、品类匹配、目标数量具备后续放大空间。",
      "匹配度判断": "高",
      "风险标记": "首次合作，付款和样品确认需前置。",
      "跟进策略": "重点跟进",
      "响应优先级": "高",
      "是否进入需求确认": "是",
      "放行结果": "进入需求确认",
      "放行依据": "客户身份、采购场景、目标品类和初步需求已明确。",
    },
    "03": {
      "客户名称": "越南运动服面料开发询盘",
      "需求来源": "2026 上海面料展后续沟通",
      "开发季节": "2026 Q3",
      "用途 / 场景": "运动上衣 / 轻量训练服",
      "目标品类": "天丝弹力针织面料",
      "目标市场": "越南 / 东南亚",
      "价格带 / 目标价格": "客户希望控制在中档价位，参考净布米价 31.8-32.5 元/米。",
      "成分": "93.5%莱赛尔 6.5%氨纶",
      "克重": "190±5",
      "幅宽": "170CM±5CM",
      "手感": "柔软、垂感好、适合贴身运动服",
      "功能": "透气、弹力、亲肤",
      "颜色": "24#、25#、26#、29#，另关注 2# 黑色",
      "数量": "试单 300KG，后续 1000KG+",
      "交期": "样品 3-5 天，大货 20-25 天，需结合色号确认。",
      "测试标准": "克重、幅宽、缩水、色牢度、起毛起球基础测试",
      "必须确认条件": "成分、幅宽、克重、色号、大货价、净布米价、交期、样品反馈",
      "非必须确认条件": "包装、吊牌、最终测试项目可在订单前补齐",
      "缺口项": "客户最终目标价、付款方式、是否需要第三方测试",
      "需求版本": "V1",
      "需求确认结论": "需求已确认，可进入产品推荐。",
      "是否进入产品推荐": "是",
    },
    "04": {
      "客户名称": "越南运动服面料开发询盘",
      "推荐方向": "现有面料优先，匹配 6359 极品奥地利兰精天丝。",
      "候选产品": "6359 极品奥地利兰精天丝；色号 24#、25#、26#、29#；备选 2# 黑色。",
      "推荐理由": "成分、克重、幅宽和客户运动上衣需求匹配；现有面料库有价格和色号数据。",
      "推荐产品 / 款号": "6359 · 极品奥地利兰精天丝",
      "推荐方案": "先发送报价单和色卡图，客户认可后安排散剪或样品寄送。",
      "吊卡 / 色卡准备": "准备 24#、25#、26#、29# 色卡；如无库存需剪布。",
      "客户方向反馈": "待客户确认颜色与手感方向。",
      "是否具备报价基础": "是",
      "下一步动作": "进入 05 报价，基于现有面料库形成报价策略。",
    },
    "05": {
      "客户名称": "越南运动服面料开发询盘",
      "报价产品 / 款号": "6359 · 极品奥地利兰精天丝",
      "客户目标价": "中档价位，参考净布米价 31.8-32.5 元/米。",
      "报价数量": "试单 300KG / 大货 1000KG+",
      "币种": "RMB",
      "报价版本": "V1",
      "历史报价": "大货价 96.7元/公斤",
      "历史成交价": "净布米价 31.8元/米",
      "历史毛利": "待根据成本核算",
      "历史异常记录": "无历史异常，首次客户需确认付款和交期风险。",
      "历史校对结论": "匹配面料 6359 极品奥地利兰精天丝，品质合格品，色号 24#、25#、26#、29#。",
      "当前成本": "净布价 98.6元/公斤",
      "测试成本": "基础测试待确认",
      "包装成本": "常规包装",
      "物流成本": "按 FOB 上海另计",
      "预计交期": "20-25 天",
      "供应可行性": "可供应",
      "目标毛利": "按公司报价底线核算",
      "最低毛利底线": "待负责人确认",
      "汇率风险": "如转 USD 报价需锁定汇率有效期",
      "付款方式": "TT 30% deposit, 70% before shipment",
      "贸易条款": "FOB Shanghai",
      "是否需要审批": "待判断",
      "报价策略": "参考现有面料库：大货价 96.7元，净布价 98.6元，净布米价 31.8元/米，散剪价 43.5元/米。",
      "谈判空间": "先按标准价输出，若数量达到 1000KG+ 再评估让价。",
      "报价有效期": "7 天",
      "是否可报价": "可报价",
      "下一步动作": "输出报价单并等待客户反馈，认可后进入 06 样品推进。",
    },
    "06": {
      "客户名称": "越南运动服面料开发询盘",
      "产品 / 款号": "6359 · 极品奥地利兰精天丝",
      "打板 / 散剪类型": "散剪",
      "样品编号": "SMP-6359-24-29",
      "样品版本": "V1",
      "样品完成日期": "待安排",
      "品质标准": "成分 93.5%莱赛尔 6.5%氨纶，幅宽 170CM±5CM，克重 190±5。",
      "内部质量评语": "现有数据完整，需确认色卡库存和散剪可行性。",
      "内部质地评语": "适合运动上衣，需客户确认手感和垂感。",
      "手感 / 颜色 / 风格评语": "优先 24#、25#、26#、29#，黑色 2# 可作为备选。",
      "工艺可行性": "可行",
      "测试要求": "克重、幅宽、缩水、色牢度、起毛起球。",
      "测试结果": "待测试或引用现有 TDS。",
      "TDS资料": "待整理",
      "寄样记录": "待寄样",
      "客户外部评语": "待客户反馈。",
      "客户是否认可": "待反馈",
      "大货风险点": "首次合作；色号、付款方式、交期和测试要求需前置确认。",
      "是否可大货": "有条件可大货",
      "放行条件": "客户认可样品且付款条款确认。",
      "是否可进入订单确认": "待补充",
      "后续动作": "寄样并收集客户反馈，通过后进入 07 订单确认。",
    },
    "07": {
      "客户名称": "越南运动服面料开发询盘",
      "产品规格": "6359 极品奥地利兰精天丝；93.5%莱赛尔 6.5%氨纶；170CM±5CM；190±5。",
      "颜色数量": "24#、25#、26#、29#；试单 300KG，后续 1000KG+。",
      "价格": "按 05 报价 V1 执行，报价有效期 7 天。",
      "交期": "20-25 天，按定金和色号确认后计算。",
      "付款方式": "TT 30% deposit, 70% before shipment",
      "贸易条款": "FOB Shanghai",
      "样品确认结果": "待客户反馈",
      "大货一致性确认": "以确认样和色卡为准",
      "PO / PI / 合同核对": "待客户 PO 或 PI 草稿",
      "订单风险检查结果": "付款、交期、测试和色号风险待复核",
      "订单交接资料包": "需求确认单、报价策略、面料数据、样品反馈、PO/PI",
      "是否可进入订单交接": "待补充",
      "后续动作": "客户确认 PO/PI 后移交 OTC：08 订单交接。",
    },
  },
  quote: {
    search: "6359",
    selectedFabricIndex: null,
    fabricDraft: {
      "面料编号": "6359",
      "面料名称": "极品奥地利兰精天丝",
      "成分": "93.5%莱赛尔 6.5%氨纶",
      "幅宽": "170CM±5CM",
      "克重": "190±5",
      "色号": "24#,25#,26#,29#",
      "大货价": "96.7元",
      "净布价": "98.6元",
      "净布米价": "31.8元/米",
      "散剪价": "43.5元/米",
      "量化": "3.1米/公斤",
      "纸筒+空差": "1+0",
      "参考条重": "23公斤/条",
    },
    ocrText: "",
    ocrStatus: "已加载示例面料数据，可继续替换为真实截图。",
  },
};

let ltoWorkspace = loadLtoWorkspace();

function loadLtoWorkspace() {
  try {
    const raw = window.localStorage.getItem(LTO_WORKSPACE_KEY);
    return normalizeLtoWorkspace(raw
      ? JSON.parse(raw)
      : { groupIndex: 0, activeStep: "01", forms: {}, quote: { fabricDraft: {}, search: "", selectedFabricIndex: null, ocrText: "", ocrStatus: "等待上传截图" } });
  } catch (error) {
    console.warn("LTO workspace could not be loaded.", error);
    return normalizeLtoWorkspace({ groupIndex: 0, activeStep: "01", forms: {}, quote: { fabricDraft: {}, search: "", selectedFabricIndex: null, ocrText: "", ocrStatus: "等待上传截图" } });
  }
}

function normalizeLtoWorkspace(workspace) {
  return {
    groupIndex: Number.isInteger(workspace.groupIndex) ? workspace.groupIndex : 0,
    activeStep: workspace.activeStep || "01",
    optionalStep: workspace.optionalStep || "",
    forms: workspace.forms || {},
    quote: {
      fabricDraft: workspace.quote?.fabricDraft || {},
      search: workspace.quote?.search || "",
      selectedFabricIndex: Number.isInteger(workspace.quote?.selectedFabricIndex) ? workspace.quote.selectedFabricIndex : null,
      ocrText: workspace.quote?.ocrText || "",
      ocrStatus: workspace.quote?.ocrStatus || "等待上传截图",
      imagePreview: workspace.quote?.imagePreview || "",
    },
    stepOcr: workspace.stepOcr || {},
    llmPayloads: workspace.llmPayloads || {},
    tags: workspace.tags || {},
    tagNotes: workspace.tagNotes || {},
  };
}

function saveLtoWorkspace() {
  window.localStorage.setItem(LTO_WORKSPACE_KEY, JSON.stringify(ltoWorkspace));
}

let activeTagNoteScope = "";

function getTagWorkspace(scopeId) {
  if (scopeId.startsWith("OTC:")) return otcWorkspace;
  if (scopeId.startsWith("RTR:")) return rtrWorkspace;
  return ltoWorkspace;
}

function saveTagWorkspace(scopeId) {
  if (scopeId.startsWith("OTC:")) saveOtcWorkspace();
  else if (scopeId.startsWith("RTR:")) saveRtrWorkspace();
  else saveLtoWorkspace();
}

function getScopeTags(scopeId) {
  const workspace = getTagWorkspace(scopeId);
  workspace.tags = workspace.tags || {};
  workspace.tags[scopeId] = Array.isArray(workspace.tags[scopeId]) ? workspace.tags[scopeId] : [];
  return workspace.tags[scopeId];
}

function getScopeTagNote(scopeId) {
  const workspace = getTagWorkspace(scopeId);
  workspace.tagNotes = workspace.tagNotes || {};
  return workspace.tagNotes[scopeId] || "";
}

function setScopeTagNote(scopeId, value) {
  const workspace = getTagWorkspace(scopeId);
  workspace.tagNotes = workspace.tagNotes || {};
  workspace.tagNotes[scopeId] = value;
  saveTagWorkspace(scopeId);
}

function toggleScopeTag(scopeId, tag) {
  const tags = getScopeTags(scopeId);
  const index = tags.indexOf(tag);
  if (index >= 0) tags.splice(index, 1);
  else tags.push(tag);
  saveTagWorkspace(scopeId);
}

function renderCrmTagNoteModal(scopeId) {
  if (activeTagNoteScope !== scopeId) return "";
  return `
    <div class="workflow-modal-shell crm-note-shell" role="dialog" aria-modal="true" aria-label="CRM标签说明">
      <div class="workflow-modal-card crm-note-card">
        <div class="workflow-modal-head">
          <div>
            <span>CRM 标签说明</span>
            <h3>补充标签背后的判断依据</h3>
            <p>主页面只保留可选标签，复杂原因写在这里。后续进入CRM时，标签负责分类，说明负责保留上下文。</p>
          </div>
          <button type="button" class="icon-close" data-crm-tag-close aria-label="关闭标签说明">×</button>
        </div>
        <textarea class="crm-note-textarea" rows="8" data-crm-note-input="${escapeHtml(scopeId)}" placeholder="例如：客户因交期缩短要求重新确认大货时间；责任主要在供应商排产延迟，销售需同步客户并给出替代方案。">${escapeHtml(getScopeTagNote(scopeId))}</textarea>
      </div>
    </div>
  `;
}

function renderCrmTagPanel(scopeId, groupKeys, title = "CRM 标签 / 数据分类") {
  const selected = getScopeTags(scopeId);
  const groups = groupKeys.map((key) => CRM_TAG_GROUPS[key]).filter(Boolean);
  return `
    <details class="crm-tag-panel common-collapse">
      <summary>
        <span>${escapeHtml(title)}</span>
        <strong>${selected.length ? `${selected.length} 个已选标签` : "给后续复盘和CRM沉淀打标签"}</strong>
      </summary>
      <div class="crm-tag-body">
        <div class="crm-selected-row">
          <b>已选</b>
          <div>${selected.length ? selected.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("") : "<em>暂未选择标签</em>"}</div>
          <button type="button" class="secondary-action" data-tag-note="${escapeHtml(scopeId)}">标签说明</button>
        </div>
        <div class="crm-tag-groups">
          ${groups
            .map(
              (group) => `
                <section>
                  <h4>${escapeHtml(group.title)}</h4>
                  <div>
                    ${group.tags
                      .map((tag) => {
                        const active = selected.includes(tag);
                        return `<button type="button" class="crm-tag-chip ${active ? "active" : ""}" data-crm-tag="${escapeHtml(tag)}" data-crm-scope="${escapeHtml(scopeId)}">${escapeHtml(tag)}</button>`;
                      })
                      .join("")}
                  </div>
                </section>
              `
            )
            .join("")}
        </div>
      </div>
    </details>
    ${renderCrmTagNoteModal(scopeId)}
  `;
}

function getLtoParent(stepId) {
  return FLOW_NODES.find((node) => node.id === stepId);
}

function getLtoGroup(stepId) {
  return LTO_LEVEL2.find((group) => group.parentId === stepId);
}

function getStepTemplate(stepId) {
  const group = getLtoGroup(stepId);
  if (!group) return null;
  const nodeTemplate = group.nodes.find((node) => node.formTemplate)?.formTemplate;
  const template = nodeTemplate || group.template;
  if (!template) return null;
  return normalizeTemplate(template, stepId);
}

function normalizeTemplate(template, stepId) {
  return {
    title: template.name || template.title || `${stepId} 表单`,
    subtitle: template.purpose || template.subtitle || "",
    sections: (template.sections || []).map((section) => ({
      title: section.title,
      fields: (section.fields || []).map((field) => {
        if (typeof field === "string") {
          const isLong = /备注|说明|需求|背景|摘要|策略|依据|结论|动作|要求|记录|风险|评语/.test(field);
          return { label: field, type: isLong ? "textarea" : "input", placeholder: `填写${field}` };
        }
        return field;
      }),
    })),
  };
}

function getStepValues(stepId) {
  if (!ltoWorkspace.forms[stepId]) ltoWorkspace.forms[stepId] = {};
  return ltoWorkspace.forms[stepId];
}

function getStepOcr(stepId) {
  if (!ltoWorkspace.stepOcr) ltoWorkspace.stepOcr = {};
  if (!ltoWorkspace.stepOcr[stepId]) {
    ltoWorkspace.stepOcr[stepId] = { text: "", status: "等待截图或文字", imagePreview: "" };
  }
  return ltoWorkspace.stepOcr[stepId];
}

function getCurrentStage() {
  return LTO_STAGE_GROUPS[ltoWorkspace.groupIndex] || LTO_STAGE_GROUPS[0];
}

function setActiveStep(stepId) {
  const groupIndex = LTO_STAGE_GROUPS.findIndex((group) => group.steps.includes(stepId));
  if (groupIndex >= 0) ltoWorkspace.groupIndex = groupIndex;
  ltoWorkspace.activeStep = stepId;
  autofillStepFromContext(stepId);
  saveLtoWorkspace();
  renderLeadTool();
}

function advanceLtoStep(direction) {
  const flat = LTO_STAGE_GROUPS.flatMap((group) => group.steps);
  const currentIndex = flat.indexOf(ltoWorkspace.activeStep);
  const nextIndex = Math.max(0, Math.min(flat.length - 1, currentIndex + direction));
  const nextStep = flat[nextIndex];
  if (nextStep === ltoWorkspace.activeStep) return;
  setActiveStep(nextStep);
}

function applyFieldValues(stepId, values) {
  const stepValues = getStepValues(stepId);
  Object.entries(values).forEach(([label, value]) => {
    if (value !== undefined && value !== null && value !== "") stepValues[label] = value;
  });
  saveLtoWorkspace();
}

function applyFieldValuesIfEmpty(stepId, values) {
  const stepValues = getStepValues(stepId);
  Object.entries(values).forEach(([label, value]) => {
    if (value !== undefined && value !== null && value !== "" && !stepValues[label]) stepValues[label] = value;
  });
  saveLtoWorkspace();
}

function pickKnownValue(labels) {
  for (const step of Object.values(ltoWorkspace.forms || {})) {
    for (const label of labels) {
      if (step[label]) return step[label];
    }
  }
  return "";
}

function getBusinessContext() {
  const fabric = { ...(getSelectedFabric() || {}), ...(ltoWorkspace.quote?.fabricDraft || {}) };
  return {
    leadId: pickKnownValue(["线索编号", "客户池编号", "关联线索编号", "客户来源线索编号"]) || "LTO-DEMO-20260522-001",
    customerName: pickKnownValue(["客户名称", "线索名称 / 客户名称", "客户名称 / 公司 / 个人身份", "关联客户 / 线索"]) || "越南运动服面料开发询盘",
    companyName: pickKnownValue(["公司名称"]) || "Vina Active Garment Co., Ltd.",
    country: pickKnownValue(["国家 / 区域"]) || "越南 / 胡志明",
    contact: pickKnownValue(["联系人", "联系人姓名"]) || "Linh Nguyen",
    contactMethod: pickKnownValue(["联系方式", "联系方式 / 联系渠道", "WhatsApp / 邮箱 / 电话"]) || "WhatsApp +84 900 000 000 / linh@example.com",
    source: pickKnownValue(["线索来源", "客户来源", "需求来源"]) || "展会",
    demand: pickKnownValue(["初步需求一句话", "初步需求摘要", "客户初始询盘内容", "需求确认结论"]) || "客户寻找运动上衣用弹力天丝针织面料，关注柔软、透气、弹力和中档价格。",
    targetCategory: pickKnownValue(["目标品类"]) || "运动上衣 / 天丝弹力针织面料",
    targetMarket: pickKnownValue(["目标市场"]) || "越南 / 东南亚",
    targetPrice: pickKnownValue(["价格带 / 目标价格", "客户目标价"]) || "中档价位，参考净布米价 31.8-32.5 元/米。",
    quantity: pickKnownValue(["数量", "报价数量", "预计订单规模"]) || "试单 300KG，稳定后 1000KG+",
    payment: pickKnownValue(["付款方式"]) || "TT 30% deposit, 70% before shipment",
    incoterm: pickKnownValue(["贸易条款"]) || "FOB Shanghai",
    leadTime: pickKnownValue(["交期", "预计交期"]) || "20-25 天",
    customerPo: pickKnownValue(["客户PO号"]) || "",
    contractNo: pickKnownValue(["PI / 合同编号", "内部合同号"]) || "",
    endCustomer: pickKnownValue(["终端客户"]) || "",
    orderingParty: pickKnownValue(["下单主体 / 指定主体"]) || "",
    payingParty: pickKnownValue(["付款主体"]) || "",
    consignee: pickKnownValue(["收货主体"]) || "",
    invoiceTo: pickKnownValue(["开票对象"]) || "",
    destination: pickKnownValue(["交货地点 / 目的港", "送货地"]) || "",
    etdEta: pickKnownValue(["要求ETD / ETA"]) || "",
    totalAmount: pickKnownValue(["订单总金额"]) || "",
    fabric,
    productName: [fabric["面料编号"], fabric["面料名称"]].filter(Boolean).join(" · ") || pickKnownValue(["推荐产品 / 款号", "报价产品 / 款号", "产品 / 款号"]) || "6359 · 极品奥地利兰精天丝",
  };
}

function inferFieldValue(label, stepId) {
  const ctx = getBusinessContext();
  const fabric = ctx.fabric || {};
  if (/线索编号|客户来源线索编号|关联线索编号/.test(label)) return ctx.leadId;
  if (/客户名称|线索名称|关联客户/.test(label) && !/来源/.test(label)) return ctx.customerName;
  if (/公司名称/.test(label)) return ctx.companyName;
  if (/国家|区域/.test(label)) return ctx.country;
  if (/联系人/.test(label)) return ctx.contact;
  if (/联系方式|联系渠道|WhatsApp|邮箱|电话/.test(label)) return ctx.contactMethod;
  if (/线索来源|客户来源|需求来源/.test(label)) return ctx.source;
  if (/目标品类|品类/.test(label)) return ctx.targetCategory;
  if (/目标市场|市场/.test(label)) return ctx.targetMarket;
  if (/初步需求|需求摘要|客户初始询盘|沟通背景/.test(label)) return ctx.demand;
  if (/价格带|目标价格|客户目标价/.test(label)) return ctx.targetPrice;
  if (/数量|报价数量|订单规模/.test(label)) return ctx.quantity;
  if (/付款方式/.test(label)) return ctx.payment;
  if (/贸易条款/.test(label)) return ctx.incoterm;
  if (/预计交期|交期/.test(label)) return ctx.leadTime;
  if (/客户PO号/.test(label)) return ctx.customerPo;
  if (/PI|合同编号|内部合同号/.test(label)) return ctx.contractNo;
  if (/终端客户/.test(label)) return ctx.endCustomer || ctx.customerName;
  if (/下单主体|指定主体/.test(label)) return ctx.orderingParty || ctx.companyName;
  if (/付款主体|信用归属主体/.test(label)) return ctx.payingParty || ctx.companyName;
  if (/收货主体/.test(label)) return ctx.consignee || ctx.companyName;
  if (/开票对象/.test(label)) return ctx.invoiceTo || ctx.companyName;
  if (/交货地点|目的港|送货地/.test(label)) return ctx.destination;
  if (/ETD|ETA/.test(label)) return ctx.etdEta;
  if (/订单总金额/.test(label)) return ctx.totalAmount;
  if (/报价产品|推荐产品|产品 \/ 款号|产品规格|候选产品/.test(label)) return ctx.productName;
  if (/成分/.test(label)) return fabric["成分"];
  if (/幅宽/.test(label)) return fabric["幅宽"];
  if (/克重/.test(label)) return fabric["克重"];
  if (/颜色|色号/.test(label)) return fabric["色号"];
  if (/大货价|历史报价/.test(label)) return fabric["大货价"] || fabric["默认大货价"];
  if (/当前成本|净布价/.test(label)) return fabric["净布价"];
  if (/净布米价|历史成交价/.test(label)) return fabric["净布米价"];
  if (/散剪价/.test(label)) return fabric["散剪价"];
  if (/是否进入需求确认/.test(label)) return stepId === "02" ? "是" : "";
  if (/是否具备报价基础/.test(label)) return stepId === "04" ? "是" : "";
  if (/是否可报价/.test(label)) return stepId === "05" ? "可报价" : "";
  if (/供应可行性/.test(label)) return "可供应";
  if (/下一步动作/.test(label)) return getNextActionSuggestion(stepId);
  return "";
}

function getNextActionSuggestion(stepId) {
  const map = {
    "01": "进入 02 客户识别，判断客户类型、采购潜力和跟进策略。",
    "02": "进入 03 需求确认，补齐面料规格、价格带、数量、交期和测试要求。",
    "03": "进入 04 产品推荐，匹配现有面料或替代方案。",
    "04": "进入 05 报价，基于面料库、历史价格和贸易条款形成报价策略。",
    "05": "输出报价单并等待客户反馈，认可后进入 06 样品推进。",
    "06": "客户认可样品后进入 07 订单确认。",
    "07": "客户确认 PO/PI 后移交 OTC：08 订单交接。",
  };
  return map[stepId] || "";
}

function autofillStepFromContext(stepId, overwrite = false) {
  const template = getStepTemplate(stepId);
  if (!template) return;
  const values = {};
  template.sections.forEach((section) => {
    section.fields.forEach((field) => {
      const inferred = inferFieldValue(field.label, stepId);
      if (inferred) values[field.label] = inferred;
    });
  });
  if (overwrite) applyFieldValues(stepId, values);
  else applyFieldValuesIfEmpty(stepId, values);
}

function applyDemoPreset() {
  ltoWorkspace.forms = JSON.parse(JSON.stringify(LTO_DEMO_PRESET.forms));
  ltoWorkspace.quote = { ...normalizeLtoWorkspace({ quote: LTO_DEMO_PRESET.quote }).quote, ...LTO_DEMO_PRESET.quote };
  ltoWorkspace.groupIndex = 0;
  ltoWorkspace.activeStep = "01";
  ltoWorkspace.optionalStep = "";
  ltoWorkspace.stepOcr = {};
  ltoWorkspace.llmPayloads = {};
  ltoWorkspace.tags = {
    "LTO:01": ["展会", "成衣厂", "需求清晰"],
    "LTO:03": ["现有面料可匹配", "认证/测试要求"],
    "LTO:05": ["历史价可参考", "需成本复核"],
    "LTO:07": ["资料包完整", "可移交OTC"],
  };
  ltoWorkspace.tagNotes = {
    "LTO:05": "示例：报价依据来自现有面料库6359，仍需按客户数量和付款方式复核利润。",
  };
  saveLtoWorkspace();
  renderLeadTool();
}

function clearLtoWorkspace() {
  ltoWorkspace = normalizeLtoWorkspace({ groupIndex: 0, activeStep: "01", forms: {}, quote: { fabricDraft: {}, search: "", selectedFabricIndex: null, ocrText: "", ocrStatus: "等待上传截图" }, stepOcr: {}, llmPayloads: {}, tags: {}, tagNotes: {} });
  saveLtoWorkspace();
  renderLeadTool();
}

function getSelectOptions(field) {
  if (field.options) return field.options;
  if (!field.placeholder || !field.placeholder.includes("/")) return [];
  return field.placeholder.split("/").map((item) => item.trim()).filter(Boolean);
}

function isRequiredWorkflowField(field) {
  return field.requirement === "必需";
}

function isCoreWorkflowField(stepId, field) {
  const coreFields = CORE_REQUIRED_FIELDS[stepId];
  if (!coreFields) return isRequiredWorkflowField(field);
  return coreFields.includes(field.label);
}

function getWorkflowFieldCounts(template, stepId) {
  return (template?.sections || []).reduce(
    (counts, section) => {
      section.fields.forEach((field) => {
        if (isCoreWorkflowField(stepId, field)) counts.required += 1;
        else counts.supplemental += 1;
      });
      return counts;
    },
    { required: 0, supplemental: 0 }
  );
}

function getWorkflowSectionsByMode(template, mode, stepId) {
  return (template?.sections || [])
    .map((section) => ({
      ...section,
      fields: section.fields.filter((field) => (mode === "required" ? isCoreWorkflowField(stepId, field) : !isCoreWorkflowField(stepId, field))),
    }))
    .filter((section) => section.fields.length);
}

function renderWorkflowField(stepId, field) {
  const values = getStepValues(stepId);
  const value = values[field.label] || "";
  const isCore = isCoreWorkflowField(stepId, field);
  const requirementText = isCore ? "核心必填" : field.requirement === "必需" ? "判断项" : field.requirement || "可后补";
  const requirement = `<em class="field-requirement ${isCore ? "required" : "optional"}">${escapeHtml(requirementText)}</em>`;
  const options = getSelectOptions(field);
  const baseAttrs = `data-step-id="${stepId}" data-step-field="${escapeHtml(field.label)}"`;
  const fieldClass = `workflow-field ${field.type === "textarea" ? "wide" : ""} ${isCore ? "required-field" : "supplemental-field"}`;

  if (field.type === "textarea") {
    return `
      <label class="${fieldClass}">
        <span>${escapeHtml(field.label)}${requirement}</span>
        <textarea rows="4" ${baseAttrs} placeholder="${escapeHtml(field.placeholder || "")}">${escapeHtml(value)}</textarea>
      </label>
    `;
  }

  if (field.type === "radio" || (field.type === "select" && options.length)) {
    const selectOptions = options.length ? options : ["是", "否", "待确认"];
    return `
      <label class="${fieldClass}">
        <span>${escapeHtml(field.label)}${requirement}</span>
        <select ${baseAttrs}>
          <option value="">${escapeHtml(field.placeholder || "请选择")}</option>
          ${selectOptions.map((option) => `<option ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  return `
    <label class="${fieldClass}">
      <span>${escapeHtml(field.label)}${requirement}</span>
      <input type="text" ${baseAttrs} value="${escapeHtml(value)}" placeholder="${escapeHtml(field.placeholder || "")}" ${field.type === "auto" ? "readonly" : ""} />
    </label>
  `;
}

function renderWorkflowSections(stepId, sections) {
  if (!sections.length) return `<p class="workflow-empty">本步没有需要直接填写的字段。</p>`;
  return sections
    .map(
      (section) => `
        <section class="workflow-section">
          <h4>${escapeHtml(section.title)}</h4>
          <div class="workflow-field-grid">
            ${section.fields.map((field) => renderWorkflowField(stepId, field)).join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function renderContractMappingPanel(stepId) {
  const mappings = CONTRACT_FIELD_MAP[stepId] || [];
  if (!mappings.length) return "";
  return `
    <section class="contract-map-panel">
      <div>
        <span>Formal Contract Mapping</span>
        <h4>正式订单合同字段归位</h4>
        <p>这些字段来自 formal-order-contract，当前只做对应模块提醒；属于OTC/RTR的内容不放进LTO必填。</p>
      </div>
      <div class="contract-map-list">
        ${mappings
          .map(
            (item) => `
              <article>
                <strong>${escapeHtml(item.field)}</strong>
                <span>${escapeHtml(item.source)}</span>
                <p>${escapeHtml(item.note)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSupplementalModal(stepId, template) {
  if (ltoWorkspace.optionalStep !== stepId) return "";
  const supplementalSections = getWorkflowSectionsByMode(template, "supplemental", stepId);
  const counts = getWorkflowFieldCounts(template, stepId);
  return `
    <div class="workflow-modal-shell" role="dialog" aria-modal="true" aria-label="${stepId} 后补信息">
      <div class="workflow-modal-card">
        <div class="workflow-modal-head">
          <div>
            <span>${stepId} 后补信息</span>
            <h3>先不打扰主流程，需要时再补</h3>
            <p>这里收纳可后补、合同映射、OTC/RTR移交字段。填写后仍会保存到当前步骤。</p>
          </div>
          <button type="button" class="icon-close" data-lto-action="close-supplemental" aria-label="关闭后补信息">×</button>
        </div>
        <div class="modal-counts">
          <span>${counts.required} 个核心字段已放在主表单</span>
          <span>${counts.supplemental} 个判断/后补字段收纳在这里</span>
        </div>
        ${renderContractMappingPanel(stepId)}
        <div class="workflow-form-sections supplemental-sections">
          ${renderWorkflowSections(stepId, supplementalSections)}
        </div>
      </div>
    </div>
  `;
}

function buildLlmTaskPayload(stepId) {
  const parent = getLtoParent(stepId);
  const group = getLtoGroup(stepId);
  const template = getStepTemplate(stepId);
  const requiredFields = getWorkflowSectionsByMode(template, "required", stepId).flatMap((section) => section.fields.map((field) => field.label));
  const supplementalFields = getWorkflowSectionsByMode(template, "supplemental", stepId).flatMap((section) => section.fields.map((field) => field.label));
  return {
    schemaVersion: "lto-llm-task-v0.1",
    module: "LTO",
    stepId,
    stepTitle: parent?.title || "",
    sourceTypes: ["WhatsApp聊天记录", "邮件正文", "客户PO/PI/合同PDF", "报价截图OCR文本"],
    inputText: getStepOcr(stepId).text || "",
    extractionTargets: {
      requiredFields,
      supplementalFields,
    },
    judgmentTargets: {
      controlQuestion: group?.control?.question || "",
      gate: group?.control?.gate || [],
      fail: group?.control?.fail || [],
      states: group?.states || [],
    },
    contractContext: CONTRACT_FIELD_MAP[stepId] || [],
    expectedOutput: {
      fields: "按字段名输出可回填值",
      missingRequired: "列出仍缺失的必填项",
      confidence: "0-1",
      judgment: "给出放行/待补充/风险提示",
      nextAction: "建议下一步动作",
    },
  };
}

function renderLlmInterface(stepId) {
  const payload = ltoWorkspace.llmPayloads?.[stepId];
  return `
    <details class="ai-interface-panel">
      <summary>
        <span>大模型接口预留</span>
        <strong>WhatsApp / 邮件 / PDF 文档识别任务包</strong>
      </summary>
      <p>当前不接外部模型，只生成轻量JSON任务包。后续接入模型时，可直接把截图OCR文本、邮件正文或PDF抽取文本交给模型按本步字段输出。</p>
      <div class="ai-interface-actions">
        <button type="button" class="secondary-action" data-lto-action="build-llm-payload" data-step-id="${stepId}">生成本步任务包</button>
      </div>
      <textarea readonly rows="8" class="llm-payload-preview" placeholder="点击生成本步任务包后，这里会显示可交给大模型的轻量JSON。">${payload ? escapeHtml(JSON.stringify(payload, null, 2)) : ""}</textarea>
    </details>
  `;
}

function renderWorkflowContextPanel(group) {
  return `
    <details class="workflow-context-panel common-collapse">
      <summary>
        <span>流程上下文</span>
        <strong>目标 / 输入 / 输出</strong>
      </summary>
      <div class="workflow-note-grid">
        <article><b>目标</b><p>${escapeHtml(group.goal)}</p></article>
        <article><b>输入</b><p>${escapeHtml(group.input)}</p></article>
        <article><b>输出</b><p>${escapeHtml(group.output)}</p></article>
      </div>
    </details>
  `;
}

function renderWorkflowForm(stepId) {
  const parent = getLtoParent(stepId);
  const group = getLtoGroup(stepId);
  const template = getStepTemplate(stepId);
  if (!parent || !group || !template) return "";
  const counts = getWorkflowFieldCounts(template, stepId);
  const requiredSections = getWorkflowSectionsByMode(template, "required", stepId);
  return `
    <section class="workflow-form-panel">
      <div class="workflow-form-head">
        <div>
          <span>${stepId} · ${escapeHtml(parent.title)}</span>
          <h3>${escapeHtml(template.title)}</h3>
          <p>${escapeHtml(template.subtitle || group.goal)}</p>
        </div>
        <div class="workflow-head-actions">
          <strong>${escapeHtml(group.deliverable)}</strong>
          <button type="button" class="secondary-action" data-lto-action="open-supplemental" data-step-id="${stepId}">后补信息 ${counts.supplemental}</button>
        </div>
      </div>
      <div class="required-focus-strip">
        <strong>当前只显示核心必填</strong>
        <span>${counts.required} 个核心字段优先完成；${counts.supplemental} 个判断、合同和后补字段已收进弹窗。</span>
        <button type="button" class="secondary-action" data-lto-action="open-supplemental" data-step-id="${stepId}">查看后补信息</button>
      </div>
      ${renderWorkflowContextPanel(group)}
      ${renderCrmTagPanel(`LTO:${stepId}`, CRM_TAG_GROUPS_BY_LTO_STEP[stepId] || ["requirement", "action"], `${stepId} CRM标签 / 判断分类`)}
      ${renderStepCaptureModule(stepId)}
      ${stepId === "05" ? renderFabricPricingModule() : ""}
      <div class="workflow-form-sections">
        ${renderWorkflowSections(stepId, requiredSections)}
      </div>
    </section>
    ${renderSupplementalModal(stepId, template)}
  `;
}

function getCaptureGuide(stepId) {
  const template = getStepTemplate(stepId);
  const required = [];
  template?.sections.forEach((section) => {
    section.fields.forEach((field) => {
      if (isCoreWorkflowField(stepId, field)) required.push(field.label);
    });
  });
  const controlFields = getLtoGroup(stepId)?.control?.fields || [];
  const guide = [...required, ...controlFields].filter(Boolean);
  return [...new Set(guide)].slice(0, 16);
}

function renderStepCaptureModule(stepId) {
  const ocr = getStepOcr(stepId);
  const guide = getCaptureGuide(stepId);
  const openAttr = ocr.text || ocr.imagePreview ? " open" : "";
  return `
    <details class="step-capture-module common-collapse"${openAttr}>
      <summary>
        <span>${stepId} 截图识别填写</span>
        <strong>截图 / 邮件 / 聊天记录识别</strong>
      </summary>
      <div class="step-capture-head">
        <div>
          <h4>可粘贴、拖入或上传截图来填写当前表单</h4>
          <p>适合客户聊天记录、邮件、询盘截图、订单草稿、PO/PI 截图。识别后会优先按字段名称抓取，也会按客户、联系方式、面料、价格、交期等通用规则补全。</p>
        </div>
        <button class="secondary-action" type="button" data-lto-action="autofill-step">用前序信息补全本步</button>
      </div>
      <div class="capture-grid">
        <div class="capture-guide">
          <strong>本步骤建议抓取</strong>
          <div>${guide.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
        </div>
        <div class="fabric-dropzone step-dropzone" data-step-dropzone="${stepId}" tabindex="0">
          <input id="stepImageInput-${stepId}" data-step-image-input="${stepId}" type="file" accept="image/*" hidden />
          ${ocr.imagePreview ? `<img src="${ocr.imagePreview}" alt="${stepId} 截图预览" />` : `<p>拖动图片到这里，或复制截图后在此区域粘贴。</p>`}
          <button class="secondary-action" type="button" data-lto-action="choose-step-image" data-step-id="${stepId}">选择截图</button>
        </div>
        <div class="capture-textbox">
          <div class="ocr-status">${escapeHtml(ocr.status)}</div>
          <textarea data-step-ocr-text="${stepId}" rows="7" placeholder="识别文本会显示在这里；也可以直接粘贴客户邮件、聊天记录或订单草稿文字。">${escapeHtml(ocr.text || "")}</textarea>
          <div class="lead-actions">
            <button class="primary-action" type="button" data-lto-action="parse-step-ocr" data-step-id="${stepId}">解析并填写当前表单</button>
            <button class="secondary-action" type="button" data-lto-action="clear-step-ocr" data-step-id="${stepId}">清空识别区</button>
          </div>
        </div>
      </div>
      ${renderLlmInterface(stepId)}
    </details>
  `;
}

function getFabricRows() {
  return Array.isArray(window.FABRIC_PRICE_DATA) ? window.FABRIC_PRICE_DATA : [];
}

function searchFabricRows(query) {
  const q = normalize(query);
  const rows = getFabricRows();
  if (!q) return rows.slice(0, 8).map((row, index) => ({ row, index }));
  return rows
    .map((row, index) => ({ row, index }))
    .filter(({ row }) => {
      const haystack = normalize([row["面料编号"], row["面料名称"], row["成分"], row["色号"], row["品质等级"], row["系列来源"]].join(" "));
      return haystack.includes(q);
    })
    .slice(0, 10);
}

function getSelectedFabric() {
  const index = ltoWorkspace.quote?.selectedFabricIndex;
  return Number.isInteger(index) ? getFabricRows()[index] : null;
}

function renderFabricSummary(row) {
  if (!row) return `<div class="fabric-empty">未选择面料。可以搜索现有面料，也可以手工填写或从报价截图识别。</div>`;
  return `
    <div class="fabric-selected">
      <strong>${escapeHtml(row["面料编号"])} · ${escapeHtml(row["面料名称"])}</strong>
      <div>
        <span>品质：${escapeHtml(row["品质等级"])}</span>
        <span>幅宽：${escapeHtml(row["幅宽"])}</span>
        <span>克重：${escapeHtml(row["克重"])}</span>
        <span>大货价：${escapeHtml(row["大货价"])}</span>
        <span>净布价：${escapeHtml(row["净布价"])}</span>
        <span>净布米价：${escapeHtml(row["净布米价"])}</span>
        <span>散剪价：${escapeHtml(row["散剪价"])}</span>
      </div>
      <p>${escapeHtml(row["成分"])}</p>
    </div>
  `;
}

function renderFabricPricingModule() {
  const quote = ltoWorkspace.quote || (ltoWorkspace.quote = {});
  const selected = getSelectedFabric();
  const results = searchFabricRows(quote.search || "");
  const draft = quote.fabricDraft || {};
  return `
    <section class="pricing-module">
      <div class="pricing-head">
        <div>
          <span>05 报价辅助</span>
          <h3>现有面料数据匹配 / 手工填写 / 截图识别</h3>
          <p>优先从面料库选择现有数据；找不到时允许手工填写；报价截图可拖入、粘贴或上传后识别并回填。</p>
        </div>
        <strong>${getFabricRows().length} 条面料数据</strong>
      </div>

      <div class="pricing-grid">
        <section class="fabric-search-panel">
          <h4>现有面料数据匹配</h4>
          <input class="fabric-search-input" data-lto-quote="search" type="search" value="${escapeHtml(quote.search || "")}" placeholder="搜索面料编号、名称、成分、色号，例如 6359 / 慕斯绒 / 24#" />
          <div class="fabric-results">
            ${results
              .map(
                ({ row, index }) => `
                  <button type="button" data-lto-action="select-fabric" data-fabric-index="${index}">
                    <b>${escapeHtml(row["面料编号"])} · ${escapeHtml(row["面料名称"])}</b>
                    <span>${escapeHtml(row["品质等级"])} / ${escapeHtml(row["色号"])} / 大货价 ${escapeHtml(row["大货价"])}</span>
                  </button>
                `
              )
              .join("")}
          </div>
          ${renderFabricSummary(selected)}
        </section>

        <section class="fabric-manual-panel">
          <h4>手工填写面料数据</h4>
          <div class="manual-fabric-grid">
            ${["面料编号", "面料名称", "成分", "幅宽", "克重", "色号", "大货价", "净布价", "净布米价", "散剪价", "量化", "纸筒+空差", "参考条重"].map(
              (label) => `
                <label class="${label === "成分" ? "wide" : ""}">
                  <span>${label}</span>
                  <input data-lto-fabric-field="${label}" value="${escapeHtml(draft[label] || selected?.[label] || "")}" placeholder="填写${label}" />
                </label>
              `
            ).join("")}
          </div>
          <button class="secondary-action" type="button" data-lto-action="apply-fabric-to-quote">回填到报价表</button>
        </section>

        <section class="fabric-ocr-panel">
          <h4>截图识别</h4>
          <div class="fabric-dropzone" data-lto-dropzone tabindex="0">
            <input id="fabricImageInput" type="file" accept="image/*" hidden />
            ${quote.imagePreview ? `<img src="${quote.imagePreview}" alt="报价截图预览" />` : `<p>拖动图片到这里，或复制截图后在此区域粘贴。</p>`}
            <button class="secondary-action" type="button" data-lto-action="choose-fabric-image">选择图片</button>
          </div>
          <div class="ocr-status">${escapeHtml(quote.ocrStatus || "等待上传截图")}</div>
          <textarea class="ocr-text" data-lto-quote="ocrText" rows="8" placeholder="识别文本会显示在这里，也可以手工粘贴报价截图中的文字。">${escapeHtml(quote.ocrText || "")}</textarea>
          <div class="lead-actions">
            <button class="primary-action" type="button" data-lto-action="parse-ocr-text">解析并回填面料数据</button>
            <button class="secondary-action" type="button" data-lto-action="clear-ocr">清空截图识别</button>
          </div>
        </section>
      </div>
    </section>
  `;
}

function applyFabricToQuote(row = getSelectedFabric()) {
  const draft = ltoWorkspace.quote.fabricDraft || {};
  const source = { ...row, ...draft };
  ltoWorkspace.quote.fabricDraft = source;
  applyFieldValues("05", {
    "报价产品 / 款号": [source["面料编号"], source["面料名称"]].filter(Boolean).join(" · "),
    "历史报价": source["大货价"] || source["默认大货价"],
    "当前成本": source["净布价"] || source["大货价"],
    "历史成交价": source["净布米价"] || source["大货价"],
    "报价策略": `参考现有面料库：大货价 ${source["大货价"] || "-"}，净布价 ${source["净布价"] || "-"}，净布米价 ${source["净布米价"] || "-"}，散剪价 ${source["散剪价"] || "-"}。`,
    "历史校对结论": `匹配面料 ${source["面料编号"] || ""} ${source["面料名称"] || ""}，品质 ${source["品质等级"] || ""}，色号 ${source["色号"] || ""}。`,
  });
}

function parseFabricText(text) {
  const compact = text.replace(/\s+/g, " ");
  const pick = (patterns) => {
    for (const pattern of patterns) {
      const match = compact.match(pattern);
      if (match?.[1]) return match[1].trim();
    }
    return "";
  };
  return {
    "面料编号": pick([/面料编号[:：\s]*([A-Za-z0-9/-]+)/, /编号[:：\s]*([A-Za-z0-9/-]+)/]),
    "面料名称": pick([/品名[:：\s]*([^\s，,]+)/, /面料名称[:：\s]*([^\s，,]+)/]),
    "成分": pick([/成分[:：\s]*([^注意事项]+?)(?:幅宽|克重|色号|$)/, /(\d+\.?\d*%[^幅宽克重]+)/]),
    "幅宽": pick([/幅宽[^0-9]*(\d+\s*CM[^克重\s]*)/i, /(\d{2,3}\s*CM\s*[±+\-]?\s*\d*CM?)/i]),
    "克重": pick([/克重[^0-9]*(\d+\s*[±+\-]?\s*\d*)/, /(\d+\s*[±+\-]\s*\d*)/]),
    "色号": pick([/色号[:：\s]*([0-9#,#，、]+)/, /([0-9]{1,3}#(?:[,，、][0-9]{1,3}#)*)/]),
    "大货价": pick([/大货价[^0-9]*(\d+\.?\d*\s*元?)/, /大货\s*(\d+\.?\d*\s*元?)/]),
    "净布价": pick([/净布KG价[^0-9]*(\d+\.?\d*\s*元?)/, /净布价[^0-9]*(\d+\.?\d*\s*元?)/]),
    "净布米价": pick([/净布米价[^0-9]*(\d+\.?\d*\s*元?\/?米?)/, /参考净布米价[^0-9]*(\d+\.?\d*\s*元?\/?米?)/]),
    "散剪价": pick([/散剪价[^0-9]*(\d+\.?\d*\s*元?\/?米?)/]),
    "量化": pick([/量化[^0-9]*(\d+\.?\d*\s*米?\/公斤)/]),
    "纸筒+空差": pick([/纸筒\+?空差[:：\s]*([0-9+\-.]+)/]),
    "参考条重": pick([/参考条重[^0-9]*(\d+\.?\d*\s*公斤?\/?条?)/]),
  };
}

function applyParsedFabric(text) {
  const parsed = parseFabricText(text);
  ltoWorkspace.quote.selectedFabricIndex = null;
  ltoWorkspace.quote.fabricDraft = { ...(ltoWorkspace.quote.fabricDraft || {}), ...parsed };
  ltoWorkspace.quote.ocrText = text;
  ltoWorkspace.quote.ocrStatus = "已解析截图文字，请检查字段后回填报价表。";
  applyFabricToQuote(parsed);
}

function stripFieldLabel(label) {
  return label
    .replace(/\s*\/\s*/g, "|")
    .replace(/[（(].*?[）)]/g, "")
    .replace(/必需|可后补/g, "")
    .trim();
}

function parseGenericTextForStep(stepId, text) {
  const compact = text.replace(/\s+/g, " ");
  const template = getStepTemplate(stepId);
  const values = {};
  const genericKeys = ["客户名称", "客户", "公司名称", "公司", "国家", "区域", "Country", "Region", "联系方式", "WhatsApp", "邮箱", "Email", "电话", "Tel", "Phone", "联系人", "Contact", "目标品类", "品类", "Product", "Item", "数量", "Qty", "Quantity", "交期", "Lead time", "Delivery", "付款方式", "Payment", "贸易条款", "Incoterms", "Trade terms", "客户目标价", "报价产品", "款号", "客户PO号", "Customer PO", "PI", "合同编号", "内部合同号", "Internal Contract No", "终端客户", "End Customer", "下单主体", "Ordering Party", "付款主体", "Paying Party", "收货主体", "Consignee", "开票对象", "Invoice To", "目的港", "Destination", "ETD", "ETA", "HS Code", "Article No", "Style No"];
  const templateKeys = [];
  template?.sections.forEach((section) => {
    section.fields.forEach((field) => {
      stripFieldLabel(field.label).split("|").filter(Boolean).forEach((part) => templateKeys.push(part));
    });
  });
  const stopKeys = [...new Set([...genericKeys, ...templateKeys])]
    .map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const keyValuePattern = (key) => new RegExp(`${key}\\s*[:：]\\s*(.{1,140}?)(?=\\s*(?:${stopKeys})\\s*[:：]|[;；。\\n]|$)`, "i");
  const cleanCapturedValue = (value) =>
    value
      .trim()
      .replace(/\s+(客户名称|公司名称|国家|区域|联系方式|联系人|目标品类|数量|交期|付款方式|贸易条款|客户目标价|报价产品|客户PO号|合同编号|内部合同号|终端客户|下单主体|付款主体|收货主体|开票对象|目的港|ETD|ETA|HS Code|Article No|Style No)\s*\/?$/i, "")
      .trim();
  const pick = (patterns) => {
    for (const pattern of patterns) {
      const match = compact.match(pattern);
      if (match?.[1]) return cleanCapturedValue(match[1].replace(/[;；。]$/, ""));
    }
    return "";
  };

  template?.sections.forEach((section) => {
    section.fields.forEach((field) => {
      const labelParts = stripFieldLabel(field.label).split("|").filter(Boolean);
      for (const part of labelParts) {
        const escaped = part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const match = compact.match(keyValuePattern(escaped));
        if (match?.[1]) {
          values[field.label] = cleanCapturedValue(match[1]);
          break;
        }
      }
    });
  });

  const universal = {
    "客户名称": pick([keyValuePattern("客户(?:名称)?"), keyValuePattern("Customer")]),
    "公司名称": pick([keyValuePattern("公司(?:名称)?"), keyValuePattern("Company")]),
    "国家 / 区域": pick([keyValuePattern("(?:国家|区域|Country|Region)")]),
    "联系方式": pick([keyValuePattern("(?:WhatsApp|邮箱|Email|电话|Tel|Phone)")]),
    "联系人": pick([keyValuePattern("(?:联系人|Contact)")]),
    "目标品类": pick([keyValuePattern("(?:品类|Product|Item)")]),
    "数量": pick([keyValuePattern("(?:数量|Qty|Quantity)")]),
    "交期": pick([keyValuePattern("(?:交期|Lead time|Delivery)")]),
    "付款方式": pick([keyValuePattern("(?:付款方式|Payment)")]),
    "贸易条款": pick([keyValuePattern("(?:贸易条款|Incoterms?|Trade terms?)"), /\b(EXW|FOB|CIF|CFR|DAP|DDP)\b/i]),
    "客户PO号": pick([keyValuePattern("(?:客户PO号|Customer PO(?: No)?)")]),
    "PI / 合同编号": pick([keyValuePattern("(?:PI|合同编号|Contract No)")]),
    "内部合同号": pick([keyValuePattern("(?:内部合同号|Internal Contract No)")]),
    "终端客户": pick([keyValuePattern("(?:终端客户|End Customer)")]),
    "下单主体 / 指定主体": pick([keyValuePattern("(?:下单主体|指定主体|Ordering Party|Nominating Party)")]),
    "付款主体": pick([keyValuePattern("(?:付款主体|Paying Party)")]),
    "收货主体": pick([keyValuePattern("(?:收货主体|Consignee|Ship To)")]),
    "开票对象": pick([keyValuePattern("(?:开票对象|Invoice To)")]),
    "交货地点 / 目的港": pick([keyValuePattern("(?:交货地点|目的港|Destination|Delivery Place)")]),
    "要求ETD / ETA": pick([keyValuePattern("(?:要求ETD\\s*/\\s*ETA|Required ETD\\s*/\\s*ETA|ETD|ETA)")]),
    "HS Code": pick([keyValuePattern("HS Code")]),
    "Article No.": pick([keyValuePattern("Article No\\.?")]),
    "Style No.": pick([keyValuePattern("Style No\\.?")]),
  };

  Object.entries(universal).forEach(([canonical, value]) => {
    if (!value) return;
    template?.sections.forEach((section) => {
      section.fields.forEach((field) => {
        if (field.label.includes(canonical) && !values[field.label]) values[field.label] = value;
      });
    });
  });

  const fabricParsed = parseFabricText(text);
  Object.entries(fabricParsed).forEach(([label, value]) => {
    if (!value) return;
    template?.sections.forEach((section) => {
      section.fields.forEach((field) => {
        if (field.label.includes(label) && !values[field.label]) values[field.label] = value;
      });
    });
  });

  return values;
}

function applyStepOcrText(stepId, text) {
  const parsed = parseGenericTextForStep(stepId, text);
  const inherited = {};
  getStepTemplate(stepId)?.sections.forEach((section) => {
    section.fields.forEach((field) => {
      const value = inferFieldValue(field.label, stepId);
      if (value) inherited[field.label] = value;
    });
  });
  applyFieldValues(stepId, { ...inherited, ...parsed });
  const ocr = getStepOcr(stepId);
  ocr.text = text;
  ocr.status = Object.keys(parsed).length
    ? `已解析 ${Object.keys(parsed).length} 个字段，并结合前序信息补全。`
    : "未识别到明确字段，已用前序信息做一次补全。";
  saveLtoWorkspace();
}

function loadImagePreview(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ensureTesseract() {
  return new Promise((resolve, reject) => {
    if (window.Tesseract) return resolve(window.Tesseract);
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    script.onload = () => resolve(window.Tesseract);
    script.onerror = () => reject(new Error("OCR 引擎加载失败"));
    document.head.appendChild(script);
  });
}

async function recognizeFabricImage(file) {
  if (!file) return;
  ltoWorkspace.quote.imagePreview = await loadImagePreview(file);
  ltoWorkspace.quote.ocrStatus = "正在加载 OCR 引擎并识别图片...";
  saveLtoWorkspace();
  renderLeadTool();

  try {
    const Tesseract = await ensureTesseract();
    const result = await Tesseract.recognize(file, "chi_sim+eng");
    const text = result?.data?.text || "";
    ltoWorkspace.quote.ocrText = text;
    applyParsedFabric(text);
  } catch (error) {
    ltoWorkspace.quote.ocrStatus = "OCR 未成功加载或识别失败。可以先把截图文字粘贴到文本框，再点击解析。";
    console.warn(error);
  }
  saveLtoWorkspace();
  renderLeadTool();
}

async function recognizeStepImage(stepId, file) {
  if (!file) return;
  const ocr = getStepOcr(stepId);
  ocr.imagePreview = await loadImagePreview(file);
  ocr.status = "正在加载 OCR 引擎并识别图片...";
  saveLtoWorkspace();
  renderLeadTool();

  try {
    const Tesseract = await ensureTesseract();
    const result = await Tesseract.recognize(file, "chi_sim+eng");
    const text = result?.data?.text || "";
    applyStepOcrText(stepId, text);
  } catch (error) {
    ocr.status = "OCR 未成功加载或识别失败。可以先把截图文字粘贴到文本框，再点击解析。";
    console.warn(error);
  }
  saveLtoWorkspace();
  renderLeadTool();
}

const OTC_STORAGE_KEY = "lto.otc.workspace.v1";
const OTC_ERP_BLUEPRINT = [
  { key: "orders", name: "订单主数据", source: "ERP 销售订单 / 合同", target: "08 订单交接", status: "待接入" },
  { key: "production", name: "生产进度", source: "ERP 生产工单 / 工序", target: "09 生产跟进", status: "待接入" },
  { key: "quality", name: "质量检验", source: "ERP QC / 检验报告", target: "10 品质确认", status: "待接入" },
  { key: "shipment", name: "出货单证", source: "ERP 出货 / 物流 / 单证", target: "11 出货交付", status: "待接入" },
  { key: "ar", name: "应收回款", source: "ERP 财务 / AR", target: "12 收款", status: "待接入" },
];

const OTC_STAGES = [
  {
    id: "08",
    title: "订单交接",
    short: "交接",
    erp: "Sales Order",
    color: "#0f8f83",
    fields: ["内部合同号", "客户PO号", "订单资料包", "订单短溢装", "唛头信息", "发票品名"],
  },
  {
    id: "09",
    title: "生产跟进",
    short: "生产",
    erp: "Production Order",
    color: "#2f73ff",
    fields: ["生产工单号", "当前工序", "计划开工", "计划完工", "生产进度", "生产异常"],
  },
  {
    id: "10",
    title: "品质确认",
    short: "质检",
    erp: "Quality Inspection",
    color: "#a855f7",
    fields: ["检验状态", "质量问题", "测试报告", "放行结论", "返工记录", "客户确认"],
  },
  {
    id: "11",
    title: "出货交付",
    short: "出货",
    erp: "Shipment",
    color: "#f59e0b",
    fields: ["订舱号", "装运港", "目的港", "ETD / ETA", "单证状态", "客户收货确认"],
  },
  {
    id: "12",
    title: "收款",
    short: "收款",
    erp: "Accounts Receivable",
    color: "#ef4444",
    fields: ["收款节点", "已收金额", "应收余额", "账期天数", "逾期风险", "催款记录"],
  },
];

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
}

function loadOtcWorkspace() {
  try {
    const raw = window.localStorage.getItem(OTC_STORAGE_KEY);
    return raw ? normalizeOtcWorkspace(JSON.parse(raw)) : normalizeOtcWorkspace({});
  } catch (error) {
    console.warn("OTC workspace could not be loaded.", error);
    return normalizeOtcWorkspace({});
  }
}

function normalizeOtcWorkspace(workspace) {
  return {
    activeOrderId: workspace.activeOrderId || "",
    records: Array.isArray(workspace.records) ? workspace.records : [],
    erpConfig: {
      mode: workspace.erpConfig?.mode || "未接入",
      endpoint: workspace.erpConfig?.endpoint || "",
      syncFrequency: workspace.erpConfig?.syncFrequency || "手动同步",
      lastSync: workspace.erpConfig?.lastSync || "",
    },
    tags: workspace.tags || {},
    tagNotes: workspace.tagNotes || {},
  };
}

let otcWorkspace = loadOtcWorkspace();

function saveOtcWorkspace() {
  window.localStorage.setItem(OTC_STORAGE_KEY, JSON.stringify(otcWorkspace));
}

function getLtoHandoverSnapshot() {
  const ctx = getBusinessContext();
  const step07 = ltoWorkspace.forms?.["07"] || {};
  const step05 = ltoWorkspace.forms?.["05"] || {};
  return {
    contractNo: step07["内部合同号"] || step07["PI / 合同编号"] || ctx.contractNo || `IOC-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-001`,
    poNo: step07["客户PO号"] || ctx.customerPo || "PO 待补",
    customerName: step07["客户名称"] || ctx.customerName,
    companyName: ctx.companyName,
    product: step07["产品规格"] || step07["产品 / 款号"] || step05["报价产品 / 款号"] || ctx.productName,
    colorsQty: step07["颜色数量"] || ctx.quantity,
    price: step07["价格"] || step05["客户目标价"] || ctx.targetPrice,
    deliveryDate: step07["交期"] || step05["预计交期"] || ctx.leadTime,
    payment: step07["付款方式"] || step05["付款方式"] || ctx.payment,
    incoterm: step07["贸易条款"] || step05["贸易条款"] || ctx.incoterm,
    package: step07["订单交接资料包"] || "PO / PI / 合同 / 规格 / 颜色数量 / 样品确认 / 报价记录",
    risk: [step07["交期风险"], step07["质量风险"], step07["付款风险"], step07["利润风险"]].filter(Boolean).join(" / ") || "待OTC复核",
  };
}

function createOtcRecordFromLto() {
  const snap = getLtoHandoverSnapshot();
  const today = new Date().toISOString().slice(0, 10);
  const id = snap.contractNo || `OTC-${Date.now()}`;
  const existing = otcWorkspace.records.find((record) => record.id === id);
  const record = {
    id,
    customerName: snap.customerName,
    companyName: snap.companyName,
    poNo: snap.poNo,
    product: snap.product,
    colorsQty: snap.colorsQty,
    price: snap.price,
    payment: snap.payment,
    incoterm: snap.incoterm,
    package: snap.package,
    risk: snap.risk,
    owner: "OTC待分配",
    startDate: today,
    dueDate: addDays(today, 35),
    currentStage: "08",
    health: "正常",
    progress: 18,
    arAmount: "",
    erpOrderNo: "",
    note: "由LTO 07订单确认资料包生成，等待OTC接收。",
    stageStatus: {
      "08": "待接收",
      "09": "未开始",
      "10": "未开始",
      "11": "未开始",
      "12": "未开始",
    },
    stageDates: {
      "08": { start: today, end: addDays(today, 2), progress: 35 },
      "09": { start: addDays(today, 2), end: addDays(today, 22), progress: 0 },
      "10": { start: addDays(today, 15), end: addDays(today, 25), progress: 0 },
      "11": { start: addDays(today, 25), end: addDays(today, 32), progress: 0 },
      "12": { start: addDays(today, 1), end: addDays(today, 45), progress: 0 },
    },
  };
  if (existing) Object.assign(existing, record);
  else otcWorkspace.records.unshift(record);
  otcWorkspace.activeOrderId = id;
  otcWorkspace.tags = otcWorkspace.tags || {};
  if (!otcWorkspace.tags[`OTC:${id}`]) otcWorkspace.tags[`OTC:${id}`] = ["可移交OTC", "资料包完整"];
  saveOtcWorkspace();
}

function applyOtcDemo() {
  createOtcRecordFromLto();
  const record = otcWorkspace.records.find((item) => item.id === otcWorkspace.activeOrderId);
  if (!record) return;
  record.erpOrderNo = "ERP-SO-2026-0523-001";
  record.owner = "OTC跟单 / 生产协同";
  record.currentStage = "09";
  record.health = "关注";
  record.progress = 42;
  record.arAmount = "USD 10,905";
  record.stageStatus = {
    "08": "已接收",
    "09": "生产中",
    "10": "待首检",
    "11": "待订舱",
    "12": "待船款",
  };
  record.note = "模拟ERP同步：生产已开工，质检等待首检，船款节点需在出货前提醒。";
  otcWorkspace.tags = otcWorkspace.tags || {};
  otcWorkspace.tags[`OTC:${record.id}`] = ["生产", "品控", "交期紧", "回款节点明确"];
  otcWorkspace.tagNotes = otcWorkspace.tagNotes || {};
  otcWorkspace.tagNotes[`OTC:${record.id}`] = "示例：当前订单进入生产阶段，重点关注首检和出货前收款节点。";
  saveOtcWorkspace();
}

function getActiveOtcRecord() {
  return otcWorkspace.records.find((record) => record.id === otcWorkspace.activeOrderId) || otcWorkspace.records[0] || null;
}

function getOtcMetrics() {
  const records = otcWorkspace.records;
  const active = records.filter((record) => !["已完成", "关闭"].includes(record.stageStatus?.["12"])).length;
  const risk = records.filter((record) => /高|风险|关注|逾期/.test([record.health, record.risk, record.stageStatus?.["12"]].join(" "))).length;
  const avgProgress = records.length ? Math.round(records.reduce((sum, record) => sum + Number(record.progress || 0), 0) / records.length) : 0;
  const erpLinked = records.filter((record) => record.erpOrderNo).length;
  return { total: records.length, active, risk, avgProgress, erpLinked };
}

function renderOtcHandover(record) {
  const snap = getLtoHandoverSnapshot();
  return `
    <section class="otc-panel otc-handover-panel">
      <div class="otc-panel-head">
        <div>
          <span>From LTO</span>
          <h3>LTO 订单交接包</h3>
          <p>07确认的客户、订单、价格、交期、付款和风险信息，会作为OTC的第一张执行卡。</p>
        </div>
        <button class="primary-action" type="button" data-otc-action="receive-lto">从 LTO 接收订单</button>
      </div>
      <div class="otc-handover-grid">
        ${[
          ["客户", snap.customerName],
          ["PO / 合同", `${snap.poNo} / ${snap.contractNo}`],
          ["产品", snap.product],
          ["颜色数量", snap.colorsQty],
          ["价格", snap.price],
          ["付款 / 条款", `${snap.payment} / ${snap.incoterm}`],
          ["交期", snap.deliveryDate],
          ["风险", snap.risk],
        ]
          .map(([label, value]) => `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "待补")}</strong></article>`)
          .join("")}
      </div>
      ${record ? `<p class="otc-inline-note">当前OTC订单：${escapeHtml(record.id)} · ${escapeHtml(record.currentStage)} ${escapeHtml(OTC_STAGES.find((stage) => stage.id === record.currentStage)?.title || "")}</p>` : ""}
    </section>
  `;
}

function renderErpGateway() {
  return `
    <details class="otc-panel erp-gateway">
      <summary>
        <span>ERP Gateway</span>
        <strong>ERP 接入口准备</strong>
      </summary>
      <p>当前不连接真实ERP，只保留轻量接入层：后续拿到权限后，把订单、生产、质检、出货和应收字段映射到这里即可驱动看板与甘特图。</p>
      <div class="erp-map-grid">
        ${OTC_ERP_BLUEPRINT.map(
          (item) => `
            <article>
              <b>${escapeHtml(item.name)}</b>
              <span>${escapeHtml(item.source)} → ${escapeHtml(item.target)}</span>
              <em>${escapeHtml(item.status)}</em>
            </article>
          `
        ).join("")}
      </div>
      <div class="erp-config-grid">
        <label>
          <span>接入模式</span>
          <input data-otc-config="mode" value="${escapeHtml(otcWorkspace.erpConfig.mode)}" placeholder="未接入 / API / CSV / Webhook" />
        </label>
        <label>
          <span>ERP API / 文件入口</span>
          <input data-otc-config="endpoint" value="${escapeHtml(otcWorkspace.erpConfig.endpoint)}" placeholder="后续填写 API 地址或导入文件规则" />
        </label>
        <label>
          <span>同步频率</span>
          <input data-otc-config="syncFrequency" value="${escapeHtml(otcWorkspace.erpConfig.syncFrequency)}" placeholder="手动同步 / 每日 / 实时" />
        </label>
      </div>
    </details>
  `;
}

function renderOtcKpis(metrics) {
  return `
    <section class="otc-kpi-grid">
      <article><span>OTC订单</span><strong>${metrics.total}</strong><p>来自LTO交接或手工录入</p></article>
      <article><span>进行中</span><strong>${metrics.active}</strong><p>未完成收款关闭</p></article>
      <article><span>风险关注</span><strong>${metrics.risk}</strong><p>交期、质量、付款或利润风险</p></article>
      <article><span>平均进度</span><strong>${metrics.avgProgress}%</strong><p>按订单执行进度估算</p></article>
      <article><span>ERP已关联</span><strong>${metrics.erpLinked}</strong><p>已有ERP订单号</p></article>
    </section>
  `;
}

function renderOtcKanban() {
  const records = otcWorkspace.records;
  return `
    <section class="otc-panel">
      <div class="otc-panel-head">
        <div>
          <span>Kanban</span>
          <h3>订单执行看板</h3>
          <p>先用本地录入驱动，后续由ERP状态自动更新09-12。</p>
        </div>
      </div>
      <div class="otc-kanban">
        ${OTC_STAGES.map((stage) => {
          const stageRecords = records.filter((record) => record.currentStage === stage.id || record.stageStatus?.[stage.id]?.includes("中") || record.stageStatus?.[stage.id]?.includes("待"));
          return `
            <section class="otc-kanban-column" style="--stage-color:${stage.color}">
              <h4>${stage.id} ${escapeHtml(stage.short)}<span>${stageRecords.length}</span></h4>
              ${stageRecords.length
                ? stageRecords
                    .map(
                      (record) => `
                        <button type="button" class="otc-order-card ${record.id === otcWorkspace.activeOrderId ? "active" : ""}" data-otc-action="select-order" data-order-id="${escapeHtml(record.id)}">
                          <strong>${escapeHtml(record.customerName)}</strong>
                          <span>${escapeHtml(record.product || record.poNo)}</span>
                          <em>${escapeHtml(record.stageStatus?.[stage.id] || "待同步")}</em>
                        </button>
                      `
                    )
                    .join("")
                : `<p class="otc-empty">暂无订单</p>`}
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderOtcGantt(record) {
  if (!record) {
    return `<section class="otc-panel"><h3>甘特图</h3><p class="otc-empty">先从LTO接收订单或载入OTC示例。</p></section>`;
  }
  const base = new Date(record.startDate || new Date().toISOString().slice(0, 10)).getTime();
  const totalDays = Math.max(1, Math.round((new Date(record.dueDate || addDays(record.startDate, 40)).getTime() - base) / 86400000));
  return `
    <section class="otc-panel">
      <div class="otc-panel-head">
        <div>
          <span>Gantt</span>
          <h3>订单甘特图</h3>
          <p>${escapeHtml(record.id)} · ${escapeHtml(record.customerName)} · ${escapeHtml(record.startDate)} 到 ${escapeHtml(record.dueDate)}</p>
        </div>
      </div>
      <div class="otc-gantt">
        ${OTC_STAGES.map((stage) => {
          const dates = record.stageDates?.[stage.id] || {};
          const startOffset = Math.max(0, Math.round((new Date(dates.start || record.startDate).getTime() - base) / 86400000));
          const duration = Math.max(2, Math.round((new Date(dates.end || record.dueDate).getTime() - new Date(dates.start || record.startDate).getTime()) / 86400000));
          const left = Math.min(92, Math.round((startOffset / totalDays) * 100));
          const width = Math.max(8, Math.min(100 - left, Math.round((duration / totalDays) * 100)));
          const progress = Math.max(0, Math.min(100, Number(dates.progress || (record.currentStage === stage.id ? record.progress : 0))));
          return `
            <div class="gantt-row">
              <div class="gantt-label">${stage.id} ${escapeHtml(stage.title)}</div>
              <div class="gantt-track">
                <span class="gantt-bar" style="left:${left}%;width:${width}%;--stage-color:${stage.color}">
                  <i style="width:${progress}%"></i>
                  <b>${escapeHtml(record.stageStatus?.[stage.id] || "待同步")}</b>
                </span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderOtcEntryForm(record) {
  if (!record) return "";
  return `
    <section class="otc-panel otc-entry-panel">
      <div class="otc-panel-head">
        <div>
          <span>Data Entry</span>
          <h3>OTC 数据录入</h3>
          <p>现在先手工录入关键状态，未来由ERP同步替代大部分字段。</p>
        </div>
      </div>
      <div class="otc-entry-grid">
        ${[
          ["erpOrderNo", "ERP订单号", "ERP-SO-..."],
          ["owner", "OTC负责人", "跟单 / 生产 / 财务"],
          ["currentStage", "当前阶段", "08 / 09 / 10 / 11 / 12"],
          ["health", "健康状态", "正常 / 关注 / 高风险"],
          ["progress", "总进度%", "0-100"],
          ["arAmount", "应收/账期风险", "如 USD 10,905 / 30 Days"],
          ["dueDate", "总交付截止", "YYYY-MM-DD"],
        ]
          .map(
            ([key, label, placeholder]) => `
              <label>
                <span>${escapeHtml(label)}</span>
                <input data-otc-record="${escapeHtml(key)}" value="${escapeHtml(record[key] || "")}" placeholder="${escapeHtml(placeholder)}" />
              </label>
            `
          )
          .join("")}
        <label class="wide">
          <span>执行备注 / ERP同步摘要</span>
          <textarea data-otc-record="note" rows="4" placeholder="记录生产、质检、出货、收款的最新状态">${escapeHtml(record.note || "")}</textarea>
        </label>
      </div>
      <div class="otc-stage-status-grid">
        ${OTC_STAGES.map(
          (stage) => `
            <label>
              <span>${stage.id} ${escapeHtml(stage.short)}状态</span>
              <input data-otc-stage-status="${stage.id}" value="${escapeHtml(record.stageStatus?.[stage.id] || "")}" placeholder="${escapeHtml(stage.fields.join(' / '))}" />
            </label>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function renderOtcTool() {
  if (!otcTool) return;
  const record = getActiveOtcRecord();
  const metrics = getOtcMetrics();
  otcTool.innerHTML = `
    <section class="otc-workspace">
      <div class="lead-command otc-command">
        <div>
          <span class="section-kicker">OTC Control Tower</span>
          <h2>OTC 订单到收款工作台</h2>
          <p>承接LTO订单确认结果，用看板和甘特图管理订单交接、生产、质检、出货和收款。ERP未接入前先用本地表单模拟，后续可替换为ERP同步。</p>
          <div class="workspace-actions">
            <button class="primary-action" type="button" data-otc-action="receive-lto">从 LTO 接收订单</button>
            <button class="secondary-action" type="button" data-otc-action="demo">载入 OTC 示例</button>
            <button class="secondary-action" type="button" data-otc-action="clear">清空 OTC</button>
          </div>
        </div>
        <div class="lead-metrics" aria-label="OTC 指标">
          <div><b>${metrics.total}</b><span>订单</span></div>
          <div><b>${metrics.active}</b><span>进行中</span></div>
          <div><b>${metrics.risk}</b><span>风险</span></div>
          <div><b>${metrics.avgProgress}%</b><span>平均进度</span></div>
        </div>
      </div>
      ${renderOtcHandover(record)}
      ${renderErpGateway()}
      ${renderOtcKpis(metrics)}
      ${renderCrmTagPanel(`OTC:${record?.id || "draft"}`, CRM_TAG_GROUPS_BY_MODULE.OTC, "OTC CRM标签 / 执行归因")}
      ${renderOtcKanban()}
      ${renderOtcGantt(record)}
      ${renderOtcEntryForm(record)}
    </section>
  `;
}

const RTR_STORAGE_KEY = "lto.rtr.workspace.v1";
const RTR_STATUS_COLUMNS = [
  { id: "new", title: "新反馈", color: "#2f73ff" },
  { id: "handling", title: "处理中", color: "#f59e0b" },
  { id: "confirming", title: "待客户确认", color: "#a855f7" },
  { id: "closed", title: "已关闭", color: "#0f8f83" },
  { id: "reorder", title: "复购开发", color: "#ef4444" },
];
const RTR_SCORE_ITEMS = [
  ["customerValue", "客户价值"],
  ["productFit", "产品匹配"],
  ["supplyPerformance", "供应链表现"],
  ["qualityPerformance", "品质稳定性"],
  ["profitPerformance", "利润表现"],
  ["paymentPerformance", "回款表现"],
];

function loadRtrWorkspace() {
  try {
    const raw = window.localStorage.getItem(RTR_STORAGE_KEY);
    return raw ? normalizeRtrWorkspace(JSON.parse(raw)) : normalizeRtrWorkspace({});
  } catch (error) {
    console.warn("RTR workspace could not be loaded.", error);
    return normalizeRtrWorkspace({});
  }
}

function normalizeRtrWorkspace(workspace) {
  return {
    activeCaseId: workspace.activeCaseId || "",
    cases: Array.isArray(workspace.cases) ? workspace.cases : [],
    reorderDraft: workspace.reorderDraft || "",
    tags: workspace.tags || {},
    tagNotes: workspace.tagNotes || {},
  };
}

let rtrWorkspace = loadRtrWorkspace();

function saveRtrWorkspace() {
  window.localStorage.setItem(RTR_STORAGE_KEY, JSON.stringify(rtrWorkspace));
}

function getActiveRtrCase() {
  return rtrWorkspace.cases.find((item) => item.id === rtrWorkspace.activeCaseId) || rtrWorkspace.cases[0] || null;
}

function createRtrCaseFromOtc() {
  const otc = getActiveOtcRecord();
  const snap = getLtoHandoverSnapshot();
  const today = new Date().toISOString().slice(0, 10);
  const sourceId = otc?.id || snap.contractNo || `LTO-${Date.now()}`;
  const id = `RTR-${sourceId}`;
  const existing = rtrWorkspace.cases.find((item) => item.id === id);
  const record = {
    id,
    sourceOrderId: sourceId,
    customerName: otc?.customerName || snap.customerName,
    product: otc?.product || snap.product,
    owner: "销售 / 跟单 / 品控联合复盘",
    status: "new",
    eventType: "售后反馈 / 复购判断",
    summary: "从OTC订单生成复盘任务，先记录客户反馈、执行结果、责任归因和复购机会。",
    customerFeedback: "",
    rootCause: "",
    actionPlan: "",
    reorderSignal: "待判断",
    createdAt: today,
    closedAt: "",
    score: {
      customerValue: 4,
      productFit: 4,
      supplyPerformance: 3,
      qualityPerformance: 3,
      profitPerformance: 3,
      paymentPerformance: 4,
    },
  };
  if (existing) Object.assign(existing, record);
  else rtrWorkspace.cases.unshift(record);
  rtrWorkspace.activeCaseId = id;
  rtrWorkspace.tags = rtrWorkspace.tags || {};
  if (!rtrWorkspace.tags[`RTR:${id}`]) rtrWorkspace.tags[`RTR:${id}`] = ["客户回访", "进入复盘"];
  saveRtrWorkspace();
}

function applyRtrDemo() {
  createRtrCaseFromOtc();
  const record = getActiveRtrCase();
  if (!record) return;
  record.status = "handling";
  record.eventType = "交期反馈 + 复购机会";
  record.customerFeedback = "客户认可面料手感和颜色，但希望下次订单交期更稳定，并要求提前确认色卡库存。";
  record.rootCause = "首单阶段色卡和散剪准备占用时间，生产排期确认偏晚；责任涉及销售前置确认、产品资料准备和供应商排产反馈。";
  record.actionPlan = "建立色卡库存提醒；报价时同步交期风险；下次复购前先确认供应商排期和付款节点。";
  record.reorderSignal = "可开发复购";
  record.score = {
    customerValue: 5,
    productFit: 4,
    supplyPerformance: 3,
    qualityPerformance: 4,
    profitPerformance: 3,
    paymentPerformance: 4,
  };
  rtrWorkspace.tags[`RTR:${record.id}`] = ["销售", "产品", "供应商", "交期异常", "颜色/手感", "客户回访", "复购开发"];
  rtrWorkspace.tagNotes[`RTR:${record.id}`] = "示例：客户整体满意，但复购前要把色卡库存、交期和付款节点前置确认。";
  saveRtrWorkspace();
}

function getRtrMetrics() {
  const cases = rtrWorkspace.cases;
  const open = cases.filter((item) => !["closed", "reorder"].includes(item.status)).length;
  const reorder = cases.filter((item) => item.status === "reorder" || /复购|可开发/.test(item.reorderSignal || "")).length;
  const responsibilityTags = cases.flatMap((item) => getScopeTags(`RTR:${item.id}`)).filter((tag) => CRM_TAG_GROUPS.responsibility.tags.includes(tag));
  return {
    total: cases.length,
    open,
    reorder,
    responsibility: [...new Set(responsibilityTags)].length,
  };
}

function renderRtrSourcePanel(record) {
  const otc = getActiveOtcRecord();
  const snap = getLtoHandoverSnapshot();
  return `
    <section class="otc-panel rtr-source-panel">
      <div class="otc-panel-head">
        <div>
          <span>From LTO / OTC</span>
          <h3>订单复盘资料包</h3>
          <p>LTO的客户、产品、报价、风险信息和OTC的生产、质检、出货、收款状态会汇总到RTR，避免售后复盘变成孤立记录。</p>
        </div>
        <button class="primary-action" type="button" data-rtr-action="from-otc">从 OTC 生成复盘</button>
      </div>
      <div class="otc-handover-grid">
        ${[
          ["客户", otc?.customerName || snap.customerName],
          ["订单", otc?.id || snap.contractNo],
          ["产品", otc?.product || snap.product],
          ["OTC状态", otc ? `${otc.currentStage} / ${otc.health}` : "待接收OTC"],
          ["回款", otc?.arAmount || snap.payment],
          ["交付", otc?.dueDate || snap.deliveryDate],
          ["RTR案例", record?.id || "待生成"],
          ["复购判断", record?.reorderSignal || "待判断"],
        ]
          .map(([label, value]) => `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "待补")}</strong></article>`)
          .join("")}
      </div>
    </section>
  `;
}

function renderRtrBoard() {
  return `
    <section class="otc-panel rtr-board-panel">
      <div class="otc-panel-head">
        <div>
          <span>Kanban</span>
          <h3>售后复盘与复购看板</h3>
          <p>用状态看板跟踪客户反馈、处理动作、关闭确认和复购开发，标签负责沉淀可统计原因。</p>
        </div>
      </div>
      <div class="otc-kanban rtr-kanban">
        ${RTR_STATUS_COLUMNS.map((column) => {
          const records = rtrWorkspace.cases.filter((item) => item.status === column.id);
          return `
            <section class="otc-kanban-column" style="--stage-color:${column.color}">
              <h4>${escapeHtml(column.title)}<span>${records.length}</span></h4>
              ${records.length
                ? records
                    .map(
                      (record) => `
                        <button type="button" class="otc-order-card ${record.id === rtrWorkspace.activeCaseId ? "active" : ""}" data-rtr-action="select-case" data-case-id="${escapeHtml(record.id)}">
                          <strong>${escapeHtml(record.customerName || record.id)}</strong>
                          <span>${escapeHtml(record.eventType || record.product)}</span>
                          <em>${escapeHtml(record.reorderSignal || "待判断")}</em>
                        </button>
                      `
                    )
                    .join("")
                : `<p class="otc-empty">暂无记录</p>`}
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderRtrScorecard(record) {
  if (!record) return "";
  return `
    <section class="otc-panel rtr-score-panel">
      <div class="otc-panel-head">
        <div>
          <span>Review</span>
          <h3>复盘评分</h3>
          <p>先用1-5分做轻量判断，后续进入CRM后可以按这些维度做客户/产品/供应链画像。</p>
        </div>
      </div>
      <div class="rtr-score-grid">
        ${RTR_SCORE_ITEMS.map(([key, label]) => {
          const value = Number(record.score?.[key] || 3);
          return `
            <label>
              <span>${escapeHtml(label)}</span>
              <input type="range" min="1" max="5" value="${value}" data-rtr-score="${key}" />
              <b>${value}/5</b>
            </label>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderRtrEntryForm(record) {
  if (!record) {
    return `<section class="otc-panel"><h3>RTR 数据录入</h3><p class="otc-empty">先从OTC生成复盘记录或载入RTR示例。</p></section>`;
  }
  return `
    <section class="otc-panel rtr-entry-panel">
      <div class="otc-panel-head">
        <div>
          <span>Data Entry</span>
          <h3>RTR 数据录入</h3>
          <p>主表单只保留复盘最小字段；责任、问题和动作尽量用标签选择，详细说明写进弹窗或备注。</p>
        </div>
      </div>
      <div class="otc-entry-grid">
        ${[
          ["owner", "负责人", "销售 / 产品 / 品控 / 跟单"],
          ["status", "当前状态", "new / handling / confirming / closed / reorder"],
          ["eventType", "事件类型", "质量 / 交期 / 回款 / 复购"],
          ["reorderSignal", "复购信号", "待判断 / 可开发复购 / 暂不复购"],
          ["closedAt", "关闭日期", "YYYY-MM-DD"],
        ]
          .map(
            ([key, label, placeholder]) => `
              <label>
                <span>${escapeHtml(label)}</span>
                <input data-rtr-record="${escapeHtml(key)}" value="${escapeHtml(record[key] || "")}" placeholder="${escapeHtml(placeholder)}" />
              </label>
            `
          )
          .join("")}
        <label class="wide">
          <span>客户反馈摘要</span>
          <textarea data-rtr-record="customerFeedback" rows="4" placeholder="客户对质量、交期、服务、价格、付款、复购意愿的反馈">${escapeHtml(record.customerFeedback || "")}</textarea>
        </label>
        <label class="wide">
          <span>根因判断 / 责任归因说明</span>
          <textarea data-rtr-record="rootCause" rows="4" placeholder="用标签先分类，这里写具体判断依据">${escapeHtml(record.rootCause || "")}</textarea>
        </label>
        <label class="wide">
          <span>改进动作 / 复购计划</span>
          <textarea data-rtr-record="actionPlan" rows="4" placeholder="记录补救动作、流程改进、下次复购前置条件">${escapeHtml(record.actionPlan || "")}</textarea>
        </label>
      </div>
      <div class="lead-actions">
        <button class="secondary-action" type="button" data-rtr-action="build-reorder">生成复购线索草稿</button>
      </div>
      ${rtrWorkspace.reorderDraft ? `<textarea readonly class="llm-payload-preview" rows="5">${escapeHtml(rtrWorkspace.reorderDraft)}</textarea>` : ""}
    </section>
  `;
}

function buildRtrReorderDraft() {
  const record = getActiveRtrCase();
  if (!record) return;
  rtrWorkspace.reorderDraft = [
    `复购线索来源：RTR ${record.id}`,
    `客户：${record.customerName || "待补"}`,
    `产品：${record.product || "待补"}`,
    `复购判断：${record.reorderSignal || "待判断"}`,
    `重点标签：${getScopeTags(`RTR:${record.id}`).join(" / ") || "待选择"}`,
    `前置动作：${record.actionPlan || "待补"}`,
  ].join("\n");
  saveRtrWorkspace();
}

function renderRtrTool() {
  if (!rtrTool) return;
  const record = getActiveRtrCase();
  const metrics = getRtrMetrics();
  rtrTool.innerHTML = `
    <section class="otc-workspace rtr-workspace">
      <div class="lead-command rtr-command">
        <div>
          <span class="section-kicker">RTR Review Tower</span>
          <h2>RTR 售后复盘与复购工作台</h2>
          <p>承接LTO和OTC结果，把客户反馈、责任归因、问题类型、改进动作和复购机会沉淀成CRM可用标签与记录。</p>
          <div class="workspace-actions">
            <button class="primary-action" type="button" data-rtr-action="from-otc">从 OTC 生成复盘</button>
            <button class="secondary-action" type="button" data-rtr-action="demo">载入 RTR 示例</button>
            <button class="secondary-action" type="button" data-rtr-action="clear">清空 RTR</button>
          </div>
        </div>
        <div class="lead-metrics" aria-label="RTR 指标">
          <div><b>${metrics.total}</b><span>复盘记录</span></div>
          <div><b>${metrics.open}</b><span>待关闭</span></div>
          <div><b>${metrics.responsibility}</b><span>归因类</span></div>
          <div><b>${metrics.reorder}</b><span>复购机会</span></div>
        </div>
      </div>
      ${renderRtrSourcePanel(record)}
      ${renderCrmTagPanel(`RTR:${record?.id || "draft"}`, CRM_TAG_GROUPS_BY_MODULE.RTR, "RTR CRM标签 / 责任与复购分类")}
      ${renderRtrBoard()}
      ${renderRtrScorecard(record)}
      ${renderRtrEntryForm(record)}
    </section>
  `;
}

function renderLeadTool() {
  if (!leadTool) return;
  const stage = getCurrentStage();
  const activeStep = ltoWorkspace.activeStep || stage.steps[0];
  const activeNode = getLtoParent(activeStep);
  const completedCount = Object.values(ltoWorkspace.forms || {}).filter((form) => Object.values(form).some(Boolean)).length;

  leadTool.innerHTML = `
    <section class="lto-workspace">
      <div class="lead-command">
        <div>
          <span class="section-kicker">LTO Workflow Builder</span>
          <h2>${escapeHtml(stage.title)}</h2>
          <p>${escapeHtml(stage.desc)}。按步骤填写表单，当前页面完成后会进入下一阶段；06-07 完成后 LTO 模块闭环，再进入 OTC。</p>
          <div class="workspace-actions">
            <button class="primary-action" type="button" data-lto-action="apply-demo-preset">一键载入测试流程</button>
            <button class="secondary-action" type="button" data-lto-action="autofill-step">用前序信息补全本步</button>
            <button class="secondary-action" type="button" data-lto-action="clear-workspace">清空 LTO 表单</button>
          </div>
        </div>
        <div class="lead-metrics" aria-label="LTO 进度统计">
          <div><b>${activeStep}</b><span>当前步骤</span></div>
          <div><b>${completedCount}</b><span>已填写</span></div>
          <div><b>${getFabricRows().length}</b><span>面料库</span></div>
          <div><b>OTC</b><span>下一模块</span></div>
        </div>
      </div>

      <div class="stage-switcher">
        ${LTO_STAGE_GROUPS.map(
          (group, index) => `
            <button type="button" class="${index === ltoWorkspace.groupIndex ? "active" : ""}" data-lto-action="stage" data-stage-index="${index}">
              <strong>${escapeHtml(group.title)}</strong>
              <span>${escapeHtml(group.desc)}</span>
            </button>
          `
        ).join("")}
      </div>

      <div class="step-switcher">
        ${stage.steps.map((stepId) => {
          const node = getLtoParent(stepId);
          return `
            <button type="button" class="${stepId === activeStep ? "active" : ""}" data-lto-action="step" data-step-id="${stepId}">
              <span>${stepId}</span>
              <strong>${escapeHtml(node?.title || "")}</strong>
            </button>
          `;
        }).join("")}
      </div>

      <div class="workflow-layout">
        <aside class="workflow-sidebar">
          <h3>${escapeHtml(activeStep)} · ${escapeHtml(activeNode?.title || "")}</h3>
          <p>${escapeHtml(activeNode?.intro || getLtoGroup(activeStep)?.goal || "")}</p>
          <div class="workflow-gate">
            <strong>控制点</strong>
            <p>${escapeHtml(getLtoGroup(activeStep)?.control?.question || "")}</p>
            <ul>
              ${(getLtoGroup(activeStep)?.control?.gate || []).slice(0, 6).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="workflow-gate muted">
            <strong>状态字典</strong>
            <div class="detail-status-list">
              ${(LTO_STATUS_DICTIONARY[activeStep]?.statuses || []).map((status) => `<span>${escapeHtml(status)}</span>`).join("")}
            </div>
          </div>
        </aside>

        <div class="workflow-main">
          ${renderWorkflowForm(activeStep)}
          <div class="workflow-footer">
            <button class="secondary-action" type="button" data-lto-action="prev-step">上一步</button>
            <button class="primary-action" type="button" data-lto-action="next-step">${activeStep === "07" ? "完成 LTO，准备进入 OTC" : "保存并进入下一步"}</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderNeuralField() {
  if (!neuralField) return;
  const points = [
    [8, 16, "hot"], [18, 30], [12, 58], [26, 72], [34, 18],
    [43, 38, "hot"], [50, 64], [62, 22], [68, 46], [74, 78],
    [84, 14, "hot"], [90, 42], [82, 66], [56, 86], [30, 88],
  ];
  const links = [
    [0, 1, true], [1, 2], [1, 5], [2, 3], [4, 5], [5, 6, true],
    [5, 7], [6, 8], [7, 10, true], [8, 9], [8, 11], [9, 12],
    [10, 11, true], [11, 12], [6, 13], [3, 14],
  ];

  neuralField.innerHTML = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      ${links
        .map(([from, to, hot]) => {
          const a = points[from];
          const b = points[to];
          return `<line class="neural-link ${hot ? "hot" : ""}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"></line>`;
        })
        .join("")}
    </svg>
    ${points
      .map(
        ([x, y, hot]) =>
          `<span class="neural-node ${hot ? "hot" : ""}" style="left:${x}%; top:${y}%"></span>`
      )
      .join("")}
  `;
}
const playToggle = document.querySelector("#playToggle");
const playIcon = document.querySelector("#playIcon");
const playText = document.querySelector("#playText");

function assertFlowData() {
  console.assert(FLOW_NODES.length === 14, "Expected 14 level-1 flow nodes.");
  console.assert(FLOW_NODES[0].id === "01" && FLOW_NODES[0].title === "线索进入", "First node should be 01 线索进入.");
  console.assert(
    FLOW_NODES[FLOW_NODES.length - 1].id === "14" && FLOW_NODES[FLOW_NODES.length - 1].title === "复盘与复购",
    "Last node should be 14 复盘与复购."
  );
  console.assert(FLOW_NODES.filter((node) => node.stage === "LTO").length === 7, "LTO should contain 7 nodes.");
  console.assert(FLOW_NODES.filter((node) => node.stage === "OTC").length === 5, "OTC should contain 5 nodes.");
  console.assert(FLOW_NODES.filter((node) => node.stage === "RTR").length === 2, "RTR should contain 2 nodes.");
}

function groupNodes() {
  return FLOW_NODES.reduce((acc, node, index) => {
    if (!acc[node.stage]) acc[node.stage] = [];
    acc[node.stage].push({ ...node, index });
    return acc;
  }, {});
}

function renderFlow() {
  const groups = groupNodes();
  flowContent.innerHTML = Object.entries(groups)
    .map(([stage, nodes]) => {
      const meta = STAGE_META[stage];
      return `
        <section class="stage-section">
          <div class="stage-tag">
            <div>
              <strong>${meta.name}</strong>
              <span>${meta.desc}</span>
            </div>
            <div class="stage-badge">${meta.badge}</div>
          </div>
          <div class="node-line">
            ${nodes
              .map((node) => {
                const isLastOverall = node.index === FLOW_NODES.length - 1;
                return `
                  ${renderNode(node)}
                  ${isLastOverall ? "" : renderArrow(playing && selectedIndex === node.index)}
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderNode(node) {
  const selected = selectedIndex === node.index;
  const active = playing && selected;
  return `
    <button
      type="button"
      class="node-card ${selected ? "selected" : ""} ${active ? "active" : ""}"
      data-index="${node.index}"
      aria-pressed="${selected}"
    >
      <div class="node-top">
        <div class="node-icon">${node.icon}</div>
        <div class="node-id">${node.id}</div>
      </div>
      <h3>${node.title}</h3>
      <p>${node.subtitle}</p>
    </button>
  `;
}

function renderArrow(active) {
  return `
    <div class="flow-arrow ${active ? "" : "slow"}" aria-hidden="true">
      <div class="arrow-track"></div>
      <div class="arrow-head">›</div>
    </div>
  `;
}

function renderDetail() {
  if (!detailPanel) return;
  const selected = FLOW_NODES[selectedIndex] || FLOW_NODES[0];
  const ltoGroup = selected.stage === "LTO" ? LTO_LEVEL2.find((group) => group.parentId === selected.id) : null;
  const statusGroup = selected.stage === "LTO" ? LTO_STATUS_DICTIONARY[selected.id] : null;
  const exceptionReasons = ltoGroup?.control?.fail || [];
  detailPanel.innerHTML = `
    <div class="detail-head">
      <div>
        <div class="detail-label">${ltoGroup ? "状态诊断" : "当前节点"}</div>
        <h2>${selected.id} · ${selected.title}</h2>
        <div class="detail-subtitle">${selected.subtitle}</div>
      </div>
      <div class="detail-stage">${selected.stage}</div>
    </div>

    <div class="detail-blocks">
      ${
        ltoGroup
          ? `
            ${
              statusGroup
                ? `
                  <section class="detail-block">
                    <strong>状态字典</strong>
                    <p>${statusGroup.desc}</p>
                    <div class="detail-status-list">
                      ${statusGroup.statuses.map((status) => `<span>${status}</span>`).join("")}
                    </div>
                  </section>
                `
                : ""
            }
            ${
              exceptionReasons.length
                ? `
                  <section class="detail-block light">
                    <strong>常见异常原因</strong>
                    <ul class="detail-exception-list">
                      ${exceptionReasons.map((item) => `<li>${item}</li>`).join("")}
                    </ul>
                  </section>
                `
                : ""
            }
            <section class="detail-block">
              <strong>状态判断说明</strong>
              <p>这里用于判断当前客户机会卡在哪个一级节点状态，以及异常卡点是什么。动作拆解、交付物、路径规则和表单在二级流程中查看。</p>
            </section>
            <button type="button" class="detail-action" data-open-lto-parent="${selected.id}">
              查看 ${selected.id} 二级流程
            </button>
          `
          : `
            <section class="detail-block">
              <strong>这一节点的输出</strong>
              <p>${selected.output}</p>
            </section>
          `
      }
    </div>
  `;
}

function renderStageSummary() {
  if (!stageSummary) return;
  stageSummary.innerHTML = Object.entries(STAGE_META)
    .map(
      ([key, meta]) => `
        <button type="button" class="stage-card" data-stage="${key}">
          <div class="stage-card-head">
            <div class="stage-key">${key}</div>
            <div class="count-pill">${meta.badge}</div>
          </div>
          <h3>${meta.name}</h3>
          <p>${meta.desc}</p>
        </button>
      `
    )
    .join("");
}

function renderFinalReport() {
  if (!finalReport) return;
  const ltoNodes = FLOW_NODES.filter((node) => node.stage === "LTO");
  const controlGroups = LTO_LEVEL2.filter((group) => group.control);
  const routeCount = Object.values(LTO_ROUTE_RULES).reduce((sum, group) => sum + group.routes.length, 0);
  const statusRuleCount = Object.values(LTO_STATUS_TRIGGER_RULES).reduce((sum, rules) => sum + rules.length, 0);

  finalReport.innerHTML = `
    <div class="final-report-head">
      <div>
        <div class="pill">Final Package · 明天汇报视图</div>
        <h2>LTO 流程设计最终成果包</h2>
        <p>建议按这个顺序讲：先证明流程怎么流，再证明哪里卡，最后提出责任边界和优化方向。泳道图放最后，不作为开场。</p>
      </div>
      <a class="report-file-link" href="outputs/线索流程梳理-2024-诊断预判版.xlsx">诊断预判表</a>
    </div>

    <div class="report-section-grid">
      ${REPORT_SECTIONS.map(
        (section) => `
          <article class="report-section-card">
            <span>${section.id}</span>
            <strong>${section.title}</strong>
            <p>${section.desc}</p>
          </article>
        `
      ).join("")}
    </div>

    <div class="report-block">
      <div class="report-block-head">
        <span>01</span>
        <strong>LTO 一级流程地图</strong>
      </div>
      <div class="report-flow-line">
        ${ltoNodes.map((node) => `<b>${node.id} ${node.title}</b>`).join("<i></i>")}
      </div>
    </div>

    <div class="report-two-col">
      <section class="report-block">
        <div class="report-block-head">
          <span>02</span>
          <strong>二级流程结构</strong>
        </div>
        <div class="report-node-list">
          ${LTO_LEVEL2.map(
            (group) => {
              const parent = ltoNodes.find((node) => node.id === group.parentId);
              return `
                <article>
                  <strong>${group.parentId} ${parent?.title || ""}</strong>
                  <p>${group.nodes.map((node) => `${node.id} ${node.title}`).join(" / ")}</p>
                </article>
              `;
            }
          ).join("")}
        </div>
      </section>

      <section class="report-block">
        <div class="report-block-head">
          <span>03</span>
          <strong>控制点与交付物</strong>
        </div>
        <div class="report-control-list">
          ${controlGroups.map(
            (group) => `
              <article>
                <b>${group.parentId} · ${group.control.name}</b>
                <p>${group.deliverable}</p>
              </article>
            `
          ).join("")}
        </div>
      </section>
    </div>

    <div class="report-two-col">
      <section class="report-block">
        <div class="report-block-head">
          <span>04</span>
          <strong>状态与路径规则</strong>
        </div>
        <div class="report-metrics">
          <div><b>7</b><span>LTO 状态字典</span></div>
          <div><b>${statusRuleCount}</b><span>状态触发规则</span></div>
          <div><b>${routeCount}</b><span>04-07 路径规则</span></div>
        </div>
        <p class="report-note">业务不是机械直线，04-07 已纳入同步报价、直接进订单、返回需求、暂停跟进等真实跳转。</p>
      </section>

      <section class="report-block">
        <div class="report-block-head">
          <span>05</span>
          <strong>诊断结论</strong>
        </div>
        <div class="report-kpi-grid">
          ${REPORT_DIAGNOSIS.summary.map(
            (item) => `
              <div>
                <b>${item.value}</b>
                <span>${item.label}</span>
                <p>${item.note}</p>
              </div>
            `
          ).join("")}
        </div>
      </section>
    </div>

    <div class="report-two-col">
      <section class="report-block">
        <div class="report-block-head">
          <span>06</span>
          <strong>优先痛点</strong>
        </div>
        <ul class="report-list">
          ${REPORT_DIAGNOSIS.hotIssues.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="report-block">
        <div class="report-block-head">
          <span>07</span>
          <strong>优化方向</strong>
        </div>
        <ul class="report-list">
          ${REPORT_DIAGNOSIS.improvement.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>
    </div>

    <section class="report-block">
      <div class="report-block-head">
        <span>08</span>
        <strong>责任边界先导，不先画完整泳道图</strong>
      </div>
      <div class="boundary-grid">
        <article>
          <b>销售 / KAM 必须保留</b>
          <p>客户价值判断、需求质量、推荐方向、报价策略、谈判、关键客户关系。</p>
        </article>
        <article>
          <b>助理 / 系统可承接</b>
          <p>录入、表单维护、资料归档、寄样记录、标准提醒、状态看板。</p>
        </article>
        <article>
          <b>产品 / 供应链支持</b>
          <p>产品资料可信度、成本交期、吊卡色卡、打样可行性、大货风险。</p>
        </article>
        <article>
          <b>负责人兜底</b>
          <p>归属争议、风险放行、优先级取舍、跨部门机制和流程规则。</p>
        </article>
      </div>
    </section>
  `;
}

function renderLtoLevel2() {
  const ltoParents = FLOW_NODES.filter((node) => node.stage === "LTO");
  const activeParent = ltoParents.find((node) => node.id === activeLtoParentId) || ltoParents[0];
  const activeGroup = LTO_LEVEL2.find((group) => group.parentId === activeParent.id) || LTO_LEVEL2[0];

  ltoLevel1Nav.innerHTML = ltoParents
    .map(
      (node) => `
        <button
          type="button"
          class="level2-nav-button ${node.id === activeParent.id ? "active" : ""}"
          data-lto-parent="${node.id}"
        >
          <span>${node.id}</span>
          <strong>${node.title}</strong>
        </button>
      `
    )
    .join("");

  ltoLevel2Header.innerHTML = `
    <h3>当前展开：${activeParent.id} · ${activeParent.title}</h3>
    <p>${activeParent.intro}</p>
    ${
      activeGroup.goal
        ? `
          <dl class="io-grid">
            <div>
              <dt>目标</dt>
              <dd>${activeGroup.goal}</dd>
            </div>
            <div>
              <dt>输入</dt>
              <dd>${activeGroup.input}</dd>
            </div>
            <div>
              <dt>输出</dt>
              <dd>${activeGroup.output}</dd>
            </div>
            <div>
              <dt>交付物</dt>
              <dd>${activeGroup.deliverable}</dd>
            </div>
          </dl>
        `
        : ""
    }
  `;

  const activeFormNode = activeGroup.nodes.find((node) => node.id === activeFormNodeId && (node.formTemplate || node.form));
  document.querySelector("#activeFormMount")?.remove();
  document.querySelector("#routeRulesMount")?.remove();
  document.querySelector("#statusTriggerMount")?.remove();
  ltoLevel2.innerHTML = activeGroup.nodes.map(
    (node) => `
      <article class="level2-card ${node.id === activeFormNodeId ? "active-form" : ""}" ${node.form ? `data-form-node="${node.id}"` : ""}>
        <span class="level2-index">${node.id}</span>
        <h3>${node.title}</h3>
        <p>${node.desc}</p>
        ${
          node.deliverable || node.form
            ? `
              <div class="node-artifacts">
                ${node.deliverable ? `<span><b>交付物</b>${node.deliverable}</span>` : ""}
                ${node.form ? `<span><b>表单</b>${node.form}</span>` : ""}
                ${node.recordMethod ? `<span><b>记录方式</b>${node.recordMethod}</span>` : ""}
              </div>
            `
            : ""
        }
        ${node.form ? `<button type="button" class="form-toggle">${node.id === activeFormNodeId ? "收起表单" : "查看表单"}</button>` : ""}
      </article>
    `
  ).join("");
  ltoLevel2.insertAdjacentHTML(
    "afterend",
    `${renderRouteRules(activeGroup)}
    ${renderStatusTriggerRules(activeGroup)}
    <div id="activeFormMount">${
      activeFormNode
        ? `${activeGroup.control?.execution?.startsWith(activeFormNode.id) ? renderControlPoint(activeGroup.control) : ""}${renderFormPrototype(activeFormNode.formTemplate || createDefaultFormTemplate(activeFormNode, activeGroup))}`
        : ""
    }</div>`
  );
}

function renderStatusTriggerRules(group) {
  const rules = LTO_STATUS_TRIGGER_RULES[group.parentId] || [];
  if (!rules.length) return "";
  return `
    <section id="statusTriggerMount" class="status-trigger-panel">
      <div class="status-trigger-head">
        <div>
          <span>Status Logic</span>
          <strong>${group.parentId} 状态触发规则</strong>
        </div>
        <em>${rules.length} 条规则</em>
      </div>
      <p>定义每个状态的判断标准、下一步动作和退出条件。这里不定义责任人，责任人会在后续 RACI 阶段确认。</p>
      <div class="status-trigger-grid">
        ${rules
          .map(
            (rule) => `
              <article class="status-trigger-card">
                <b>${rule.status}</b>
                <dl>
                  <div>
                    <dt>判断标准</dt>
                    <dd>${rule.criteria}</dd>
                  </div>
                  <div>
                    <dt>下一步动作</dt>
                    <dd>${rule.action}</dd>
                  </div>
                  <div>
                    <dt>退出条件</dt>
                    <dd>${rule.exit}</dd>
                  </div>
                </dl>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderRouteRules(group) {
  const routeGroup = LTO_ROUTE_RULES[group.parentId];
  if (!routeGroup) return "";
  return `
    <section id="routeRulesMount" class="route-rules-panel">
      <div class="route-rules-head">
        <div>
          <span>Routing Logic</span>
          <strong>${routeGroup.title}</strong>
        </div>
        <em>${routeGroup.routes.length} 条路径</em>
      </div>
      <p>${routeGroup.desc}</p>
      <div class="route-rule-grid">
        ${routeGroup.routes
          .map(
            (route, index) => `
              <article class="route-rule-card">
                <div class="route-rule-top">
                  <span>${String(index + 1).padStart(2, "0")}</span>
                  <strong>${route.name}</strong>
                </div>
                <dl>
                  <div>
                    <dt>触发条件</dt>
                    <dd>${route.trigger}</dd>
                  </div>
                  <div>
                    <dt>下一步</dt>
                    <dd>${route.next}</dd>
                  </div>
                </dl>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderControlPoint(control) {
  return `
    <section class="control-panel">
      <div class="control-head">
        <div>
          <span>Control Point</span>
          <strong>${control.name}</strong>
        </div>
        <em>${control.execution}</em>
      </div>
      <p class="control-question">${control.question}</p>
      ${
        control.paths
          ? `
            <div class="path-rules">
              <h4>路径规则</h4>
              <div>
                ${control.paths
                  .map(
                    (path) => `
                      <article>
                        <strong>${path.name}</strong>
                        <p>${path.desc}</p>
                      </article>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `
          : ""
      }
      <div class="control-grid">
        <div>
          <h4>放行条件</h4>
          <ul>${control.gate.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>不通过处理</h4>
          <ul>${control.fail.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>字段体现</h4>
          <div class="token-list">${control.fields.map((item) => `<span>${item}</span>`).join("")}</div>
        </div>
        <div>
          <h4>状态体现</h4>
          <div class="token-list">${control.states.map((item) => `<span>${item}</span>`).join("")}</div>
        </div>
      </div>
    </section>
  `;
}

function renderDeliverableTemplate(template) {
  return `
    <section class="template-panel">
      <div class="template-head">
        <div>
          <span>Deliverable Template</span>
          <strong>${template.name}</strong>
        </div>
      </div>
      <p>${template.purpose}</p>
      <div class="template-sections">
        ${template.sections
          .map(
            (section) => `
              <article>
                <h4>${section.title}</h4>
                <div class="token-list">${section.fields.map((field) => `<span>${field}</span>`).join("")}</div>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="template-extra">
        <div>
          <h4>建议状态值</h4>
          <div class="token-list">${template.states.map((state) => `<span>${state}</span>`).join("")}</div>
        </div>
        <div>
          <h4>AI Agent 可介入点</h4>
          <ul>${template.agents.map((agent) => `<li>${agent}</li>`).join("")}</ul>
        </div>
      </div>
    </section>
  `;
}

function renderFormPrototype(template) {
  return `
    <section class="form-prototype">
      <div class="form-head">
        <div>
          <span>Form Prototype</span>
          <strong>${template.name}</strong>
        </div>
      </div>
      <p>${template.purpose}</p>
      <div class="prototype-grid">
        ${template.sections
          .map(
            (section) => `
              <fieldset>
                <legend>${section.title}</legend>
                ${section.fields.map(renderMockField).join("")}
              </fieldset>
            `
          )
          .join("")}
      </div>
      <div class="agent-strip">
        <h4>AI Agent 可介入点</h4>
        <div class="token-list">${template.agents.map((agent) => `<span>${agent}</span>`).join("")}</div>
      </div>
    </section>
  `;
}

function createDefaultFormTemplate(node, group) {
  const isControlNode = group.control?.execution?.startsWith(node.id);
  const controlFields = isControlNode ? group.control.fields.slice(0, 12) : [];
  const baseFields = controlFields.length
    ? controlFields.map((field) => ({ label: field, type: "input", placeholder: `填写${field}` }))
    : [
        { label: "记录编号", type: "auto", placeholder: "自动生成" },
        { label: "关联客户 / 线索", type: "input", placeholder: "输入关联对象" },
        { label: "关键内容", type: "textarea", placeholder: `记录${node.title}的关键内容` },
        { label: "处理结果", type: "textarea", placeholder: "记录处理结果" },
        { label: "下一步动作", type: "textarea", placeholder: "记录下一步动作" },
        { label: "备注", type: "textarea", placeholder: "补充说明" },
      ];

  return {
    name: node.form,
    purpose: `用于记录「${node.id} ${node.title}」的执行结果，形成交付物：${node.deliverable}。`,
    sections: [
      {
        title: isControlNode ? "放行检查字段" : "执行记录字段",
        fields: baseFields,
      },
      {
        title: "流程状态",
        fields: [
          { label: "当前状态", type: "select", placeholder: isControlNode ? "选择放行 / 待补充 / 不通过" : "选择处理中 / 已完成 / 待补充" },
          { label: "完成日期", type: "input", placeholder: "YYYY-MM-DD" },
          { label: "记录备注", type: "textarea", placeholder: "补充说明" },
        ],
      },
    ],
    agents: isControlNode
      ? ["自动检查必填字段", "自动提示风险项", "自动生成放行结论", "自动汇总缺口信息"]
      : ["自动提取关键信息", "自动生成记录摘要", "自动提示缺失字段", "自动关联上下游节点"],
  };
}

function renderMockField(field) {
  const requirement = field.requirement ? `<em class="field-requirement ${field.requirement === "必需" ? "required" : "optional"}">${field.requirement}</em>` : "";
  if (field.type === "textarea") {
    return `
      <label class="mock-field wide">
        <span>${field.label}${requirement}</span>
        <textarea placeholder="${field.placeholder}" rows="3"></textarea>
      </label>
    `;
  }

  if (field.type === "radio") {
    return `
      <div class="mock-field wide">
        <span>${field.label}${requirement}</span>
        <div class="mock-options">
          ${field.options.map((option) => `<label><input type="radio" disabled /> ${option}</label>`).join("")}
        </div>
      </div>
    `;
  }

  if (field.type === "select") {
    return `
      <label class="mock-field">
        <span>${field.label}${requirement}</span>
        <select disabled>
          <option>${field.placeholder}</option>
        </select>
      </label>
    `;
  }

  return `
    <label class="mock-field ${field.type === "auto" ? "readonly" : ""}">
      <span>${field.label}${requirement}</span>
      <input type="text" placeholder="${field.placeholder}" ${field.type === "auto" ? "disabled" : ""} />
    </label>
  `;
}

function updatePlayButton() {
  playToggle.setAttribute("aria-pressed", String(playing));
  playIcon.textContent = playing ? "Ⅱ" : "▶";
  playText.textContent = playing ? "暂停流动" : "自动流动";
}

function startTimer() {
  window.clearInterval(timerId);
  if (!playing) return;
  timerId = window.setInterval(() => {
    selectedIndex = (selectedIndex + 1) % FLOW_NODES.length;
    renderFlow();
    renderDetail();
  }, 1800);
}

function renderAll() {
  renderLeadTool();
  renderOtcTool();
  renderRtrTool();
  renderFlow();
  renderDetail();
  renderStageSummary();
  renderLtoLevel2();
  renderFinalReport();
  updatePlayButton();
}

function openLtoLevel2(parentId = "01") {
  level2Panel.hidden = false;
  activeLtoParentId = parentId;
  activeFormNodeId = parentId === "01" ? "01.3" : null;
  renderLtoLevel2();
  level2Panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleLtoLevel2() {
  if (level2Panel.hidden) {
    openLtoLevel2();
    return;
  }
  level2Panel.hidden = true;
  stageSummary.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.addEventListener("click", (event) => {
  const tabButton = event.target.closest("[data-tab-target]");
  if (tabButton) {
    appTabButtons.forEach((button) => button.classList.toggle("active", button === tabButton));
    document.querySelectorAll(".tab-view").forEach((view) => {
      view.classList.toggle("active", view.id === tabButton.dataset.tabTarget);
    });
    if (tabButton.dataset.tabTarget === "tab-otc") renderOtcTool();
    if (tabButton.dataset.tabTarget === "tab-rtr") renderRtrTool();
    return;
  }

  const crmTagButton = event.target.closest("[data-crm-tag]");
  if (crmTagButton) {
    toggleScopeTag(crmTagButton.dataset.crmScope, crmTagButton.dataset.crmTag);
    renderAll();
    return;
  }

  const tagNoteButton = event.target.closest("[data-tag-note]");
  if (tagNoteButton) {
    activeTagNoteScope = tagNoteButton.dataset.tagNote;
    renderAll();
    return;
  }

  if (event.target.closest("[data-crm-tag-close]")) {
    activeTagNoteScope = "";
    renderAll();
    return;
  }

  const otcAction = event.target.closest("[data-otc-action]");
  if (otcAction) {
    const action = otcAction.dataset.otcAction;
    if (action === "receive-lto") createOtcRecordFromLto();
    if (action === "demo") applyOtcDemo();
    if (action === "clear") {
      otcWorkspace = normalizeOtcWorkspace({});
      saveOtcWorkspace();
    }
    if (action === "select-order") {
      otcWorkspace.activeOrderId = otcAction.dataset.orderId;
      saveOtcWorkspace();
    }
    renderOtcTool();
    return;
  }

  const rtrAction = event.target.closest("[data-rtr-action]");
  if (rtrAction) {
    const action = rtrAction.dataset.rtrAction;
    if (action === "from-otc") createRtrCaseFromOtc();
    if (action === "demo") applyRtrDemo();
    if (action === "clear") {
      rtrWorkspace = normalizeRtrWorkspace({});
      saveRtrWorkspace();
    }
    if (action === "select-case") {
      rtrWorkspace.activeCaseId = rtrAction.dataset.caseId;
      saveRtrWorkspace();
    }
    if (action === "build-reorder") buildRtrReorderDraft();
    renderRtrTool();
    return;
  }

  const ltoAction = event.target.closest("[data-lto-action]");
  if (ltoAction) {
    const action = ltoAction.dataset.ltoAction;
    if (action === "stage") {
      ltoWorkspace.groupIndex = Number(ltoAction.dataset.stageIndex);
      ltoWorkspace.activeStep = LTO_STAGE_GROUPS[ltoWorkspace.groupIndex].steps[0];
      ltoWorkspace.optionalStep = "";
      autofillStepFromContext(ltoWorkspace.activeStep);
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "step") {
      ltoWorkspace.optionalStep = "";
      setActiveStep(ltoAction.dataset.stepId);
    }
    if (action === "prev-step") {
      ltoWorkspace.optionalStep = "";
      advanceLtoStep(-1);
    }
    if (action === "next-step") {
      ltoWorkspace.optionalStep = "";
      advanceLtoStep(1);
    }
    if (action === "open-supplemental") {
      ltoWorkspace.optionalStep = ltoAction.dataset.stepId || ltoWorkspace.activeStep;
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "close-supplemental") {
      ltoWorkspace.optionalStep = "";
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "apply-demo-preset") applyDemoPreset();
    if (action === "autofill-step") {
      autofillStepFromContext(ltoWorkspace.activeStep, true);
      renderLeadTool();
    }
    if (action === "clear-workspace") clearLtoWorkspace();
    if (action === "choose-step-image") {
      document.querySelector(`#stepImageInput-${ltoAction.dataset.stepId}`)?.click();
    }
    if (action === "parse-step-ocr") {
      const stepId = ltoAction.dataset.stepId;
      applyStepOcrText(stepId, getStepOcr(stepId).text || "");
      renderLeadTool();
    }
    if (action === "clear-step-ocr") {
      const stepId = ltoAction.dataset.stepId;
      ltoWorkspace.stepOcr[stepId] = { text: "", status: "等待截图或文字", imagePreview: "" };
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "build-llm-payload") {
      const stepId = ltoAction.dataset.stepId || ltoWorkspace.activeStep;
      ltoWorkspace.llmPayloads = ltoWorkspace.llmPayloads || {};
      ltoWorkspace.llmPayloads[stepId] = buildLlmTaskPayload(stepId);
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "select-fabric") {
      ltoWorkspace.quote.selectedFabricIndex = Number(ltoAction.dataset.fabricIndex);
      const selected = getSelectedFabric();
      ltoWorkspace.quote.fabricDraft = { ...(ltoWorkspace.quote.fabricDraft || {}), ...selected };
      applyFabricToQuote(selected);
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "apply-fabric-to-quote") {
      applyFabricToQuote();
      renderLeadTool();
    }
    if (action === "choose-fabric-image") {
      document.querySelector("#fabricImageInput")?.click();
    }
    if (action === "parse-ocr-text") {
      applyParsedFabric(ltoWorkspace.quote.ocrText || "");
      saveLtoWorkspace();
      renderLeadTool();
    }
    if (action === "clear-ocr") {
      ltoWorkspace.quote.ocrText = "";
      ltoWorkspace.quote.imagePreview = "";
      ltoWorkspace.quote.ocrStatus = "等待上传截图";
      saveLtoWorkspace();
      renderLeadTool();
    }
    return;
  }

  const leadAction = event.target.closest("[data-lead-action]");
  if (leadAction) {
    if (leadAction.dataset.leadAction === "sample") {
      fillLeadSample();
    }
    if (leadAction.dataset.leadAction === "clear-records") {
      leadRecords = [];
      saveLeadRecords();
      renderLeadTool();
    }
    return;
  }

  const detailAction = event.target.closest("[data-open-lto-parent]");
  if (detailAction) {
    openLtoLevel2(detailAction.dataset.openLtoParent);
    return;
  }

  const formNodeButton = event.target.closest("[data-form-node]");
  if (formNodeButton) {
    const nodeId = formNodeButton.dataset.formNode;
    activeFormNodeId = activeFormNodeId === nodeId ? null : nodeId;
    renderLtoLevel2();
    return;
  }

  const ltoParentButton = event.target.closest("[data-lto-parent]");
  if (ltoParentButton) {
    activeLtoParentId = ltoParentButton.dataset.ltoParent;
    activeFormNodeId = activeLtoParentId === "01" ? "01.3" : null;
    renderLtoLevel2();
    return;
  }

  const stageButton = event.target.closest(".stage-card");
  if (stageButton) {
    if (stageButton.dataset.stage === "LTO") toggleLtoLevel2();
    return;
  }

  const nodeButton = event.target.closest(".node-card");
  if (!nodeButton) return;
  selectedIndex = Number(nodeButton.dataset.index);
  playing = false;
  renderAll();
  startTimer();
});

document.addEventListener("input", (event) => {
  const crmNoteInput = event.target.closest("[data-crm-note-input]");
  if (crmNoteInput) {
    setScopeTagNote(crmNoteInput.dataset.crmNoteInput, crmNoteInput.value);
    return;
  }

  const stepField = event.target.closest("[data-step-field]");
  if (stepField) {
    const stepId = stepField.dataset.stepId;
    const label = stepField.dataset.stepField;
    getStepValues(stepId)[label] = stepField.value;
    saveLtoWorkspace();
    return;
  }

  const otcConfigInput = event.target.closest("[data-otc-config]");
  if (otcConfigInput) {
    otcWorkspace.erpConfig[otcConfigInput.dataset.otcConfig] = otcConfigInput.value;
    saveOtcWorkspace();
    return;
  }

  const otcRecordInput = event.target.closest("[data-otc-record]");
  if (otcRecordInput) {
    const record = getActiveOtcRecord();
    if (record) {
      const key = otcRecordInput.dataset.otcRecord;
      record[key] = key === "progress" ? Math.max(0, Math.min(100, Number(otcRecordInput.value || 0))) : otcRecordInput.value;
      saveOtcWorkspace();
    }
    return;
  }

  const otcStageInput = event.target.closest("[data-otc-stage-status]");
  if (otcStageInput) {
    const record = getActiveOtcRecord();
    if (record) {
      record.stageStatus = record.stageStatus || {};
      record.stageStatus[otcStageInput.dataset.otcStageStatus] = otcStageInput.value;
      saveOtcWorkspace();
    }
    return;
  }

  const rtrRecordInput = event.target.closest("[data-rtr-record]");
  if (rtrRecordInput) {
    const record = getActiveRtrCase();
    if (record) {
      record[rtrRecordInput.dataset.rtrRecord] = rtrRecordInput.value;
      saveRtrWorkspace();
    }
    return;
  }

  const rtrScoreInput = event.target.closest("[data-rtr-score]");
  if (rtrScoreInput) {
    const record = getActiveRtrCase();
    if (record) {
      record.score = record.score || {};
      record.score[rtrScoreInput.dataset.rtrScore] = Number(rtrScoreInput.value);
      saveRtrWorkspace();
      renderRtrTool();
    }
    return;
  }

  const quoteInput = event.target.closest("[data-lto-quote]");
  if (quoteInput) {
    const key = quoteInput.dataset.ltoQuote;
    ltoWorkspace.quote[key] = quoteInput.value;
    saveLtoWorkspace();
    if (key === "search") renderLeadTool();
    return;
  }

  const stepOcrText = event.target.closest("[data-step-ocr-text]");
  if (stepOcrText) {
    const stepId = stepOcrText.dataset.stepOcrText;
    getStepOcr(stepId).text = stepOcrText.value;
    saveLtoWorkspace();
    return;
  }

  const fabricField = event.target.closest("[data-lto-fabric-field]");
  if (fabricField) {
    const label = fabricField.dataset.ltoFabricField;
    ltoWorkspace.quote.fabricDraft = ltoWorkspace.quote.fabricDraft || {};
    ltoWorkspace.quote.fabricDraft[label] = fabricField.value;
    saveLtoWorkspace();
    return;
  }

  if (event.target.closest("#leadIntakeForm")) updateLeadPreview();
});

document.addEventListener("change", (event) => {
  const imageInput = event.target.closest("#fabricImageInput");
  if (imageInput?.files?.[0]) {
    recognizeFabricImage(imageInput.files[0]);
    return;
  }

  const stepImageInput = event.target.closest("[data-step-image-input]");
  if (stepImageInput?.files?.[0]) {
    recognizeStepImage(stepImageInput.dataset.stepImageInput, stepImageInput.files[0]);
    return;
  }

  const stepField = event.target.closest("[data-step-field]");
  if (stepField) {
    const stepId = stepField.dataset.stepId;
    const label = stepField.dataset.stepField;
    getStepValues(stepId)[label] = stepField.value;
    saveLtoWorkspace();
    return;
  }

  if (event.target.closest("#leadIntakeForm")) updateLeadPreview();
});

document.addEventListener("paste", (event) => {
  const stepDropzone = event.target.closest("[data-step-dropzone]");
  const stepOcrPanel = event.target.closest(".step-capture-module");
  const stepId = stepDropzone?.dataset.stepDropzone || stepOcrPanel?.querySelector("[data-step-ocr-text]")?.dataset.stepOcrText;
  if (!event.target.closest("[data-lto-dropzone]") && !event.target.closest(".fabric-ocr-panel") && !stepId) return;
  const file = [...(event.clipboardData?.items || [])]
    .find((item) => item.type.startsWith("image/"))
    ?.getAsFile();
  if (file && stepId) recognizeStepImage(stepId, file);
  else if (file) recognizeFabricImage(file);
});

document.addEventListener("dragover", (event) => {
  if (!event.target.closest("[data-lto-dropzone]") && !event.target.closest("[data-step-dropzone]")) return;
  event.preventDefault();
});

document.addEventListener("drop", (event) => {
  const stepDropzone = event.target.closest("[data-step-dropzone]");
  if (!event.target.closest("[data-lto-dropzone]") && !stepDropzone) return;
  event.preventDefault();
  const file = [...(event.dataTransfer?.files || [])].find((item) => item.type.startsWith("image/"));
  if (file && stepDropzone) recognizeStepImage(stepDropzone.dataset.stepDropzone, file);
  else if (file) recognizeFabricImage(file);
});

document.addEventListener("reset", (event) => {
  if (event.target.id === "leadIntakeForm") {
    window.setTimeout(updateLeadPreview, 0);
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "leadIntakeForm") return;
  event.preventDefault();

  const draft = getLeadDraft(event.target);
  const evaluation = evaluateLead(draft);
  const record = {
    id: makeLeadId(),
    createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
    ...draft,
    status: evaluation.status === "可入池" ? "已入池" : evaluation.status,
    statusTone: evaluation.tone,
    missing: evaluation.missing,
    duplicateId: evaluation.duplicate?.id || "",
  };

  leadRecords.push(record);
  saveLeadRecords();
  renderLeadTool();
});

backToLevel1.addEventListener("click", () => {
  level2Panel.hidden = true;
  stageSummary.scrollIntoView({ behavior: "smooth", block: "center" });
});

playToggle.addEventListener("click", () => {
  playing = !playing;
  renderAll();
  startTimer();
});

assertFlowData();
renderNeuralField();
renderAll();
startTimer();
