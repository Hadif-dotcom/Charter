// W3.5 Activity 7: Data Visualization with Chart.js
// Learning Objectives: Transform API data into visual charts


class DataVisualizationManager {
    constructor() {
        this.charts = {};
        this.apiData = {};
        this.initializeTheme();
        this.initializeEventListeners();
        this.initializeCharts();
    }

    getCategoryGrid(category) {
        const map = {
            'Weather': 'category-weather-grid',
            'Finance': 'category-finance-grid',
            'Users & System': 'category-users-grid',
            'Horticulture': 'category-horticulture-grid',
            'Others': 'category-others-grid'
        };
        const slug = this.slugifyCategory(category || 'Others');
        const id = map[category] || `category-${slug}-grid`;
        return document.getElementById(id);
    }

    initializeEventListeners() {
        const btnWeather = document.getElementById('loadWeatherData');
        if (btnWeather) btnWeather.addEventListener('click', () => this.loadWeatherData());

        const btnStock = document.getElementById('loadStockData');
        if (btnStock) btnStock.addEventListener('click', () => this.loadStockData());

        const btnUser = document.getElementById('loadUserData');
        if (btnUser) btnUser.addEventListener('click', () => this.loadUserData());

        const btnClear = document.getElementById('clearCharts');
        if (btnClear) btnClear.addEventListener('click', () => this.clearAllCharts());

        const btnAdd = document.getElementById('addChartBtn');
        if (btnAdd) btnAdd.addEventListener('click', () => this.createCustomChart());

        const citySelect = document.getElementById('citySelect');
        if (citySelect) citySelect.addEventListener('change', (e) => this.updateChartsForCity(e.target.value));

        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) themeToggle.addEventListener('click', () => this.toggleTheme());

        // Category dropdown removed; filtering handled via sidebar

        const addCategoryBtn = document.getElementById('addCategoryBtn');
        const newCategoryName = document.getElementById('newCategoryName');
        if (addCategoryBtn && newCategoryName) {
            addCategoryBtn.addEventListener('click', () => {
                const name = (newCategoryName.value || '').trim();
                if (!name) { this.updateStatus('Enter a category name', 'error'); return; }
                this.addCategory(name);
                // add to sidebar
                this.addCategoryToSidebar(name);
                newCategoryName.value = '';
                this.updateStatus(`Category "${name}" added`, 'success');
            });
        }

