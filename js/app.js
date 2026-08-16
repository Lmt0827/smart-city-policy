// 国内政策数据
const domesticPolicies = [
    {
        id: 'd1',
        date: '2026-08-15',
        title: '广东省推进城市全域数字化转型建设智慧城市行动方案',
        type: 'local',
        publisher: '广东省政务服务和数据管理局、省委社会工作部、省委政法委等12部门',
        supervisor: '广东省人民政府',
        url: 'https://www.smartcity.team/policies/smartcitypolicies/广东省城市全域数字化转型方案/',
        requirements: '部署3方面21项具体任务，加速智能充电桩建设及停车设施智能化改造，推进社区消防监测预警、远程消防监控、高层消防预警、高空抛物监测等数字化安全管理模式。在广州、深圳、佛山、东莞落地一批先进可用、自主可控城市大模型。',
        diff: '首次明确提出"城市大模型"概念并在4个重点城市试点；将停车设施智能化与充电基础设施统筹规划；新增高空抛物监测等新型城市安全治理场景。相比2025年版本，从单一数字化转向"AI+数据"双轮驱动。'
    },
    {
        id: 'd2',
        date: '2026-08-13',
        title: '国家人工智能合作发展行动计划',
        type: 'national',
        publisher: '国家发展和改革委员会、国家数据局等',
        supervisor: '国务院',
        url: 'https://cdoview.cn/policy',
        requirements: '实施优质数据供给行动，推进数据跨境流动，在部分领域建设运营跨境可信数据空间。协同构建高质量语料库和行业高质量数据集，推动多语种语料共建共享。实施智能算力普惠行动，推动智能算力设施联通，面向发展中国家提供普惠智算服务。',
        diff: '首次将"跨境可信数据空间"纳入国家行动计划；明确提出面向发展中国家提供普惠智算服务，体现国际合作新导向；强调多语种语料共建，服务于全球AI创新。'
    },
    {
        id: 'd3',
        date: '2026-08-13',
        title: '成都市深入实施"人工智能+"行动方案',
        type: 'local',
        publisher: '成都市人民政府',
        supervisor: '四川省人民政府',
        url: 'https://cdoview.cn/policy',
        requirements: '到2027年人工智能核心产业规模突破2600亿元、增速超30%。实施100个"创新产品"和100个示范应用场景"双百"工程。明确将具身智能、智能驾驶等列为重点攻关方向。',
        diff: '成都版方案最大亮点是将"具身智能"和"智能驾驶"列为重点攻关方向，紧跟前沿技术趋势；设定2600亿产业规模目标，在中西部城市中目标最高；"双百"工程将产品与场景绑定推进。'
    },
    {
        id: 'd4',
        date: '2026-08-05',
        title: '数字衢州"十五五"实施方案',
        type: 'local',
        publisher: '衢州市人民政府',
        supervisor: '浙江省人民政府',
        url: 'https://www.smartcity.team/policies/smartcitypolicies/digtquzhou155plan/',
        requirements: '到2030年，打造浙西实数融合发展示范区，实现数字经济核心产业增加值达280亿元，引育数据企业超40家，打造形成"数据要素×"典型案例超200个。将衢州放在"浙皖闽赣四省边际"的区域坐标中谋划数字化发展。',
        diff: '与一般城市数字化规划相比，最鲜明特点是区域协同定位——放在四省边际坐标中谋划；明确提出"实数融合"概念，强调实体经济与数字经济深度融合；200个"数据要素×"案例目标量化清晰。'
    },
    {
        id: 'd5',
        date: '2026-08-03',
        title: '数字闵行建设"十五五"规划',
        type: 'local',
        publisher: '闵行区人民政府',
        supervisor: '上海市人民政府',
        url: 'https://www.smartcity.team/policies/smartcitypolicies/数字闵行建设十五五规划/',
        requirements: '到2030年智能化应用在政务领域普及率达100%，打造行业数据集数量150个以上，构建"4+6+N"整体智治体系。全面推进城市运行"一网统管"、政务服务"一网通办"。',
        diff: '提出"4+6+N"整体智治体系架构，是对城市治理模式的系统性重构；政务智能化普及率100%目标明确；150个以上行业数据集目标体现数据要素市场化配置思路。'
    },
    {
        id: 'd6',
        date: '2026-07-30',
        title: '"数字黄浦"建设"十五五"规划',
        type: 'local',
        publisher: '上海市黄浦区数据局',
        supervisor: '黄浦区人民政府',
        url: 'https://www.smartcity.team/policies/smartcitypolicies/数字黄浦建设十五五规划/',
        requirements: '以"人工智能+"与"数据要素×"为主要抓手，加快实现"链接国际化、数据价值化、应用智能化"。推进黄浦城区全域数字化转型向纵深突破。',
        diff: '中心城区版数字化转型规划，突出"链接国际化"——利用黄浦外滩金融集聚带优势推进跨境数据流通；"数据价值化"强调金融等核心产业的数据资产化；双抓手策略（AI+与数据要素×）与市级规划形成差异化。'
    },
    {
        id: 'd7',
        date: '2026-08-01',
        title: '2026年湖北省"数智+"场景育新行动智慧城市机会清单',
        type: 'local',
        publisher: '湖北省发展和改革委员会、湖北省数据局',
        supervisor: '湖北省人民政府',
        url: 'https://sjj.hubei.gov.cn/bmdt/tzgg/202604/P020260423539722658121.pdf',
        requirements: '发布场景机会清单，包括房屋安全风险评估与预警模型（响应时间≤3秒，仿真准确率≥92%）、城市运行感知场景、智慧交通协同场景等。建成湖北场景创新服务平台，每年为企业提供1000次以上场景服务。',
        diff: '以"场景清单"方式推动智慧城市建设，从"给资金"转向"给机会"；明确技术指标要求（如3秒响应、92%准确率）；场景服务平台模式实现供需精准对接。'
    }
];

