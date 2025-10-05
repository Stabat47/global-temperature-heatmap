const url = 'https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json';

const width = 1200;
const height = 500;
const padding = 80;

const svg = d3.select('#heatmap')
  .attr('width', width)
  .attr('height', height);

const tooltip = d3.select('#tooltip');

d3.json(url).then(data => {
  const baseTemp = data.baseTemperature;
  const monthlyData = data.monthlyVariance;

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = monthlyData.map(d => d.year);
  const minYear = d3.min(years);
  const maxYear = d3.max(years);

  // Scales
  const xScale = d3.scaleBand()
    .domain(d3.range(minYear, maxYear + 1))
    .range([padding, width - padding]);

  const yScale = d3.scaleBand()
    .domain(d3.range(0, 12))
    .range([padding, height - padding]);

  const minTemp = d3.min(monthlyData, d => baseTemp + d.variance);
  const maxTemp = d3.max(monthlyData, d => baseTemp + d.variance);

  const colorScale = d3.scaleQuantize()
    .domain([minTemp, maxTemp])
    .range([
      "#313695", "#4575b4", "#74add1", "#abd9e9",
      "#fee090", "#fdae61", "#f46d43", "#d73027", "#a50026"
    ]);

  // Axes
  const xAxis = d3.axisBottom(xScale)
    .tickValues(xScale.domain().filter(year => year % 10 === 0))
    .tickFormat(d3.format('d'));

  const yAxis = d3.axisLeft(yScale)
    .tickFormat(m => months[m]);

  svg.append('g')
    .attr('id', 'x-axis')
    .attr('transform', `translate(0, ${height - padding})`)
    .call(xAxis);

  svg.append('g')
    .attr('id', 'y-axis')
    .attr('transform', `translate(${padding}, 0)`)
    .call(yAxis);

  // Cells
  svg.selectAll('.cell')
    .data(monthlyData)
    .enter()
    .append('rect')
    .attr('class', 'cell')
    .attr('data-month', d => d.month - 1)
    .attr('data-year', d => d.year)
    .attr('data-temp', d => baseTemp + d.variance)
    .attr('x', d => xScale(d.year))
    .attr('y', d => yScale(d.month - 1))
    .attr('width', xScale.bandwidth())
    .attr('height', yScale.bandwidth())
    .attr('fill', d => colorScale(baseTemp + d.variance))
    .on('mouseover', function(event, d) {
      tooltip
        .style('opacity', 0.9)
        .attr('data-year', d.year)
        .html(`
          <strong>${d.year} – ${months[d.month - 1]}</strong><br/>
          🌡️ Temp: ${(baseTemp + d.variance).toFixed(2)}℃<br/>
          📉 Variance: ${d.variance.toFixed(2)}℃
        `)
        .style('left', (event.pageX + 10) + 'px')
        .style('top', (event.pageY - 40) + 'px');
    })
    .on('mouseout', () => tooltip.style('opacity', 0));

  // Legend
  const legendColors = colorScale.range();
  const legendWidth = 400;
  const legendHeight = 30;
  const rectWidth = legendWidth / legendColors.length;

  const legendSvg = d3.select('#legend')
    .append('svg')
    .attr('width', legendWidth)
    .attr('height', legendHeight);

  legendSvg.selectAll('rect')
    .data(legendColors)
    .enter()
    .append('rect')
    .attr('x', (d, i) => i * rectWidth)
    .attr('y', 0)
    .attr('width', rectWidth)
    .attr('height', legendHeight)
    .attr('fill', d => d);
});
