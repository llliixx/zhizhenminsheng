const appState = {
  lang: "zh-Hans",
  isLoggedIn: false,
  role: "manager",
  data: null
};

const translations = {
  "zh-Hans": {
    siteName: "智诊民生·12345接诉即办服务平台",
    siteSub: "民生诉求智能预测与未诉先办平台",
    email: "邮箱",
    login: "登录",
    navHome: "首页",
    navCockpit: "预测驾驶舱",
    navRepeat: "重复诉求",
    navRisk: "风险预警",
    navIntervention: "干预追踪",
    navPolicy: "政策法规",
    navService: "政务服务",
    heroTitle: "让城市治理从“接诉即办”升级到“未诉先办”",
    heroDesc:
      "基于12345历史诉求、时空分布和外部因子，提前识别高发问题、重复问题和升级风险，辅助部门主动治理。",
    imageNews: "图文播报",
    imgSourceGov: "图片来源：中国政府网公开页面元素",
    importantDocs: "接诉即办要文要事",
    latestPolicy: "最新政策",
    policyInterpretation: "政策解读",
    publicMessage: "民众留言处",
    messageBlock1Title: "环境与市容",
    messageBlock1Desc: "聚焦垃圾清运、噪声扰民、占道经营等高频民生问题。",
    messageBlock2Title: "住房与物业",
    messageBlock2Desc: "受理供暖故障、电梯维保、公共设施损坏等诉求。",
    messageBlock3Title: "交通与出行",
    messageBlock3Desc: "提交拥堵治理、停车管理、道路安全等建议与投诉。",
    govBroadcast: "政务联播",
    latestForecast: "最新预测",
    loginTitle: "平台登录",
    loginHint: "请输入单位与工号进入业务系统",
    unit: "登录单位",
    staffId: "工号",
    userRole: "用户角色",
    roleManager: "管理者",
    roleWorker: "工作者",
    enterSystem: "进入系统",
    tabCockpit: "预测驾驶舱",
    tabRepeat: "重复诉求分析",
    tabRisk: "风险预警工单",
    tabIntervention: "干预效果追踪",
    logout: "退出",
    kpiToday: "今日诉求量",
    kpiTrend: "本周预测趋势",
    kpiProactive: "主动治理率",
    kpiRepeat: "重复诉求率",
    chartTrend: "未来7天诉求量趋势",
    chartType: "诉求类型分布",
    chartHeatmap: "热点区域热力图（网格模拟）",
    latestAlerts: "最新预警",
    repeatClusterTitle: "重复诉求聚类列表",
    riskListTitle: "风险预警工单列表",
    interventionFlow: "闭环流程：预警 → 干预 → 评估 → 模型迭代",
    interventionTrackTitle: "干预效果追踪",
    modelUpdateTitle: "模型迭代记录",
    workerTodoTitle: "工作者处置任务",
    workerCaseTitle: "工作者重点工单详情",
    managerRootCause: "管理者根因治理建议",
    colIssue: "问题",
    colCount: "重复次数",
    colRange: "时空范围",
    colCause: "根因建议",
    colAction: "操作",
    colLevel: "等级",
    colTitle: "标题",
    colScore: "风险分",
    colPeople: "涉及人数",
    colLimit: "处置时限",
    typeHeating: "供暖",
    typeTraffic: "交通",
    typeEnv: "环境",
    typeProperty: "物业",
    typeOther: "其他"
  },
  "zh-Hant": {
    siteName: "智診民生·12345接訴即辦服務平台",
    siteSub: "民生訴求智能預測與未訴先辦平台",
    email: "郵箱",
    login: "登錄",
    navHome: "首頁",
    navCockpit: "預測駕駛艙",
    navRepeat: "重複訴求",
    navRisk: "風險預警",
    navIntervention: "干預追蹤",
    navPolicy: "政策法規",
    navService: "政務服務",
    heroTitle: "讓城市治理從「接訴即辦」升級到「未訴先辦」",
    heroDesc:
      "基於12345歷史訴求、時空分佈和外部因子，提前識別高發問題、重複問題和升級風險，輔助部門主動治理。",
    imageNews: "圖文播報",
    imgSourceGov: "圖片來源：中國政府網公開頁面元素",
    importantDocs: "接訴即辦要文要事",
    latestPolicy: "最新政策",
    policyInterpretation: "政策解讀",
    publicMessage: "民眾留言處",
    messageBlock1Title: "環境與市容",
    messageBlock1Desc: "聚焦垃圾清運、噪聲擾民、佔道經營等高頻民生問題。",
    messageBlock2Title: "住房與物業",
    messageBlock2Desc: "受理供暖故障、電梯維保、公共設施損壞等訴求。",
    messageBlock3Title: "交通與出行",
    messageBlock3Desc: "提交擁堵治理、停車管理、道路安全等建議與投訴。",
    govBroadcast: "政務聯播",
    latestForecast: "最新預測",
    loginTitle: "平台登錄",
    loginHint: "請輸入單位與工號進入業務系統",
    unit: "登錄單位",
    staffId: "工號",
    userRole: "用戶角色",
    roleManager: "管理者",
    roleWorker: "工作者",
    enterSystem: "進入系統",
    tabCockpit: "預測駕駛艙",
    tabRepeat: "重複訴求分析",
    tabRisk: "風險預警工單",
    tabIntervention: "干預效果追蹤",
    logout: "退出",
    kpiToday: "今日訴求量",
    kpiTrend: "本週預測趨勢",
    kpiProactive: "主動治理率",
    kpiRepeat: "重複訴求率",
    chartTrend: "未來7天訴求量趨勢",
    chartType: "訴求類型分佈",
    chartHeatmap: "熱點區域熱力圖（網格模擬）",
    latestAlerts: "最新預警",
    repeatClusterTitle: "重複訴求聚類列表",
    riskListTitle: "風險預警工單列表",
    interventionFlow: "閉環流程：預警 → 干預 → 評估 → 模型迭代",
    interventionTrackTitle: "干預效果追蹤",
    modelUpdateTitle: "模型迭代記錄",
    workerTodoTitle: "工作者處置任務",
    workerCaseTitle: "工作者重點工單詳情",
    managerRootCause: "管理者根因治理建議"
  },
  en: {
    siteName: "Smart Livelihood 12345 Service Platform",
    siteSub: "AI Predictive Governance and Proactive Response System",
    email: "Mail",
    login: "Login",
    navHome: "Home",
    navCockpit: "Prediction Cockpit",
    navRepeat: "Repeated Complaints",
    navRisk: "Risk Alerts",
    navIntervention: "Intervention",
    navPolicy: "Policies",
    navService: "Public Service",
    heroTitle: "Upgrade city governance from reactive to proactive",
    heroDesc:
      "Predict issue peaks, repeated complaints and escalation risks from 12345 data, weather and spatiotemporal trends.",
    imageNews: "Visual News",
    imgSourceGov: "Source: Public government portal resources",
    importantDocs: "Key Governance Updates",
    latestPolicy: "Latest Policies",
    policyInterpretation: "Policy Interpretation",
    publicMessage: "Public Message Zone",
    messageBlock1Title: "Environment & Urban Order",
    messageBlock1Desc: "Cover waste, noise complaints and street occupation issues.",
    messageBlock2Title: "Housing & Property",
    messageBlock2Desc: "Handle heating, elevator maintenance and facility complaints.",
    messageBlock3Title: "Traffic & Mobility",
    messageBlock3Desc: "Collect congestion, parking and road safety suggestions.",
    govBroadcast: "Government Broadcast",
    latestForecast: "Latest Forecast",
    loginTitle: "Platform Login",
    loginHint: "Enter your unit and staff ID to continue",
    unit: "Unit",
    staffId: "Staff ID",
    userRole: "Role",
    roleManager: "Manager",
    roleWorker: "Worker",
    enterSystem: "Enter System",
    tabCockpit: "Prediction Cockpit",
    tabRepeat: "Repeated Complaint Analysis",
    tabRisk: "Risk Alert Work Orders",
    tabIntervention: "Intervention Tracking",
    logout: "Logout",
    kpiToday: "Today's Volume",
    kpiTrend: "Weekly Trend",
    kpiProactive: "Proactive Governance Rate",
    kpiRepeat: "Repeated Complaint Rate",
    chartTrend: "7-Day Forecast Trend",
    chartType: "Issue Type Distribution",
    chartHeatmap: "Hotspot Heatmap",
    latestAlerts: "Latest Alerts",
    repeatClusterTitle: "Repeated Complaint Clusters",
    riskListTitle: "Risk Work Order List",
    interventionFlow: "Loop: Alert -> Intervention -> Evaluation -> Model Update",
    interventionTrackTitle: "Intervention Tracking",
    modelUpdateTitle: "Model Iteration Logs",
    workerTodoTitle: "Worker Tasks",
    workerCaseTitle: "Worker Case Details",
    managerRootCause: "Root Cause Governance Suggestions"
  }
};

