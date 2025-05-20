
# 📊 Rails 7 + Chart.js Sales Dashboard

A simple Rails 7 application that displays sales data using interactive charts powered by [Chart.js](https://www.chartjs.org/) and [jQuery](https://jquery.com/). Easily switch between chart types with a dropdown menu and view your data in multiple visual formats.

---

## 🎯 Features

- Rails 7 app with Chart.js integration  
- jQuery-powered chart switching  
- Dynamic data fetched via AJAX  
- Multiple chart types: Line, Bar, Pie, Donut, Area, Radar, and Polar  
- Soft pastel color palette for aesthetic visuals  

---

## 🚀 Getting Started

### 1. Clone the Repo

```bash
git clone https://github.com/yourusername/chartdemo.git
cd chartdemo
```
2. Install Dependencies

```bash
bundle install
```
3. Setup the Database

```bash
rails db:create
rails db:migrate
rails db:seed
```
4. Start the App

```bash
bin/dev
```
Visit http://localhost:3000 to see the chart in action.

## 🛠 Project Setup Overview

#### Create a New Rails App

```bash
rails new chartdemo
cd chartdemo
```
#### Add jQuery - In your Gemfile:

```bash
gem 'jquery-rails'
```
Then run:

```bash
bundle install
```
#### Generate Sales Model

```bash
rails g model Sale month:string amount:integer
rails db:migrate
```
#### Seed Monthly Sales Data

db/seeds.rb

```bash
puts "Seeding..."

['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].each do |mon|
  Sale.create(month: mon, amount: rand(11111..999999))
end

puts "Seeding done."
```
Then run:

```bash
rails db:seed
```
#### Generate Controller

```bash
rails g controller charts index fetch_sales_data
```
#### Define Routes

config/routes.rb

```bash
root "charts#index"
get "charts/fetch_sales_data", to: "charts#fetch_sales_data"
```
#### Build the View

```http
<!-- app/views/charts/index.html.erb -->
<div class="container">
  <div class="row">
    <div class="col-md-2 text-end mt-4 mb-4">Charts:</div>
    <div class="col-md-8">
      <div class="text-center mt-4 mb-4">
        <%= select_tag "chart_type", options_for_select(@chart_types), class: 'form-control w-25' %>
      </div>
      <canvas width="300" height="100" id="chart"></canvas>
    </div>
  </div>
</div>
```
#### Load Chart.js and jQuery

Add the following to app/views/layouts/application.html.erb:

```bash
<!-- Chart.js -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@2.8.0"></script>

<!-- jQuery -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js" crossorigin="anonymous"></script>
```
#### JavaScript Logic

```bash
Update app/javascript/application.js:

    import "@hotwired/turbo-rails";
    import "controllers";

    $(document).on('turbo:load', function () {
      updateChart();
      fetchSalesData('line');
    });

    function updateChart() {
      $('#chart_type').on('change', function () {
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
        '#A7F3D0', '#99F6E4', '#A5F3FC', '#BAE6FD', '#93C5FD', '#C7D2FE',
        '#DDD6FE', '#FBCFE8', '#FDE68A', '#FCD34D', '#FCA5A5', '#FDBA74'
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

      const config = { type: chartType, data: data };

      const canvas = document.getElementById('chart');
      const context = canvas.getContext('2d');

      if (canvas.chart) {
        canvas.chart.destroy();
      }

      const newChart = new Chart(context, config);
      canvas.chart = newChart;
    }
```
#### 🎨 Chart Type Options

The following chart types are supported out of the box:

    Line

    Bar

    Pie

    Donut

    Area (rendered as Line with fill)

    Radar

    Polar

#### 📦 Dependencies

    Ruby on Rails 7

    jQuery (via gem + CDN)

    Chart.js v2.8.0 (via CDN)

#### ✅ To Do

    Add authentication for private data

    Export chart as image or PDF

    Filter data by date ranges

#### 🙌 Conclusion

You now have a lightweight, dynamic charting dashboard built with Rails! This foundation can be extended for more complex data visualizations, user analytics, and real-time metrics.

If you enjoyed this project, consider ⭐ starring the repo or contributing improvements.

Happy Coding! 💻🚀
📄 License

#### MIT © [Jaythree](https://www.linkedin.com/in/giljrx/)