        // Sidebar category navigation
        this.initializeSidebarNav();
    }

    initializeTheme() {
        const root = document.documentElement;
        const saved = localStorage.getItem('theme');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = saved || (prefersDark ? 'dark' : 'light');
        root.setAttribute('data-theme', theme);
        const btn = document.getElementById('themeToggle');
        if (btn) btn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
        // Adjust chart default colors for readability
        Chart.defaults.color = theme === 'dark' ? '#e5e7eb' : '#333';
    }

    toggleTheme() {
        const root = document.documentElement;
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        const btn = document.getElementById('themeToggle');
        if (btn) btn.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
        // Update chart default text color
        Chart.defaults.color = next === 'dark' ? '#e5e7eb' : '#333';
        // Trigger chart updates to apply legend/title color if needed
        Object.values(this.charts).forEach(c => c.update());
        this.updateStatus(`Switched to ${next} theme`, 'info');
    }

    initializeCharts() {
        // Initialize empty charts with default configurations
        this.initializeWeatherChart();
        this.initializeStockChart();
        this.initializeUserChart();
        this.initializePerformanceChart();
        this.initializeColdStratChart();
        this.initializeDaysBeforeHarvestChart();
        this.initializeOptimumTempChart();
        this.filterByCategory('All');
    }

    updateStatus(message, type = 'info') {
        const statusElement = document.getElementById('status');
        const indicator = statusElement.querySelector('.status-indicator');

        indicator.textContent = message;
        indicator.className = `status-indicator ${type}`;

        // Auto-clear status after 3 seconds
        setTimeout(() => {
            indicator.textContent = 'Ready';
            indicator.className = 'status-indicator';
        }, 3000);
    }

    async loadWeatherData(cityOverride) {
        this.updateStatus('Loading weather data...', 'loading');

        try {
            // Simulate API call with mock weather data
            const city = cityOverride || document.getElementById('citySelect')?.value || 'Sample City';
            const weatherData = await this.simulateWeatherAPI(city);
            this.apiData.weather = weatherData;

            this.updateWeatherChart(weatherData);
            this.updateDataPreview('Weather', weatherData);
            this.updateStatus('Weather data loaded successfully!', 'success');

        } catch (error) {
            console.error('Weather data loading failed:', error);
            this.updateStatus('Failed to load weather data', 'error');
        }
    }

    async loadStockData() {
        this.updateStatus('Loading stock data...', 'loading');

        try {
            // Simulate API call with mock stock data
            const stockData = await this.simulateStockAPI();
            this.apiData.stocks = stockData;

            this.updateStockChart(stockData);
            this.updateDataPreview('Stocks', stockData);
            this.updateStatus('Stock data loaded successfully!', 'success');

        } catch (error) {
            console.error('Stock data loading failed:', error);
            this.updateStatus('Failed to load stock data', 'error');
        }
    }

    async loadUserData() {
        // TODO 4: Real-Time Chart Updates with Multiple Charts (Hard)
        // OBJECTIVE: Load data from API and update multiple charts simultaneously
        //
        // WHAT YOU NEED TO DO:
        // 1. Show loading status while fetching data
        // 2. Call simulateUserAPI() to get mock user analytics data
        // 3. Store the data in this.apiData.users
        // 4. Update TWO charts with the data:
        //    - User demographics chart (updateUserChart)
        //    - Performance radar chart (updatePerformanceChart)
        // 5. Update the data preview pane
        // 6. Show success status when complete
        // 7. Handle errors gracefully with try-catch
        //
        // SUCCESS CRITERIA:
        // ✅ Click "Load User Data" and see loading indicator
        // ✅ Doughnut chart updates with Desktop/Mobile/Tablet percentages
        // ✅ Radar chart updates with 5 performance metrics
        // ✅ Data preview shows raw JSON data
        // ✅ Status indicator shows "User data loaded successfully!"
        // ✅ If error occurs, shows friendly error message
        //
        // HINTS:
        // - Use updateStatus() to show loading/success/error states
        // - API returns nested data: { demographics: {...}, performance: {...} }
        // - Update demographic chart with userData (full object)
        // - Update performance chart with userData.performance (nested object)
        // - Always wrap API calls in try-catch for error handling
        //
        // REAL-WORLD APPLICATION:
        // - Admin dashboards loading multiple metrics at once
        // - Analytics platforms showing real-time user behavior
        // - Business intelligence tools displaying KPIs
        //
        // DEBUGGING TIPS:
        // - console.log(userData) to see the data structure
        // - Check browser Network tab to see simulated API timing
        // - Verify both charts update by watching their animations
        //
        // RESOURCES:
        // - MDN Async/Await: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function

        this.updateStatus('Loading user analytics...', 'loading');

        try {
            // Simulate API call with mock user data
            const userData = await this.simulateUserAPI();
            this.apiData.users = userData;

            this.updateUserChart(userData);
            this.updatePerformanceChart(userData.performance);
            this.updateDataPreview('Users', userData);
            this.updateStatus('User data loaded successfully!', 'success');

        } catch (error) {
            console.error('User data loading failed:', error);
            this.updateStatus('Failed to load user data', 'error');
        }
    }

    // Mock API Simulators
    async simulateWeatherAPI(city = 'Sample City') {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const temperatures = [];
        const humidity = [];

        for (let i = 0; i < 7; i++) {
            temperatures.push(Math.floor(Math.random() * 20) + 15); // 15-35°C
            humidity.push(Math.floor(Math.random() * 40) + 30); // 30-70%
        }

        return {
            labels: days,
            temperature: temperatures,
            humidity: humidity,
            location: city,
            timestamp: new Date().toISOString()
        };
    }

    async simulateStockAPI() {
        await new Promise(resolve => setTimeout(resolve, 800));

        const companies = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA'];
        const prices = companies.map(() => Math.floor(Math.random() * 200) + 100);
        const changes = companies.map(() => (Math.random() - 0.5) * 10);

        return {
            labels: companies,
            prices: prices,
            changes: changes,
            timestamp: new Date().toISOString()
        };
    }

    async simulateUserAPI() {
        await new Promise(resolve => setTimeout(resolve, 1200));

        return {
            demographics: {
                labels: ['Desktop', 'Mobile', 'Tablet'],
                data: [45, 40, 15]
            },
            activity: {
                labels: ['Active', 'Inactive', 'New'],
                data: [60, 25, 15]
            },
            performance: {
                labels: ['Speed', 'Reliability', 'Usability', 'Security', 'Scalability'],
                data: [85, 92, 78, 88, 75]
            },
            timestamp: new Date().toISOString()
        };
    }

    // Chart Initialization Methods
    initializeWeatherChart() {
        // TODO 1: Create a Line Chart for Weather Data (Easy)
        // OBJECTIVE: Initialize a Chart.js line chart to display temperature and humidity trends
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from the canvas element with id 'weatherChart'
        // 2. Create a new Chart instance with type 'line'
        // 3. Configure two datasets:
        //    - Dataset 1: Temperature (green color #4CAF50)
        //    - Dataset 2: Humidity (blue color #2196F3)
        // 4. Set up responsive options with title and legend
        //
        // SUCCESS CRITERIA:
        // ✅ Empty line chart appears in the "Weather Trends" section
        // ✅ Chart has proper title "Weather Trends"
        // ✅ Two dataset labels show in legend: "Temperature (°C)" and "Humidity (%)"
        // ✅ Chart is responsive (resizes with window)
        //
        // HINTS:
        // - Use document.getElementById('weatherChart').getContext('2d')
        // - Chart.js syntax: new Chart(ctx, { type: 'line', data: {...}, options: {...} })
        // - Start with empty arrays for labels and data: []
        // - Set tension: 0.4 for smooth curves
        //
        // RESOURCES:
        // - Chart.js Line Charts: https://www.chartjs.org/docs/latest/charts/line.html
        // - Chart.js Getting Started: https://www.chartjs.org/docs/latest/getting-started/

        const ctx = document.getElementById('weatherChart').getContext('2d');
        this.charts.weather = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: [],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Humidity (%)',
                    data: [],
                    borderColor: '#2196F3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    tension: 0.4,
                    fill: false
                }]
            },
            options: {
                // BEST PRACTICE: Responsive Design for Data
                // How should charts behave on mobile devices?
                // Consider: Touch interactions, screen real estate
                // Research: Mobile-first data visualization principles
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Weather Trends'
                    },
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initializeOptimumTempChart() {
        const canvas = document.getElementById('optimumTempChart');
        if (!canvas) return;

        const labels = [
            'Apple','Cherry','Peach','Pear','Plum','Maple','Oak','Walnut','Blueberry','Raspberry',
            'Strawberry','Lavender','Coneflower','Milkweed','Rose','Grape','Holly','Dogwood','Pine','Spruce','Rosemary'
        ];
        const data = [
            22,22,24,22,24,20,20,24,21,22,
            20,25,22,24,23,26,20,21,18,18,25
        ];

        const palette = ['#36A2EB','#4CAF50','#FFCE56','#FF6384','#9966FF','#4BC0C0'];
        const colors = labels.map((_, i) => palette[i % palette.length]);

        const ctx = canvas.getContext('2d');
        this.charts.optimumtemp = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label: '°C',
                    data,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: { display: true, text: 'Optimum Temp' },
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: '°C' } },
                    x: { ticks: { autoSkip: false, maxRotation: 45, minRotation: 0 } }
                }
            }
        });
    }

    initializeDaysBeforeHarvestChart() {
        const canvas = document.getElementById('daysBeforeHarvestChart');
        if (!canvas) return;

        const labels = [
            'Apple','Cherry','Peach','Pear','Plum','Maple','Oak','Walnut','Blueberry','Raspberry',
            'Strawberry','Lavender','Coneflower','Milkweed','Rose','Grape','Holly','Dogwood','Pine','Spruce','Rosemary'
        ];
        const data = [
            156,156,104,208,156,260,520,260,104,52,
            12,16,20,20,24,156,260,260,520,520,16
        ];

        const palette = ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#4CAF50'];
        const colors = labels.map((_, i) => palette[i % palette.length]);

        const ctx = canvas.getContext('2d');
        this.charts.harvest = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label: 'Weeks',
                    data,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: { display: true, text: 'Days before Harvest' },
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Weeks' } },
                    x: { ticks: { autoSkip: false, maxRotation: 45, minRotation: 0 } }
                }
            }
        });
    }

    initializeStockChart() {
        // TODO 3: Implement Multiple Chart Types - Bar Chart (Medium)
        // OBJECTIVE: Create a bar chart to compare stock prices across different companies
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from canvas element with id 'stockChart'
        // 2. Create a Chart instance with type 'bar'
        // 3. Configure one dataset with colorful bars (5 different colors provided)
        // 4. Set up options: responsive, title "Stock Prices", legend hidden
        // 5. Configure y-axis to begin at zero
        //
        // SUCCESS CRITERIA:
        // ✅ Empty bar chart appears in the "Stock Prices" section
        // ✅ Chart is ready to display 5 different colored bars
        // ✅ Y-axis starts at zero (important for comparing values)
        // ✅ Legend is hidden (not needed for single dataset)
        //
        // HINTS:
        // - Bar charts are perfect for comparing discrete categories (companies)
        // - Use different colors for each bar to make them distinguishable
        // - backgroundColor is an array: ['color1', 'color2', ...]
        // - Set legend.display: false since we only have one dataset
        //
        // KEY LEARNING: When to use Bar vs Line charts?
        // - Bar charts: Comparing categories (companies, products, countries)
        // - Line charts: Showing trends over time (temperature, stock history)
        //
        // RESOURCES:
        // - Chart.js Bar Charts: https://www.chartjs.org/docs/latest/charts/bar.html

        const stockCanvas = document.getElementById('stockChart');
        if (!stockCanvas) return; // Canvas not present in DOM
        const ctx = stockCanvas.getContext('2d');
        this.charts.stock = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Stock Price ($)',
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'
                    ],
                    borderColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Stock Prices'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initializeUserChart() {
        // TODO 3 (CONTINUED): Implement Doughnut Chart (Medium)
        // OBJECTIVE: Create a doughnut chart to show proportional data (user demographics)
        //
        // WHAT YOU NEED TO DO:
        // 1. Get the 2D context from canvas element with id 'userChart'
        // 2. Create a Chart instance with type 'doughnut'
        // 3. Configure one dataset with 3 colors (for Desktop, Mobile, Tablet)
        // 4. Set borderColor to white (#fff) for clean separation between segments
        // 5. Position legend at bottom
        //
        // SUCCESS CRITERIA:
        // ✅ Empty doughnut chart appears in the "User Demographics" section
        // ✅ Chart is ready to display 3 segments with different colors
        // ✅ Legend positioned at bottom showing category labels
        // ✅ White borders separate segments clearly
        //
        // HINTS:
        // - Doughnut charts are perfect for showing parts of a whole (percentages)
        // - Similar to pie charts but with a hole in the center (modern look)
        // - backgroundColor array must match number of data points
        // - Legend.position options: 'top', 'bottom', 'left', 'right'
        //
        // KEY LEARNING: When to use Doughnut/Pie charts?
        // - Use for: Showing proportions (market share, demographics, distribution)
        // - Don't use for: More than 5-6 categories (becomes hard to read)
        // - Don't use for: Comparing exact values (use bar chart instead)
        //
        // RESOURCES:
        // - Chart.js Doughnut & Pie Charts: https://www.chartjs.org/docs/latest/charts/doughnut.html

        const userCanvas = document.getElementById('userChart');
        if (!userCanvas) return; // Canvas not present in DOM
        const ctx = userCanvas.getContext('2d');
        this.charts.user = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'User Demographics'
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initializePerformanceChart() {
        const perfCanvas = document.getElementById('performanceChart');
        if (!perfCanvas) return; // Canvas not present in DOM
        const ctx = perfCanvas.getContext('2d');
        this.charts.performance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Performance Score',
                    data: [],
                    fill: true,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgb(255, 99, 132)',
                    pointBackgroundColor: 'rgb(255, 99, 132)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(255, 99, 132)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'System Performance'
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            display: false
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                }
            }
        });
    }

    initializeColdStratChart() {
        const canvas = document.getElementById('coldStratChart');
        if (!canvas) return; // Canvas not present in DOM

        const labels = [
            'Apple','Cherry','Peach','Pear','Plum','Maple','Oak','Walnut','Blueberry','Raspberry',
            'Strawberry','Lavender','Coneflower','Milkweed','Rose','Grape','Holly','Dogwood','Pine','Spruce','Rosemary'
        ];
        const data = [
            8,10,8,10,8,12,12,16,12,8,
            4,6,8,4,12,12,12,16,4,4,3
        ];

        const palette = ['#4CAF50','#36A2EB','#FFCE56','#9966FF','#FF6384','#4BC0C0'];
        const colors = labels.map((_, i) => palette[i % palette.length]);

        const ctx = canvas.getContext('2d');
        this.charts.coldstrat = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label: 'Weeks',
                    data,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: { display: true, text: 'Cold Stratification Periods' },
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Weeks' } },
                    x: { ticks: { autoSkip: false, maxRotation: 45, minRotation: 0 } }
                }
            }
        });
    }

    // Chart Update Methods
    updateWeatherChart(data) {
        // TODO 2: Transform and Update Chart Data (Medium)
        // OBJECTIVE: Learn how to transform raw API data into chart-compatible format
        //
        // WHAT YOU NEED TO DO:
        // 1. Update the chart's labels array with data.labels (day names)
        // 2. Update dataset[0].data with temperature values
        // 3. Update dataset[1].data with humidity values
        // 4. Call chart.update() to re-render the chart
        //
        // SUCCESS CRITERIA:
        // ✅ Click "Load Weather Data" button and see populated line chart
        // ✅ Chart displays 7 days of data (Mon-Sun)
        // ✅ Green line shows temperature values (15-35°C range)
        // ✅ Blue line shows humidity values (30-70% range)
        // ✅ Chart animates smoothly when data loads
        //
        // HINTS:
        // - Access chart instance via: this.charts.weather
        // - Data structure: { labels: [...], temperature: [...], humidity: [...] }
        // - Update syntax: chart.data.labels = newLabels
        // - Always call chart.update() after modifying data
        //
        // DEBUGGING TIP:
        // - Use console.log(data) to see the structure of incoming API data
        // - Check that array lengths match: labels.length === temperature.length === humidity.length
        //
        // RESOURCES:
        // - Chart.js Updating Charts: https://www.chartjs.org/docs/latest/developers/updates.html

        this.charts.weather.data.labels = data.labels;
        this.charts.weather.data.datasets[0].data = data.temperature;
        this.charts.weather.data.datasets[1].data = data.humidity;
        this.charts.weather.update();
    }

    // Update charts when city changes
    updateChartsForCity(city) {
        // In this app, weather chart contains both temperature and humidity datasets
        // so we simply reload and update the single weather chart for the selected city.
        this.loadWeatherData(city);
        const cityLabel = document.getElementById('currentCity');
        if (cityLabel) cityLabel.textContent = city;
    }

    updateStockChart(data) {
        this.charts.stock.data.labels = data.labels;
        this.charts.stock.data.datasets[0].data = data.prices;
        this.charts.stock.update();
    }

    updateUserChart(data) {
        this.charts.user.data.labels = data.demographics.labels;
        this.charts.user.data.datasets[0].data = data.demographics.data;
        this.charts.user.update();
    }

    updatePerformanceChart(data) {
        this.charts.performance.data.labels = data.labels;
        this.charts.performance.data.datasets[0].data = data.data;
        this.charts.performance.update();
    }

    // Dynamic custom charts (button-driven UI)
    createCustomChart() {
        const defaults = {
            type: 'bar',
            title: 'Custom Chart',
            labels: ['A','B','C','D'],
            data: [10,20,30,40],
            datasetLabel: 'Series 1',
            color: '#36A2EB'
        };
        this.renderChartForm({ defaults, onSubmit: (values) => {
            const { type, title, labels, data, datasetLabel, color, colors, categories } = values;
            const primaryCategory = Array.isArray(categories) && categories.length ? categories[0] : 'Others';
            const grid = this.getCategoryGrid(primaryCategory) || document.getElementById('category-others-grid') || document.querySelector('.charts-grid');
            const container = document.createElement('div');
            container.className = 'chart-container';
            if (Array.isArray(categories) && categories.length) {
                container.setAttribute('data-categories', categories.join(','));
            } else {
                container.setAttribute('data-categories', 'Others');
            }

            const header = document.createElement('div');
            header.style.display = 'flex';
            header.style.justifyContent = 'space-between';
            header.style.alignItems = 'center';

            const h3 = document.createElement('h3');
            h3.textContent = title || 'Custom Chart';

            const controls = document.createElement('div');
            const editBtn = document.createElement('button');
            editBtn.className = 'btn btn-secondary';
            editBtn.textContent = 'Edit';
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn btn-danger';
            removeBtn.style.marginLeft = '8px';
            removeBtn.textContent = 'Remove';
            controls.append(editBtn, removeBtn);

            header.append(h3, controls);

            const canvas = document.createElement('canvas');
            const info = document.createElement('div');
            info.className = 'chart-info';
            const small = document.createElement('small');
            small.textContent = 'Custom chart';
            info.appendChild(small);

            container.append(header, canvas, info);
            grid.appendChild(container);

            // Create chart
            const ctx = canvas.getContext('2d');
            const perItemColors = (Array.isArray(colors) && colors.length === labels.length) ? colors : this.generatePalette(labels.length, color);
            const bgColors = type === 'line' ? perItemColors.map(c => this.withAlpha(c, 0.15)) : perItemColors;
            const chart = new Chart(ctx, {
                type,
                data: {
                    labels,
                    datasets: [{
                        label: datasetLabel || 'Series 1',
                        data,
                        borderColor: perItemColors,
                        backgroundColor: bgColors,
                        tension: type === 'line' ? 0.3 : undefined,
                        fill: type === 'line'
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: { display: true, text: title || 'Custom Chart' },
                        legend: { display: true }
                    },
                    scales: (type === 'radar' || type === 'doughnut') ? undefined : { y: { beginAtZero: true } }
                }
            });

            const key = `custom_${Object.keys(this.charts).filter(k => k.startsWith('custom_')).length + 1}`;
            this.charts[key] = chart;

            editBtn.addEventListener('click', () => this.openEditForm(chart, h3));
            removeBtn.addEventListener('click', () => {
                chart.destroy();
                container.remove();
                delete this.charts[key];
                this.updateStatus('Custom chart removed', 'info');
            });

            this.updateStatus('Custom chart created', 'success');
        }});
    }

    openEditForm(chart, titleElement) {
        const defaults = {
            type: chart.config.type,
            title: chart.options.plugins?.title?.text || '',
            labels: chart.data.labels.slice(),
            data: chart.data.datasets[0].data.slice(),
            datasetLabel: chart.data.datasets[0].label || '',
            color: Array.isArray(chart.data.datasets[0].borderColor) ? chart.data.datasets[0].borderColor[0] : (chart.data.datasets[0].borderColor || '#36A2EB'),
            colors: Array.isArray(chart.data.datasets[0].borderColor) ? chart.data.datasets[0].borderColor.slice() : undefined
        };
        this.renderChartForm({ defaults, onSubmit: (values) => {
            const { type, title, labels, data, datasetLabel, color, colors } = values;
            // If type changed, recreate chart for reliability
            if (type !== chart.config.type) {
                const canvas = chart.canvas;
                const parent = canvas.parentElement;
                const newCanvas = document.createElement('canvas');
                parent.replaceChild(newCanvas, canvas);
                chart.destroy();
                const ctx = newCanvas.getContext('2d');
                const perItemColors = (Array.isArray(colors) && colors.length === labels.length) ? colors : this.generatePalette(labels.length, color);
                const bgColors = type === 'line' ? perItemColors.map(c => this.withAlpha(c, 0.15)) : perItemColors;
                const newChart = new Chart(ctx, {
                    type,
                    data: { labels, datasets: [{ label: datasetLabel, data, borderColor: perItemColors, backgroundColor: bgColors, tension: type === 'line' ? 0.3 : undefined, fill: type === 'line' }] },
                    options: { responsive: true, plugins: { title: { display: true, text: title }, legend: { display: true } }, scales: (type === 'radar' || type === 'doughnut') ? undefined : { y: { beginAtZero: true } } }
                });
                // Update references
                titleElement.textContent = title || titleElement.textContent;
                // Replace in registry
                const entry = Object.entries(this.charts).find(([, c]) => c === chart);
                if (entry) this.charts[entry[0]] = newChart;
            } else {
                chart.data.labels = labels;
                chart.data.datasets[0].data = data;
                chart.data.datasets[0].label = datasetLabel;
                const perItemColors = (Array.isArray(colors) && colors.length === labels.length) ? colors : this.generatePalette(labels.length, color);
                chart.data.datasets[0].borderColor = perItemColors;
                chart.data.datasets[0].backgroundColor = type === 'line' ? perItemColors.map(c => this.withAlpha(c, 0.15)) : perItemColors;
                if (chart.options.plugins?.title) chart.options.plugins.title.text = title;
                titleElement.textContent = title || titleElement.textContent;
                chart.update();
            }
            this.updateStatus('Custom chart updated', 'success');
        }});
    }

    renderChartForm({ defaults, onSubmit }) {
        // Prevent multiple open forms
        const existing = document.querySelector('.chart-config-panel');
        if (existing) existing.remove();

        const panel = document.createElement('div');
        panel.className = 'chart-config-panel';
        panel.style.border = '1px solid #ddd';
        panel.style.borderRadius = '8px';
        panel.style.padding = '12px';
        panel.style.margin = '12px 0';
        panel.style.background = '#fafafa';

        const form = document.createElement('div');
        form.style.display = 'grid';
        form.style.gridTemplateColumns = '1fr 1fr';
        form.style.gap = '12px';

        // Multi-category selection based on current filter options
        const categorySelect = document.createElement('select');
        categorySelect.multiple = true;
        categorySelect.size = 5;
        const sidebarList = document.getElementById('categorySidebar');
        const catOptions = sidebarList ? Array.from(sidebarList.querySelectorAll('.sidebar-link'))
            .map(btn => btn.getAttribute('data-category'))
            .filter(v => v && v !== 'All') : ['Weather','Finance','Users & System','Horticulture','Others'];
        catOptions.forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; if (v === 'Others') o.selected = true; categorySelect.appendChild(o); });
        const fieldCategory = this.makeField('Categories', categorySelect);
        const fieldType = this.makeField('Type', this.makeSelect(['line','bar','doughnut','radar'], defaults.type));
        const fieldTitle = this.makeField('Title', this.makeInput('text', defaults.title));
        const pairsField = this.makePairsField('Labels + Values', Array.isArray(defaults.labels) ? defaults.labels : String(defaults.labels || '').split(',').map(s=>s.trim()).filter(Boolean), Array.isArray(defaults.data) ? defaults.data : this.parseNumberList(String(defaults.data || '')), Array.isArray(defaults.colors) ? defaults.colors : undefined, defaults.color);
        // Ensure parameters box uses grid gap for spacing and can shrink
        pairsField.wrapper.style.marginRight = '0';
        pairsField.wrapper.style.minWidth = '0';
        pairsField.wrapper.style.alignSelf = 'start';
        const fieldDsLabel = this.makeField('Dataset label', this.makeInput('text', defaults.datasetLabel));
        // Rely on grid gap for spacing
        fieldDsLabel.wrapper.style.marginLeft = '0';
        fieldDsLabel.wrapper.style.minWidth = '0';

        // Data source controls
        const fieldMode = this.makeField('Data source', this.makeSelect(['Manual','API','URL'], 'Manual'));
        const apiTypeSelect = this.makeSelect(['Weather Temperature','Weather Humidity','Stocks Prices','Users Demographics','Users Performance'], 'Weather Temperature');
        const fieldApiType = this.makeField('API', apiTypeSelect);
        const fieldCity = this.makeField('City (weather)', this.makeInput('text', document.getElementById('citySelect')?.value || 'Sample City'));
        const fetchBtn = document.createElement('button');
        fetchBtn.className = 'btn btn-secondary';
        fetchBtn.textContent = 'Fetch';
        const fieldFetch = this.makeField(' ', fetchBtn);

        // URL fields
        const fieldUrl = this.makeField('Data URL', this.makeInput('text', ''));
        const fieldFormat = this.makeField('Format', this.makeSelect(['Auto','JSON','CSV'], 'Auto'));
        const fieldLabelKey = this.makeField('Label key/column', this.makeInput('text', 'label'));
        const fieldValueKey = this.makeField('Value key/column', this.makeInput('text', 'value'));

        const apiFields = [fieldApiType.wrapper, fieldCity.wrapper, fieldFetch.wrapper];
        const urlFields = [fieldUrl.wrapper, fieldFormat.wrapper, fieldLabelKey.wrapper, fieldValueKey.wrapper, fieldFetch.wrapper];

        form.append(fieldCategory.wrapper, fieldMode.wrapper, fieldType.wrapper, fieldTitle.wrapper, pairsField.wrapper, fieldDsLabel.wrapper, ...apiFields, ...urlFields);

        const updateDataSourceVisibility = () => {
            const mode = fieldMode.input.value;
            const showApi = mode === 'API';
            const showUrl = mode === 'URL';
            apiFields.forEach(w => w.style.display = showApi ? '' : 'none');
            urlFields.forEach(w => w.style.display = showUrl ? '' : 'none');
        };
        updateDataSourceVisibility();
        fieldMode.input.addEventListener('change', updateDataSourceVisibility);

        const actions = document.createElement('div');
        actions.style.gridColumn = '1 / -1';
        actions.style.display = 'flex';
        actions.style.gap = '8px';
        actions.style.justifyContent = 'flex-end';

        const submitBtn = document.createElement('button');
        submitBtn.className = 'btn btn-primary';
        submitBtn.textContent = 'Save';
        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn btn-secondary';
        cancelBtn.textContent = 'Cancel';

        actions.append(submitBtn, cancelBtn);
        panel.append(form, actions);

        const anchor = document.getElementById('addChartBtn')?.parentElement || document.querySelector('.charts-grid');
        anchor.parentElement.insertBefore(panel, anchor.nextSibling);

        submitBtn.addEventListener('click', () => {
            const { labels, values, colors } = pairsField.getValues();
            const data = values;
            if (!labels.length) { this.updateStatus('No labels provided', 'error'); return; }
            if (data.length !== labels.length) { this.updateStatus('Data count must match labels', 'error'); return; }
            const baseColor = (Array.isArray(colors) && colors[0]) ? colors[0] : (defaults.color || '#36A2EB');
            const selectedCategories = Array.from(categorySelect.selectedOptions).map(o => o.value);
            onSubmit({
                type: fieldType.input.value,
                title: fieldTitle.input.value,
                labels,
                data,
                datasetLabel: fieldDsLabel.input.value,
                color: baseColor,
                colors,
                categories: selectedCategories.length ? selectedCategories : ['Others']
            });
            panel.remove();
        });
        cancelBtn.addEventListener('click', () => panel.remove());

        fetchBtn.addEventListener('click', async () => {
            try {
                const mode = fieldMode.input.value;
                if (mode === 'API') {
                    const apiChoice = fieldApiType.input.value;
                    const city = fieldCity.input.value || 'Sample City';
                    if (apiChoice.startsWith('Weather')) {
                        const weather = await this.simulateWeatherAPI(city);
                        const isTemp = apiChoice.includes('Temperature');
                        const labels = weather.labels;
                        const values = isTemp ? weather.temperature : weather.humidity;
                        fieldType.input.value = 'line';
                        fieldTitle.input.value = isTemp ? `Weather Temperature - ${city}` : `Weather Humidity - ${city}`;
                        pairsField.setValues(labels, values, this.generatePalette(labels.length, isTemp ? '#4CAF50' : '#2196F3'));
                        fieldDsLabel.input.value = isTemp ? 'Temperature (°C)' : 'Humidity (%)';
                    } else if (apiChoice === 'Stocks Prices') {
                        const stocks = await this.simulateStockAPI();
                        fieldType.input.value = 'bar';
                        fieldTitle.input.value = 'Stock Prices';
                        pairsField.setValues(stocks.labels, stocks.prices, this.generatePalette(stocks.labels.length, '#36A2EB'));
                        fieldDsLabel.input.value = 'Stock Price ($)';
                    } else if (apiChoice === 'Users Demographics') {
                        const users = await this.simulateUserAPI();
                        fieldType.input.value = 'doughnut';
                        fieldTitle.input.value = 'User Demographics';
                        pairsField.setValues(users.demographics.labels, users.demographics.data, this.generatePalette(users.demographics.labels.length, '#FF6384'));
                        fieldDsLabel.input.value = 'Users %';
                    } else if (apiChoice === 'Users Performance') {
                        const users = await this.simulateUserAPI();
                        fieldType.input.value = 'radar';
                        fieldTitle.input.value = 'System Performance';
                        pairsField.setValues(users.performance.labels, users.performance.data, this.generatePalette(users.performance.labels.length, '#FF6384'));
                        fieldDsLabel.input.value = 'Performance Score';
                    }
                } else if (mode === 'URL') {
                    const url = fieldUrl.input.value?.trim();
                    if (!url) { this.updateStatus('Please enter a URL', 'error'); return; }
                    const resp = await fetch(url);
                    if (!resp.ok) throw new Error('Failed to fetch URL');
                    const fmt = fieldFormat.input.value === 'Auto' ? this.inferFormatFromUrl(url) : fieldFormat.input.value;
                    let labels = [], values = [];
                    if (fmt === 'JSON') {
                        const json = await resp.json();
                        const arr = Array.isArray(json) ? json : (Array.isArray(json.data) ? json.data : []);
                        const labelKey = fieldLabelKey.input.value || 'label';
                        const valueKey = fieldValueKey.input.value || 'value';
                        labels = arr.map(it => String(it[labelKey])).filter(Boolean);
                        values = arr.map(it => Number(it[valueKey])).filter(v => typeof v === 'number' && !Number.isNaN(v));
                    } else if (fmt === 'CSV') {
                        const text = await resp.text();
                        const parsed = this.parseCSV(text);
                        const labelKey = fieldLabelKey.input.value || 'label';
                        const valueKey = fieldValueKey.input.value || 'value';
                        const li = parsed.headers.indexOf(labelKey);
                        const vi = parsed.headers.indexOf(valueKey);
                        if (li === -1 || vi === -1) throw new Error('CSV key/column not found');
                        labels = parsed.rows.map(r => r[li]).filter(Boolean);
                        values = parsed.rows.map(r => Number(r[vi])).filter(v => typeof v === 'number' && !Number.isNaN(v));
                    } else {
                        throw new Error('Unsupported format');
                    }
                    if (!labels.length || labels.length !== values.length) throw new Error('Parsed labels/data mismatch');
                    pairsField.setValues(labels, values, this.generatePalette(labels.length, '#36A2EB'));
                    fieldType.input.value = 'bar';
                    fieldTitle.input.value = 'Data from URL';
                    fieldDsLabel.input.value = 'Series';
                }
                this.updateStatus('Fetched data from API', 'success');
            } catch (e) {
                console.error(e);
                this.updateStatus('Failed to fetch data', 'error');
            }
        });
    }

    inferFormatFromUrl(url) {
        const u = url.toLowerCase();
        if (u.endsWith('.json')) return 'JSON';
        if (u.endsWith('.csv')) return 'CSV';
        return 'JSON';
    }

    parseCSV(text) {
        const lines = text.split(/\r?\n/).filter(Boolean);
        if (!lines.length) return { headers: [], rows: [] };
        const headers = lines[0].split(',').map(h => h.trim());
        const rows = lines.slice(1).map(line => line.split(',').map(v => v.trim()));
        return { headers, rows };
    }

    makeField(labelText, inputEl) {
        const wrapper = document.createElement('label');
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        const span = document.createElement('span');
        span.textContent = labelText;
        span.style.fontSize = '12px';
        span.style.color = '#555';
        span.style.marginBottom = '4px';
        wrapper.append(span, inputEl);
        return { wrapper, input: inputEl };
    }

    makeInput(type, value) {
        const input = document.createElement('input');
        input.type = type;
        input.value = value || '';
        input.style.padding = '6px 8px';
        input.style.border = '1px solid #ccc';
        input.style.borderRadius = '4px';
        return input;
    }

    makeSelect(options, value) {
        const sel = document.createElement('select');
        options.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt; o.textContent = opt;
            if (opt === value) o.selected = true;
            sel.appendChild(o);
        });
        sel.style.padding = '6px 8px';
        sel.style.border = '1px solid #ccc';
        sel.style.borderRadius = '4px';
        return sel;
    }

    makePairsField(labelText, labelsArr = [], valuesArr = [], colorsArr = [], fallbackColor = '#36A2EB') {
        const wrapper = document.createElement('label');
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        const span = document.createElement('span');
        span.textContent = labelText;
        span.style.fontSize = '12px';
        span.style.color = '#555';
        span.style.marginBottom = '4px';
        // Header for columns
        const header = document.createElement('div');
        header.style.display = 'grid';
        header.style.gridTemplateColumns = 'minmax(0,1fr) minmax(0,1fr) 120px 44px';
        header.style.gap = '6px';
        const hLabel = document.createElement('small'); hLabel.textContent = 'Label'; hLabel.style.fontWeight = '600'; hLabel.style.color = '#666';
        const hValue = document.createElement('small'); hValue.textContent = 'Value'; hValue.style.fontWeight = '600'; hValue.style.color = '#666';
        const hColor = document.createElement('small'); hColor.textContent = 'Color'; hColor.style.fontWeight = '600'; hColor.style.color = '#666';
        const hAction = document.createElement('small'); hAction.textContent = ' '; // empty for actions column
        header.append(hLabel, hValue, hColor, hAction);
        const rows = document.createElement('div');
        rows.style.display = 'grid';
        rows.style.gridTemplateColumns = 'minmax(0,1fr) minmax(0,1fr) 120px 44px';
        rows.style.gap = '6px';
        const actions = document.createElement('div');
        actions.style.display = 'flex';
        actions.style.gap = '8px';
        actions.style.marginTop = '6px';
        const addBtn = document.createElement('button');
        addBtn.className = 'btn btn-secondary';
        addBtn.textContent = '+ Add row';
        const randomBtn = document.createElement('button');
        randomBtn.className = 'btn btn-primary';
        randomBtn.textContent = 'Randomize palette';
        actions.append(addBtn, randomBtn);
        const preview = document.createElement('div');
        preview.style.display = 'flex';
        preview.style.flexWrap = 'wrap';
        preview.style.gap = '6px';
        preview.style.marginTop = '6px';
        const updatePreview = () => {
            preview.innerHTML = '';
            const colorInputs = rows.querySelectorAll('input[type="color"]');
            colorInputs.forEach(ci => {
                const sw = document.createElement('span');
                sw.style.width = '18px';
                sw.style.height = '18px';
                sw.style.borderRadius = '4px';
                sw.style.border = '1px solid #ccc';
                sw.style.background = ci.value;
                preview.appendChild(sw);
            });
        };

        const addRow = (label = '', value = '', color = fallbackColor) => {
            const labelInput = document.createElement('input');
            labelInput.type = 'text';
            labelInput.value = label;
            labelInput.style.padding = '6px 8px';
            labelInput.style.border = '1px solid #ccc';
            labelInput.style.borderRadius = '4px';
            labelInput.style.width = '100%';
            labelInput.style.boxSizing = 'border-box';
            const valueInput = document.createElement('input');
            valueInput.type = 'number';
            valueInput.value = value !== '' && value !== undefined ? String(value) : '';
            valueInput.style.padding = '6px 8px';
            valueInput.style.border = '1px solid #ccc';
            valueInput.style.borderRadius = '4px';
            valueInput.style.width = '100%';
            valueInput.style.boxSizing = 'border-box';
            const colorInput = document.createElement('input');
            colorInput.type = 'color';
            colorInput.value = color || fallbackColor;
            colorInput.style.height = '32px';
            colorInput.style.alignSelf = 'center';
            colorInput.addEventListener('input', updatePreview);
            const removeBtn = document.createElement('button');
            removeBtn.className = 'btn btn-danger';
            removeBtn.textContent = '−';
            removeBtn.style.width = '44px';
            removeBtn.style.minWidth = '44px';
            removeBtn.style.alignSelf = 'stretch';
            removeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const rowEls = [labelInput, valueInput, colorInput, removeBtn];
                rowEls.forEach(el => el.remove());
                updatePreview();
            });
            rows.append(labelInput, valueInput, colorInput, removeBtn);
            updatePreview();
        };

        // Prefill rows
        if (labelsArr.length && labelsArr.length === valuesArr.length) {
            const palette = (colorsArr && colorsArr.length === labelsArr.length) ? colorsArr : this.generatePalette(labelsArr.length, fallbackColor);
            labelsArr.forEach((l, i) => addRow(l, valuesArr[i], palette[i]));
        } else {
            addRow('', '', fallbackColor);
        }

        addBtn.addEventListener('click', (e) => { e.preventDefault(); addRow('', ''); });
        randomBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const colorInputs = rows.querySelectorAll('input[type="color"]');
            const palette = this.generatePalette(colorInputs.length, fallbackColor);
            colorInputs.forEach((ci, idx) => { ci.value = palette[idx]; });
            updatePreview();
        });
        // Group box container
        const group = document.createElement('div');
        group.style.border = '1px solid #ddd';
        group.style.borderRadius = '8px';
        group.style.padding = '8px';
        group.style.background = '#fff';
        group.style.marginTop = '4px';
        group.style.marginRight = '12px';
        group.style.overflow = 'hidden';
        group.append(header, rows, actions, preview);

        wrapper.append(span, group);

        const getValues = () => {
            const inputs = Array.from(rows.querySelectorAll('input'));
            const labels = [];
            const values = [];
            const colors = [];
            for (let i = 0; i < inputs.length; i += 3) {
                const l = inputs[i].value.trim();
                const v = inputs[i + 1].value.trim();
                const c = inputs[i + 2].value.trim();
                if (!l && !v) continue;
                if (l) {
                    labels.push(l);
                    const num = Number(v);
                    if (typeof num === 'number' && !Number.isNaN(num)) values.push(num);
                    colors.push(c || fallbackColor);
                }
            }
            return { labels, values, colors };
        };

        const setValues = (labels, vals, cols) => {
            rows.innerHTML = '';
            if (labels && vals && labels.length === vals.length) {
                const palette = (cols && cols.length === labels.length) ? cols : this.generatePalette(labels.length, fallbackColor);
                labels.forEach((l, i) => addRow(l, vals[i], palette[i]));
            } else {
                addRow('', '', fallbackColor);
            }
            updatePreview();
        };

        return { wrapper, getValues, setValues };
    }

    generatePalette(n, base = '#36A2EB') {
        const preset = ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#66BB6A','#EC407A','#29B6F6','#AB47BC'];
        const res = [];
        for (let i = 0; i < n; i++) {
            res.push(preset[i % preset.length]);
        }
        // Ensure first color aligns with provided base when possible
        if (res.length) res[0] = base || res[0];
        return res;
    }

    parseNumberList(str) {
        return (str || '')
            .split(',')
            .map(s => Number(s.trim()))
            .filter(v => typeof v === 'number' && !Number.isNaN(v));
    }

    withAlpha(color, alpha) {
        // If hex, convert to rgba; otherwise, return rgba wrapper
        const hexMatch = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(color);
        if (hexMatch) {
            const r = parseInt(hexMatch[1], 16);
            const g = parseInt(hexMatch[2], 16);
            const b = parseInt(hexMatch[3], 16);
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        if (color.startsWith('rgb(')) {
            return color.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
        }
        return color;
    }

    updateDataPreview(type, data) {
        const preview = document.getElementById('dataPreview');
        preview.textContent = `${type} Data:\n\n${JSON.stringify(data, null, 2)}`;
    }

    clearAllCharts() {
        Object.values(this.charts).forEach(chart => {
            chart.data.labels = [];
            chart.data.datasets.forEach(dataset => {
                dataset.data = [];
            });
            chart.update();
        });

        document.getElementById('dataPreview').textContent = 'All charts cleared. Click a button above to load data...';
        this.updateStatus('All charts cleared', 'info');
    }

    filterByCategory(category) {
        const allSections = Array.from(document.querySelectorAll('section[id^="category-"]'));
        const allCharts = Array.from(document.querySelectorAll('.chart-container'));
        const isAll = category === 'All';

        allCharts.forEach(container => {
            const cats = (container.getAttribute('data-categories') || '').split(',').map(s => s.trim()).filter(Boolean);
            const show = isAll || cats.includes(category);
            container.style.display = show ? '' : 'none';
        });

        allSections.forEach(sec => {
            const visibleChildren = Array.from(sec.querySelectorAll('.chart-container')).some(c => c.style.display !== 'none');
            sec.style.display = visibleChildren ? '' : 'none';
        });

        this.updateStatus(isAll ? 'Showing all categories' : `Showing ${category}`, 'info');
        this.updateCategoryUI(category);
    }

    addCategory(name) {
        const slug = this.slugifyCategory(name);
        const sectionId = `category-${slug}`;
        const gridId = `category-${slug}-grid`;
        if (document.getElementById(sectionId)) return; // already exists

        // Add section + grid
        const mainGrid = document.querySelector('.charts-grid');
        const section = document.createElement('section');
        section.id = sectionId;
        const h2 = document.createElement('h2');
        h2.textContent = name;
        const grid = document.createElement('div');
        grid.className = 'charts-grid';
        grid.id = gridId;
        section.append(h2, grid);
        mainGrid.appendChild(section);

        // Add to filter dropdown
        const filter = document.getElementById('categoryFilter');
        if (filter && !Array.from(filter.options).some(o => o.value === name)) {
            const opt = document.createElement('option');
            opt.value = name; opt.textContent = name;
            filter.appendChild(opt);
        }
    }

    slugifyCategory(name) {
        return String(name).toLowerCase().replace(/\s*&\s*/g, '-').replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    }

    initializeSidebarNav() {
        const list = document.getElementById('categorySidebar');
        if (!list) return;
        list.addEventListener('click', (e) => {
            const btn = e.target.closest('.sidebar-link');
            if (!btn) return;
            const cat = btn.getAttribute('data-category') || 'All';
            this.filterByCategory(cat);
        });
    }

    addCategoryToSidebar(name) {
        const list = document.getElementById('categorySidebar');
        if (!list) return;
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.className = 'sidebar-link';
        btn.setAttribute('data-category', name);
        btn.textContent = name;
        li.appendChild(btn);
        list.appendChild(li);
    }

    updateCategoryUI(category) {
        // Sync sidebar active state
        const links = document.querySelectorAll('.sidebar-link');
        links.forEach(l => {
            const c = l.getAttribute('data-category');
            if (c === category) l.classList.add('active'); else if (category === 'All' && c === 'All') l.classList.add('active'); else l.classList.remove('active');
        });
        // Category dropdown removed; nothing to sync
    }

    // TODO 5: Interactive Chart Features (Hard)
    // OBJECTIVE: Add advanced interactivity like tooltips, animations, and hover effects
    //
    // WHAT YOU COULD ADD:
    // 1. Custom Tooltips:
    //    - Show additional context when hovering over data points
    //    - Format numbers with currency symbols, percentages, units
    //    - Add custom HTML content to tooltips
    //
    // 2. Click Handlers:
    //    - Add onClick events to chart segments/bars/points
    //    - Show detailed data modal when clicking a point
    //    - Filter or drill down into specific data categories
    //
    // 3. Animation Customization:
    //    - Change animation duration (default: 1000ms)
    //    - Add animation easing (linear, easeInOut, etc.)
    //    - Stagger animations for multiple datasets
    //
    // 4. Hover Effects:
    //    - Change colors on hover
    //    - Increase size of hovered elements
    //    - Show/hide additional information
    //
    // 5. Export Features:
    //    - Add "Download Chart as PNG" button
    //    - Export data to CSV
    //    - Print-friendly chart layouts
    //
    // SUCCESS CRITERIA:
    // ✅ Choose ONE feature to implement from the list above
    // ✅ Feature works smoothly without errors
    // ✅ Enhances user experience in a meaningful way
    // ✅ Code is well-documented with comments
    //
    // EXAMPLE: Custom Tooltip Implementation
    // Add to chart options:
    // ```javascript
    // plugins: {
    //     tooltip: {
    //         callbacks: {
    //             label: function(context) {
    //                 let label = context.dataset.label || '';
    //                 if (label) {
    //                     label += ': ';
    //                 }
    //                 label += '$' + context.parsed.y.toFixed(2);
    //                 return label;
    //             }
    //         }
    //     }
    // }
    // ```
    //
    // EXAMPLE: Click Handler Implementation
    // Add to chart options:
    // ```javascript
    // onClick: (event, elements) => {
    //     if (elements.length > 0) {
    //         const element = elements[0];
    //         const datasetIndex = element.datasetIndex;
    //         const index = element.index;
    //         const value = chart.data.datasets[datasetIndex].data[index];
    //         alert(`You clicked on: ${value}`);
    //     }
    // }
    // ```
    //
    // EXAMPLE: Download Chart as Image
    // ```javascript
    // downloadChart() {
    //     const canvas = document.getElementById('weatherChart');
    //     const url = canvas.toDataURL('image/png');
    //     const link = document.createElement('a');
    //     link.download = 'weather-chart.png';
    //     link.href = url;
    //     link.click();
    // }
    // ```
    //
    // HINTS:
    // - Start with tooltips (easiest) before moving to complex features
    // - Test interactivity on all chart types (line, bar, doughnut, radar)
    // - Consider mobile users - touch events vs mouse events
    // - Read Chart.js docs for complete plugin API
    //
    // REAL-WORLD APPLICATIONS:
    // - Financial dashboards with drill-down capabilities
    // - Analytics platforms with exportable reports
    // - Interactive data stories and presentations
    // - Business intelligence tools with custom tooltips
    //
    // RESOURCES:
    // - Chart.js Tooltip Configuration: https://www.chartjs.org/docs/latest/configuration/tooltip.html
    // - Chart.js Interactions: https://www.chartjs.org/docs/latest/configuration/interactions.html
    // - Chart.js Events: https://www.chartjs.org/docs/latest/general/interactions/events.html
    // - Chart.js Animations: https://www.chartjs.org/docs/latest/configuration/animations.html
    //
    // CHALLENGE: Can you add ALL 5 features? Create buttons in the UI to trigger them!
}

