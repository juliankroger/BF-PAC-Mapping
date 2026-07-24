const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [-80.320542, 40.755140],
    zoom: 14.5
});

map.on('load', () => {
    map.addSource('points', {
        type: 'geojson',
        data: 'data/points.geojson'
    });

    map.addLayer({
        id: 'points-layer',
        type: 'circle',
        source: 'points',
        paint: {
            'circle-radius': 6,
            'circle-color': '#FF0000'
        }
    });

    // When a click event occurs on a feature in the points layer, open a popup at the
    // location of the feature, with description HTML from its properties.
    map.on('click', 'points-layer', (e) => {
        const coordinates = e.features[0].geometry.coordinates.slice();
        const description = e.features[0].properties.desc;
        const imgUrl = e.features[0].properties.img_url;

        new maplibregl.Popup()
            .setLngLat(coordinates)
            .setHTML(description + '<img src="' + imgUrl + '" style="width:200px">')
            .addTo(map);
    });

    // Change the cursor to a pointer when the mouse is over the places layer.
    map.on('mouseenter', 'points-layer', () => {
        map.getCanvas().style.cursor = 'pointer';
    });

    // Change it back to a pointer when it leaves.
    map.on('mouseleave', 'points-layer', () => {
        map.getCanvas().style.cursor = '';
    });

});