(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: 机制综合强制力评分 ---
  var el = document.getElementById('chart-mechanisms');
  if (el && window.echarts) {
    var chart = echarts.init(el, null, { renderer: 'svg' });

    var rows = [
      { name: '成本控制流水线', v: 1 },
      { name: '回合预算纪律', v: 1 },
      { name: '冻结文件即权威上下文', v: 2 },
      { name: '四道人类闸门', v: 2 },
      { name: '四颗钉子', v: 2 },
      { name: 'ISO 25010 八项覆盖', v: 2 },
      { name: '测试设计方法化', v: 2 },
      { name: '逐段加载与上下文边界', v: 3 },
      { name: '四级目标与双向追溯', v: 3 },
      { name: '有界回退与证据包', v: 3 },
      { name: '双轨产物（A/B）', v: 3 },
      { name: '成果物自测闭环', v: 4 }
    ];

    chart.setOption({
      animation: false,
      grid: { left: 8, right: 40, top: 12, bottom: 28, containLabel: true },
      tooltip: {
        trigger: 'item',
        appendToBody: true,
        backgroundColor: '#fff',
        borderColor: rule,
        textStyle: { color: ink, fontSize: 12 },
        formatter: function (p) {
          return p.name + '<br/>综合强制力：<b>' + p.value + ' / 5</b>';
        }
      },
      xAxis: {
        type: 'value',
        min: 0,
        max: 5,
        interval: 1,
        axisLabel: { color: muted, fontSize: 11 },
        axisLine: { lineStyle: { color: rule } },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: rows.map(function (r) { return r.name; }),
        axisLabel: { color: ink, fontSize: 12 },
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false }
      },
      series: [{
        type: 'bar',
        barWidth: '58%',
        data: rows.map(function (r) {
          return {
            value: r.v,
            itemStyle: { color: r.v >= 3 ? accent : accent2, borderRadius: [0, 3, 3, 0] }
          };
        }),
        label: {
          show: true,
          position: 'right',
          color: muted,
          fontSize: 11,
          formatter: '{c}'
        }
      }]
    });

    window.addEventListener('resize', function () { chart.resize(); });
  }

  // --- Mermaid ---
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'neutral',
      securityLevel: 'loose',
      fontFamily: '-apple-system, "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif',
      flowchart: { curve: 'linear', htmlLabels: true, useMaxWidth: true }
    });
  }
})();
