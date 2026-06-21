const cfg = window.HGAC_CONFIG;
const map = L.map('map', { zoomControl: true });
map.fitBounds(cfg.views.region);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

function classifyColor(value) {
  const text = String(value || '').toLowerCase();
  if (!text || text.includes('undetermined') || text.includes('not assessed') || text === 'null') return '#8c8c8c';
  if (text.includes('high') || text.includes('impaired') || text.includes('concern') || text.includes('red') || text.includes('not supporting')) return '#d73027';
  if (text.includes('medium') || text.includes('watch') || text.includes('screen') || text.includes('yellow') || text.includes('partially')) return '#f4d03f';
  if (text.includes('low') || text.includes('green') || text.includes('support') || text.includes('good')) return '#2ca25f';
  return '#8c8c8c';
}

function popupHtml(props) {
  const station = props.Station_ID || props.STATION_ID || 'Monitoring station';
  const water = props.Water_Body || props.WATER_BODY || props.Site_Description || props.SITE_DESCRIPTION || '';
  const assessment = props.Overall_Assessment || props.OVERALL_ASSESSMENT || props.Assessment || '';
  const agency = props.Collecting_Agency || props.COLLECTING_AGENCY || '';
  const segment = props.Segment_ID || props.SEGMENT_ID || '';
  const url = props.Station_URL || props.STATION_URL || props.URL || '';
  return `
    <div class="popup-title">${station}</div>
    ${water ? `<div class="popup-row"><b>Water body:</b> ${water}</div>` : ''}
    ${assessment ? `<div class="popup-row"><b>Assessment:</b> ${assessment}</div>` : ''}
    ${agency ? `<div class="popup-row"><b>Agency:</b> ${agency}</div>` : ''}
    ${segment ? `<div class="popup-row"><b>Segment:</b> ${segment}</div>` : ''}
    ${url ? `<div class="popup-row"><a href="${url}" target="_blank" rel="noopener">Station details</a></div>` : ''}
  `;
}

function pointToLayer(feature, latlng) {
  const p = feature.properties || {};
  const color = classifyColor(p.Overall_Assessment || p.OVERALL_ASSESSMENT || p.Assessment);
  return L.circleMarker(latlng, {
    radius: 7,
    fillColor: color,
    color: '#ffffff',
    weight: 1.5,
    opacity: 1,
    fillOpacity: 0.9
  });
}

function stationPoint(feature, latlng) {
  return L.circleMarker(latlng, {
    radius: 4,
    fillColor: '#2b6cb0',
    color: '#ffffff',
    weight: 1,
    opacity: 1,
    fillOpacity: 0.72
  });
}

const assessmentLayer = L.esri.featureLayer({
  url: cfg.services.assessmentLayer,
  where: '1=1',
  pointToLayer,
  onEachFeature: (feature, layer) => layer.bindPopup(popupHtml(feature.properties || {}))
}).addTo(map);

const activeStationsLayer = L.esri.featureLayer({
  url: cfg.services.activeStationsLayer,
  where: '1=1',
  pointToLayer: stationPoint,
  onEachFeature: (feature, layer) => layer.bindPopup(popupHtml(feature.properties || {}))
}).addTo(map);

assessmentLayer.on('requesterror', e => console.warn('Assessment layer request failed', e));
activeStationsLayer.on('requesterror', e => console.warn('Active stations layer request failed', e));

document.querySelectorAll('button[data-view]').forEach(btn => {
  btn.addEventListener('click', () => map.fitBounds(cfg.views[btn.dataset.view]));
});

document.getElementById('showAssessments').addEventListener('change', e => {
  e.target.checked ? assessmentLayer.addTo(map) : map.removeLayer(assessmentLayer);
});

document.getElementById('showStations').addEventListener('change', e => {
  e.target.checked ? activeStationsLayer.addTo(map) : map.removeLayer(activeStationsLayer);
});