// 国外政策数据
const internationalPolicies = [
    {
        id: 'i1',
        date: '2026-08-14',
        title: '泰国加速智慧城市建设认证计划',
        country: '泰国',
        publisher: '泰国数字经济和社会部',
        url: 'https://thaitimes.com/thailand-accelerates-smart-city-drive-37-certified-target-set-at-105-by-2027',
        requirements: '目前已有37个城市获得智慧城市认证，计划到2027年将智慧城市网络扩展至105个。认证标准包括城市发展基准完成度超过50%。新获认证的"普吉硅谷"加入孔敬、罗勇旺禅谷、清莱、呵叻和曼谷等先行城市行列。',
        diff: '从试点转向规模化推广，认证标准明确（50%基准完成度）；"普吉硅谷"模式强调产业驱动型智慧城市建设，与早期基础设施导向形成对比。'
    },
    {
        id: 'i2',
        date: '2026-08-14',
        title: '胡志明市智慧城市发展计划（2026-2030年）',
        country: '越南',
        publisher: '胡志明市人民委员会',
        url: 'https://news.tuoitre.vn/ho-chi-minh-city-targets-free-public-wi-fi-for-all-by-2030-in-smart-city-push',
        requirements: '计划到2030年实现全市免费公共Wi-Fi覆盖，5G移动网络覆盖95%人口。制定2026-2030年智慧城市发展计划，远景规划至2045年。',
        diff: '首次将"免费公共Wi-Fi全覆盖"作为政府承诺写入城市规划；5G覆盖率95%目标在东南亚城市中较为领先；2045年远景与越南国家发展战略同步。'
    },
    {
        id: 'i3',
        date: '2026-08-14',
        title: '旁遮普省安全智慧城市项目扩展计划',
        country: '巴基斯坦',
        publisher: '旁遮普省政府',
        url: 'https://dailytimes.com.pk/1538632/punjab-to-expand-scope-to-safe-smart-cities-project-to-every-tehsil-and-uc/',
        requirements: '将安全智慧城市项目扩展到全省每个乡（Tehsil）和联盟理事会（UC），在警局和主要公共场所安装1500个紧急求助按钮。8月14日独立日当天启动全省综合安全城市网络。',
        diff: '从城市中心向基层行政单元全面下沉，覆盖粒度达到乡级；1500个紧急按钮体现公共安全优先策略；与国家独立日绑定启动，具有强烈政治象征意义。'
    },
    {
        id: 'i4',
        date: '2026-08-07',
        title: '"智慧城市"和"智慧区域"建设方法更新',
        country: '哈萨克斯坦',
        publisher: '人工智能和数字发展部',
        url: 'https://www.zakon.kz/pravo/6528120-postroenie-smartgorodov-i-smartregionov-v-rk-metodiku-obnovili.html',
        requirements: '人工智能和数字发展部部长签署命令，批准新版《智慧城市和智慧区域建设方法》。更新建设标准、评估指标和实施路径。',
        diff: '方法学更新强调从"城市建设"扩展到"区域建设"，覆盖范围更广；由AI和数字发展部主导（而非传统建设部门），体现技术驱动导向；新版方法学可能融入AI治理要求。'
    }
];

// 页面切换
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn[data-page]');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.remove('active'));
            document.getElementById(page).classList.add('active');
            btn.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // PDF导出
    document.getElementById('pdfBtn').addEventListener('click', exportPDF);
}

// 渲染国内时间线
function renderDomesticTimeline() {
    const container = document.getElementById('domesticTimeline');
    const sorted = [...domesticPolicies].sort((a, b) => new Date(b.date) - new Date(a.date));
    container.innerHTML = sorted.map(p => `
        <div class="timeline-item">
            <div class="timeline-date">${p.date}</div>
            <div class="timeline-title">${p.title}</div>
            <div class="timeline-desc">${p.requirements.substring(0, 120)}...</div>
            <div class="timeline-source">
                <a href="${p.url}" target="_blank">查看政策原文 &rarr;</a>
            </div>
        </div>
    `).join('');
}