const fallbackData = {
  home: {
    imageNews: [
      {
        title: "国务院新闻发布会：持续优化政务服务",
        img: "https://www.gov.cn/govweb/xhtml/2016gov/images/public_icon.jpg",
        link: "https://www.gov.cn/"
      },
      {
        title: "新闻联播：各地推进城市精细化治理",
        img: "https://p3.img.cctvpic.com/photoworkspace/contentimg/2020/03/03/2020030309150549257.jpg",
        link: "https://tv.cctv.com/lm/xwlb/"
      },
      {
        title: "北京市持续推进“接诉即办”改革",
        img: "https://www.beijing.gov.cn/beijinggov/zwzt/2020zt/jieyiban/img/logo.png",
        link: "https://www.beijing.gov.cn/"
      }
    ],
    docs: [
      {
        text: "北京市推进接诉即办改革，完善“每月一题”机制",
        link: "https://www.beijing.gov.cn/"
      },
      {
        text: "国务院办公厅印发关于优化政务服务的指导意见",
        link: "https://www.gov.cn/zhengce/content/2024-01/09/content_6924620.htm"
      },
      {
        text: "国家数据局推进公共数据资源开发利用",
        link: "https://www.gov.cn/"
      }
    ],
    policy: [
      {
        text: "《关于进一步优化政务服务提升行政效能推动“高效办成一件事”的指导意见》",
        link: "https://www.gov.cn/zhengce/2024-01/16/content_6926722.htm"
      },
      { text: "《城市排水防涝能力提升行动方案》", link: "https://www.gov.cn/" },
      { text: "《关于加强社区治理体系和治理能力现代化建设的意见》", link: "https://www.gov.cn/" }
    ],
    interpretation: [
      {
        text: "“高效办成一件事”如何推动政务服务流程再造",
        link: "https://www.gov.cn/zhengce/2024-01/16/content_6926722.htm"
      },
      { text: "未诉先办：从被动受理走向主动治理的实践路径", link: "https://www.beijing.gov.cn/" },
      { text: "AI在城市治理中的边界、治理伦理与可解释性", link: "https://www.gov.cn/" }
    ],
    broadcast: [
      { text: "北京：发布高温天气民生保障工作调度机制", link: "https://www.beijing.gov.cn/" },
      { text: "住建部门：开展老旧小区电梯安全专项排查", link: "https://www.mohurd.gov.cn/" },
      { text: "水务部门：汛前完成重点泵站检修与演练", link: "https://www.mwr.gov.cn/" }
    ],
    forecasts: [
      "未来14天供暖类诉求预计上升 <strong>15%</strong>，重点关注朝阳、海淀北部片区。",
      "本周末暴雨概率增加，地下空间积水相关诉求风险等级提升至 <strong>橙色</strong>。",
      "五一前后交通类诉求峰值预计达 <strong>4,100</strong> 件/日，建议提前发布绕行指引。"
    ]
  },
  dashboard: {
    kpis: [
      { label: "今日诉求量", value: "3,482" },
      { label: "本周预测趋势", value: "+10.8%" },
      { label: "主动治理率", value: "70.1%" },
      { label: "重复诉求率", value: "17.3%" }
    ],
    trend7d: [3020, 3150, 3280, 3210, 3400, 3540, 3482],
    heatmap: [0.12, 0.24, 0.33, 0.55, 0.68, 0.74, 0.42, 0.28, 0.6, 0.88, 0.52, 0.35],
    alerts: [
      "朝阳区望京街道 | 供暖温差投诉预警（红）",
      "海淀区学院路街道 | 夜间施工扰民预警（橙）",
      "丰台区右安门街道 | 排水不畅预警（黄）"
    ],
    workerTasks: [
      "2小时内完成望京片区热力站巡检并上传照片",
      "联系街道网格员核查夜间施工许可",
      "复核积水泵站通电状态并反馈处置结果"
    ],
    repeat: [
      {
        issue: "某小区供暖不达标",
        count: 34,
        range: "近14天 / 东坝片区",
        cause: "热力站平衡阀排查，纳入“每月一题”",
        action: "生成报告"
      }
    ],
    managerSuggestions: [
      "将供暖低温反复诉求列入区级“每月一题”，明确住建和热力企业联合整改计划。",
      "针对停车拥堵问题设置跨部门周报，统一时段和区域整治策略。",
      "对高频噪声点位引入智能声级监测，提高执法证据效率。"
    ],
    risk: [
      {
        level: "红",
        title: "“集体维权”关键词触发：物业费争议升级",
        score: 92,
        people: "120+",
        limit: "2小时"
      }
    ],
    workerCases: [
      "工单#R-90211：涉及海淀某小区72户，需完成入户核查及政策解释。",
      "工单#R-90218：排水风险点位已定位，需协调物业启动应急泵。",
      "工单#R-90222：舆情升温，建议同步发布情况通报。"
    ],
    interventions: [
      { item: "供暖不达标投诉", before: 148, after: 79, change: "-46.6%", result: "显著改善" },
      { item: "地下车库积水诉求", before: 62, after: 28, change: "-54.8%", result: "显著改善" },
      { item: "夜间施工噪声", before: 84, after: 56, change: "-33.3%", result: "持续跟踪" }
    ],
    modelUpdates: [
      "2026-04-12：新增“集体+维权+停水”组合词风险特征，召回率提升6.8%。",
      "2026-04-15：引入降雨强度分层特征，防汛诉求预测误差下降12%。",
      "2026-04-16：重复诉求聚类增加小区边界约束，误聚类下降9%。"
    ]
  }
};

