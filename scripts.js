const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [-80.319409, 40.754905],
    zoom: 12.5
});

const marker = new maplibregl.Marker()
    .setLngLat([-80.319409, 40.754905])
    .addTo(map);