// 渲染国外时间线
function renderInternationalTimeline() {
    const container = document.getElementById('internationalTimeline');
    const sorted = [...internationalPolicies].sort((a, b) => new Date(b.date) - new Date(a.date));
    container.innerHTML = sorted.map(p => `
        <div class="timeline-item">
            <div class="timeline-date">${p.date} · ${p.country}</div>
            <div class="timeline-title">${p.title}</div>
            <div class="timeline-desc">${p.requirements.substring(0, 120)}...</div>
            <div class="timeline-source">
                <a href="${p.url}" target="_blank">查看政策原文 &rarr;</a>
            </div>
        </div>
    `).join('');
}

// 渲染国内政策列表
function renderDomesticPolicies(filter = 'all') {
    const container = document.getElementById('domesticPolicyList');
    const filtered = filter === 'all' ? domesticPolicies : domesticPolicies.filter(p => p.type === filter);
    const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = sorted.map(p => `
        <div class="policy-card" data-type="${p.type}">
            <div class="policy-header">
                <div>
                    <span class="policy-type type-${p.type}">${p.type === 'national' ? '国家政策' : '地方政策'}</span>
                    <h3 class="policy-title">${p.title}</h3>
                </div>
                <span class="policy-date">${p.date}</span>
            </div>
            <div class="policy-body">
                <div class="policy-detail-row">
                    <span class="policy-detail-label">发布单位</span>
                    <span class="policy-detail-value">${p.publisher}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">监督单位</span>
                    <span class="policy-detail-value">${p.supervisor}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">政策要求</span>
                    <span class="policy-detail-value">${p.requirements}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">数据来源</span>
                    <span class="policy-detail-value"><a href="${p.url}" target="_blank">${p.url}</a></span>
                </div>
                <div class="policy-diff">
                    <div class="policy-diff-title">与前政策的详细区别</div>
                    <div class="policy-diff-content">${p.diff}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染国外政策列表
function renderInternationalPolicies() {
    const container = document.getElementById('internationalPolicyList');
    const sorted = [...internationalPolicies].sort((a, b) => new Date(b.date) - new Date(a.date));

    container.innerHTML = sorted.map(p => `
        <div class="policy-card">
            <div class="policy-header">
                <div>
                    <span class="policy-type type-international">${p.country}</span>
                    <h3 class="policy-title">${p.title}</h3>
                </div>
                <span class="policy-date">${p.date}</span>
            </div>
            <div class="policy-body">
                <div class="policy-detail-row">
                    <span class="policy-detail-label">发布国家</span>
                    <span class="policy-detail-value">${p.country}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">发布单位</span>
                    <span class="policy-detail-value">${p.publisher}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">政策要求</span>
                    <span class="policy-detail-value">${p.requirements}</span>
                </div>
                <div class="policy-detail-row">
                    <span class="policy-detail-label">数据来源</span>
                    <span class="policy-detail-value"><a href="${p.url}" target="_blank">${p.url}</a></span>
                </div>
                <div class="policy-diff">
                    <div class="policy-diff-title">与前政策的详细区别</div>
                    <div class="policy-diff-content">${p.diff}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// 过滤器
function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderDomesticPolicies(btn.dataset.filter);
        });
    });
}

// PDF导出
function exportPDF() {
    const btn = document.getElementById('pdfBtn');
    const originalText = btn.textContent;
    btn.textContent = '生成中...';
    btn.disabled = true;

    document.body.classList.add('pdf-exporting');

    // 临时显示所有页面
    const pages = document.querySelectorAll('.page');
    const activePage = document.querySelector('.page.active');
    pages.forEach(p => p.style.display = 'block');

    const element = document.getElementById('mainContent');
    const opt = {
        margin: [15, 15, 15, 15],
        filename: `智慧城市政策日报_2026-08-17.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            logging: false,
            backgroundColor: '#ffffff'
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        pages.forEach(p => p.style.display = '');
        if (activePage) activePage.classList.add('active');
        document.body.classList.remove('pdf-exporting');
        btn.textContent = originalText;
        btn.disabled = false;
    }).catch(err => {
        console.error('PDF export error:', err);
        pages.forEach(p => p.style.display = '');
        if (activePage) activePage.classList.add('active');
        document.body.classList.remove('pdf-exporting');
        btn.textContent = originalText;
        btn.disabled = false;
        alert('PDF生成失败，请使用浏览器打印功能（Ctrl+P）保存为PDF。');
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderDomesticTimeline();
    renderInternationalTimeline();
    renderDomesticPolicies();
    renderInternationalPolicies();
    initFilters();
});
