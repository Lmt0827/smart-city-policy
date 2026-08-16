// 注册ChartDataLabels插件
Chart.register(ChartDataLabels);

// 关键词频率数据（基于所有政策文本分析）
const keywordData = {
    labels: ['人工智能', '数字化转型', '数据要素', '智慧城市', '大模型', '5G/网络', '场景应用', '算力', '安全治理', '跨境数据'],
    domestic: [5, 6, 4, 5, 2, 1, 3, 2, 2, 1],
    international: [1, 2, 0, 4, 0, 2, 1, 0, 2, 0]
};

// 近6个月政策发布趋势
const trendData = {
    months: ['2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08'],
    domestic: [3, 4, 2, 3, 5, 7],
    international: [1, 2, 1, 2, 3, 4]
};

// 热点建设内容分布
const hotspotData = {
    labels: ['AI与大模型', '数据要素', '数字基础设施', '城市治理', '公共服务', '安全韧性', '跨境合作', '产业经济'],
    values: [22, 16, 18, 15, 12, 10, 5, 12]
};

// 国内外关注点对比
const compareData = {
    labels: ['人工智能', '基础设施', '数据治理', '安全监控', '市民服务', '产业培育', '区域协同'],
    domestic: [85, 70, 80, 60, 65, 75, 70],
    international: [45, 85, 40, 90, 70, 50, 35]
};

// 通用图表配置
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: {
                font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 12 },
                color: '#1e293b'
            }
        },
        datalabels: {
            font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 11, weight: 'bold' },
            color: '#1e293b'
        }
    }
};

// 初始化关键词频率图（堆叠柱状图）
function initKeywordChart() {
    const ctx = document.getElementById('keywordChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: keywordData.labels,
            datasets: [
                {
                    label: '国内政策',
                    data: keywordData.domestic,
                    backgroundColor: '#1a56db',
                    borderRadius: 6,
                    datalabels: { anchor: 'end', align: 'top' }
                },
                {
                    label: '国外政策',
                    data: keywordData.international,
                    backgroundColor: '#0ea5e9',
                    borderRadius: 6,
                    datalabels: { anchor: 'end', align: 'top' }
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 11 },
                        color: '#64748b'
                    },
                    grid: { display: false }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 11 },
                        color: '#64748b'
                    },
                    grid: { color: '#e2e8f0' }
                }
            },
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    ...commonOptions.plugins.datalabels,
                    formatter: (value) => value > 0 ? value : ''
                }
            }
        }
    });
}

// 初始化趋势图（折线图）
function initTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: trendData.months,
            datasets: [
                {
                    label: '国内政策',
                    data: trendData.domestic,
                    borderColor: '#1a56db',
                    backgroundColor: 'rgba(26, 86, 219, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#1a56db',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    datalabels: { align: 'top', offset: 4 }
                },
                {
                    label: '国外政策',
                    data: trendData.international,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#f59e0b',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    datalabels: { align: 'bottom', offset: 4 }
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                x: {
                    ticks: {
                        font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 12 },
                        color: '#64748b'
                    },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 11 },
                        color: '#64748b',
                        stepSize: 1
                    },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化热点建设内容图（环形图）
function initHotspotChart() {
    const ctx = document.getElementById('hotspotChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: hotspotData.labels,
            datasets: [{
                data: hotspotData.values,
                backgroundColor: [
                    '#1a56db',
                    '#3b82f6',
                    '#0ea5e9',
                    '#06b6d4',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6'
                ],
                borderWidth: 2,
                borderColor: '#fff',
                hoverOffset: 10
            }]
        },
        options: {
            ...commonOptions,
            cutout: '55%',
            plugins: {
                ...commonOptions.plugins,
                datalabels: {
                    color: '#fff',
                    font: { weight: 'bold', size: 12 },
                    formatter: (value, ctx) => {
                        const sum = ctx.dataset.data.reduce((a, b) => a + b, 0);
                        const pct = Math.round((value / sum) * 100) + '%';
                        return pct;
                    }
                }
            }
        }
    });
}

// 初始化国内外对比图（雷达图）
function initCompareChart() {
    const ctx = document.getElementById('compareChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: compareData.labels,
            datasets: [
                {
                    label: '国内关注点',
                    data: compareData.domestic,
                    borderColor: '#1a56db',
                    backgroundColor: 'rgba(26, 86, 219, 0.2)',
                    pointBackgroundColor: '#1a56db',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#1a56db',
                    pointRadius: 4,
                    pointBorderWidth: 2
                },
                {
                    label: '国外关注点',
                    data: compareData.international,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    pointBackgroundColor: '#f59e0b',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#f59e0b',
                    pointRadius: 4,
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: { size: 10 },
                        color: '#64748b',
                        backdropColor: 'transparent'
                    },
                    grid: { color: '#e2e8f0' },
                    angleLines: { color: '#e2e8f0' },
                    pointLabels: {
                        font: { family: "'Noto Sans SC', 'Microsoft YaHei', sans-serif", size: 13, weight: '500' },
                        color: '#1e293b'
                    }
                }
            },
            plugins: {
                ...commonOptions.plugins,
                datalabels: { display: false }
            }
        }
    });
}

// 初始化所有图表
document.addEventListener('DOMContentLoaded', () => {
    // 延迟初始化，确保DOM和Chart.js都就绪
    setTimeout(() => {
        initKeywordChart();
        initTrendChart();
        initHotspotChart();
        initCompareChart();
    }, 100);
});