// STUDENT SUMMARY AND NEXT STEPS
/*
=======================================================
🎯 CONGRATULATIONS ON COMPLETING ACTIVITY 7!
=======================================================

WHAT YOU'VE LEARNED:
✅ TODO 1: Created a line chart for time-series data (weather trends)
✅ TODO 2: Transformed API data into chart-compatible format
✅ TODO 3: Implemented multiple chart types (bar, doughnut, radar)
✅ TODO 4: Updated multiple charts simultaneously from one API call
✅ TODO 5: Added interactive features for better user experience

KEY CONCEPTS MASTERED:
📊 Chart.js Initialization - Setting up different chart types
📈 Data Transformation - Converting raw API data for visualization
🎨 Chart Configuration - Customizing colors, labels, legends
🔄 Real-Time Updates - Dynamically updating charts with new data
🖱️ User Interaction - Adding tooltips, clicks, and hover effects

CHART TYPE DECISION GUIDE:
- Line Chart → Trends over time (stock prices, temperature)
- Bar Chart → Comparing categories (sales by product, user counts)
- Doughnut/Pie → Proportions/percentages (market share, demographics)
- Radar Chart → Multi-dimensional comparisons (performance metrics)

NEXT STEPS FOR PRACTICE:
1. Connect to REAL APIs instead of mock data:
   - OpenWeatherMap API for actual weather data
   - Alpha Vantage API for real stock prices
   - Google Analytics API for website metrics

2. Add more interactivity:
   - Date range pickers to filter data
   - Chart type switcher (toggle between line/bar)
   - Data export to CSV/Excel
   - Print-friendly chart layouts

3. Optimize performance:
   - Lazy load charts (only render when visible)
   - Debounce updates for frequently changing data
   - Use Chart.js decimation plugin for large datasets
   - Implement progressive loading for big data

4. Explore advanced Chart.js features:
   - Mixed chart types (line + bar on same chart)
   - Dual y-axes for comparing different scales
   - Time series with zoom/pan capabilities
   - Annotations for highlighting important data points

5. Build a complete dashboard:
   - Combine multiple charts into a cohesive interface
   - Add filters and controls for data exploration
   - Implement responsive design for mobile devices
   - Create shareable dashboard links

DEBUGGING CHECKLIST:
□ Open browser DevTools (F12) and check Console for errors
□ Verify data structure matches what chart expects
□ Check that canvas elements exist in HTML
□ Ensure Chart.js library is loaded before your script
□ Validate data arrays have matching lengths
□ Test with mock data first before connecting real APIs

PORTFOLIO IDEAS:
🎨 Personal Finance Dashboard - Track spending with pie/bar charts
📊 COVID-19 Tracker - Show cases/deaths trends by country
🏃 Fitness Tracker - Visualize workout stats and progress
📚 Book Reading Tracker - Chart books read over time
🌤️ Weather Dashboard - Display forecast with line charts

RESOURCES FOR CONTINUED LEARNING:
- Chart.js Official Docs: https://www.chartjs.org/docs/latest/
- Chart.js Samples: https://www.chartjs.org/docs/latest/samples/
- D3.js (Advanced): https://d3js.org/
- Recharts (React): https://recharts.org/

Remember: Great data visualization makes complex data accessible!
The best charts tell a story and help users make informed decisions.

Happy Charting! 📊✨
*/

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DataVisualizationManager();
});

// Chart.js global configuration
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#333';