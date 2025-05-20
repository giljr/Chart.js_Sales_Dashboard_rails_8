import "@hotwired/turbo-rails";
import "controllers";

$(document).on('turbo:load', function (e) {
  updateChart();
  fetchSalesData('line');
});

function updateChart() {
  $('#chart_type').on('change', function (e) {
    const selectedChart = $(this).val();
    fetchSalesData(selectedChart);
  });
}

function fetchSalesData(selectedChart) {
  $.ajax({
    url: '/charts/fetch_sales_data',
    method: 'get',
    success: function (data) {
      manage_charts(data, selectedChart);
    }
  });
}

function manage_charts(record, chartType) {
  const labels = record["months"];
  const colors = [
    '#A7F3D0', // light green
    '#99F6E4', // teal
    '#A5F3FC', // light cyan
    '#BAE6FD', // baby blue
    '#93C5FD', // periwinkle
    '#C7D2FE', // soft lavender
    '#DDD6FE', // pale purple
    '#FBCFE8', // pastel pink
    '#FDE68A', // soft yellow
    '#FCD34D', // sunflower yellow
    '#FCA5A5', // light coral
    '#FDBA74'  // light peach
  ];

  const data = {
    labels: labels,
    datasets: [{
      backgroundColor: colors,
      label: 'Sales Data',
      data: record["amount"],
      fill: chartType === 'area',
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  };

  if (chartType === 'area') {
    chartType = 'line';
  }

  const config = {
    type: chartType,
    data: data,
  };

  const canvas = document.getElementById('chart');
  const context = canvas.getContext('2d');

  if (canvas.chart) {
    canvas.chart.destroy();
  }

  const newChart = new Chart(context, config);
  canvas.chart = newChart;
}