const pages = {
  home: document.querySelector("#homePage"),
  login: document.querySelector("#loginPage"),
  dashboard: document.querySelector("#dashboardPage")
};

async function loadData() {
  try {
    const res = await fetch("./data/platform-data.json");
    if (!res.ok) throw new Error("Data fetch failed");
    return await res.json();
  } catch (error) {
    return fallbackData;
  }
}

function renderNews(targetId, items) {
  const ul = document.querySelector(targetId);
  ul.innerHTML = items
    .map((item) => `<li><a href="${item.link}" target="_blank">${item.text}</a></li>`)
    .join("");
}

function renderImageNews(items) {
  const wrapper = document.querySelector("#imageNewsList");
  wrapper.innerHTML = items
    .map(
      (item) => `
      <a class="image-news-item" href="${item.link}" target="_blank">
        <img src="${item.img}" alt="${item.title}" onerror="this.style.display='none'" />
        <span>${item.title}</span>
      </a>
    `
    )
    .join("");
}

function renderForecast(items) {
  const wrapper = document.querySelector("#forecastCards");
  wrapper.innerHTML = items.map((item) => `<article class="forecast-item">${item}</article>`).join("");
}

function setLanguage(lang) {
  appState.lang = lang;
  const map = translations[lang];
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (map[key]) node.textContent = map[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  updateRoleChip();
}

function switchPage(name) {
  Object.values(pages).forEach((page) => page.classList.remove("active"));
  pages[name].classList.add("active");
}

function updateRoleChip() {
  const chip = document.querySelector("#currentRoleChip");
  if (!chip) return;
  const roleText =
    appState.role === "manager"
      ? appState.lang === "en"
        ? "Manager View"
        : "管理者视图"
      : appState.lang === "en"
      ? "Worker View"
      : "工作者视图";
  chip.textContent = roleText;
}

function applyRoleView() {
  document.body.dataset.role = appState.role;
  updateRoleChip();
}

function renderKPIs(kpis) {
  const grid = document.querySelector("#kpiGrid");
  grid.innerHTML = kpis
    .map((item) => `<div class="kpi"><p>${item.label}</p><strong>${item.value}</strong></div>`)
    .join("");
}

function renderLineChart(data) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data
    .map((v, i) => {
      const x = 40 + i * 80;
      const y = 150 - ((v - min) / (max - min || 1)) * 110;
      return `${x},${y}`;
    })
    .join(" ");

  const svg = `<svg class="line-svg" viewBox="0 0 560 180" aria-label="trend">
      <line x1="40" y1="10" x2="40" y2="160" stroke="#9ab5d8"></line>
      <line x1="40" y1="160" x2="540" y2="160" stroke="#9ab5d8"></line>
      <polyline points="${points}" fill="none" stroke="#c31e1e" stroke-width="3"></polyline>
      ${data
        .map((v, i) => {
          const x = 40 + i * 80;
          const y = 150 - ((v - min) / (max - min || 1)) * 110;
          return `<circle cx="${x}" cy="${y}" r="4" fill="#1f4f88"></circle><text x="${x -
            14}" y="174" font-size="11" fill="#36577f">D${i + 1}</text>`;
        })
        .join("")}
    </svg>`;
  document.querySelector("#lineChart").innerHTML = svg;
}

function renderHeatmap(vals) {
  const grid = document.querySelector("#heatmapGrid");
  const list = vals.length >= 24 ? vals : vals.concat(vals);
  grid.innerHTML = list
    .slice(0, 24)
    .map((n) => {
      const red = Math.floor(255 * n);
      const blue = Math.floor(230 - 140 * n);
      const color = `rgb(${red}, 75, ${blue})`;
      return `<div class="heat" style="background:${color}" title="${Math.round(n * 100)}"></div>`;
    })
    .join("");
}

function renderAlertList(items) {
  document.querySelector("#alertList").innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderRepeatTable(items) {
  document.querySelector("#repeatTableBody").innerHTML = items
    .map(
      (item) => `<tr>
      <td>${item.issue}</td>
      <td>${item.count}</td>
      <td>${item.range}</td>
      <td>${item.cause}</td>
      <td><button>${item.action}</button></td>
    </tr>`
    )
    .join("");
}

function renderRiskTable(items) {
  const levelClass = { 红: "red", 橙: "orange", 黄: "yellow", 蓝: "blue" };
  document.querySelector("#riskTableBody").innerHTML = items
    .map(
      (item) => `<tr>
      <td><span class="badge ${levelClass[item.level] || "blue"}">${item.level}</span></td>
      <td>${item.title}</td>
      <td>${item.score}</td>
      <td>${item.people}</td>
      <td>${item.limit}</td>
      <td><button>一键派单</button></td>
    </tr>`
    )
    .join("");
}

function renderCards(targetId, items) {
  document.querySelector(targetId).innerHTML = items.map((item) => `<article class="forecast-item">${item}</article>`).join("");
}

function renderInterventions(items) {
  document.querySelector("#interventionTableBody").innerHTML = items
    .map(
      (item) => `<tr>
      <td>${item.item}</td>
      <td>${item.before}</td>
      <td>${item.after}</td>
      <td>${item.change}</td>
      <td>${item.result}</td>
    </tr>`
    )
    .join("");
}

function renderDashboard() {
  const data = appState.data.dashboard;
  renderKPIs(data.kpis);
  renderLineChart(data.trend7d);
  renderHeatmap(data.heatmap);
  renderAlertList(data.alerts);
  renderRepeatTable(data.repeat);
  renderRiskTable(data.risk);
  renderCards("#managerRootCauseCards", data.managerSuggestions);
  renderCards("#workerCaseDetails", data.workerCases);
  renderInterventions(data.interventions);
  document.querySelector("#modelUpdateList").innerHTML = data.modelUpdates.map((x) => `<li>${x}</li>`).join("");
  const workerTaskList = document.querySelector("#workerTaskList");
  workerTaskList.innerHTML = data.workerTasks.map((x) => `<li>${x}</li>`).join("");
}

function renderHome() {
  const data = appState.data.home;
  renderImageNews(data.imageNews);
  renderNews("#docsList", data.docs);
  renderNews("#policyList", data.policy);
  renderNews("#interpretationList", data.interpretation);
  renderNews("#broadcastList", data.broadcast);
  renderForecast(data.forecasts);
}

function bindEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  document.querySelector("#gotoLogin").addEventListener("click", () => switchPage("login"));
  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    appState.isLoggedIn = true;
    appState.role = document.querySelector("#roleInput").value;
    applyRoleView();
    switchPage("dashboard");
  });
  document.querySelector("#logoutBtn").addEventListener("click", () => {
    appState.isLoggedIn = false;
    appState.role = "manager";
    applyRoleView();
    switchPage("home");
  });
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.tab;
      document
        .querySelectorAll(".tab-panel")
        .forEach((panel) => panel.classList.toggle("active", panel.id === key));
    });
  });
}

async function init() {
  appState.data = await loadData();
  renderHome();
  renderDashboard();
  bindEvents();
  setLanguage("zh-Hans");
  applyRoleView();
}

init();
