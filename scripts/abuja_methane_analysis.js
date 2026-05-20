// =====================================================
// ABUJA ATMOSPHERIC & METHANE ANALYSIS
// YEARS: 2005, 2018, 2025
// AUTHOR: SpatialGrid
// PLATFORM: Google Earth Engine
// =====================================================

// =====================================================
// DEFINE ABUJA BOUNDARY
// =====================================================

var abuja = ee.Geometry.Rectangle([
  6.80,
  8.70,
  7.80,
  9.50
]);

Map.centerObject(abuja, 8);

// =====================================================
// COMMON VISUALIZATION PARAMETERS
// =====================================================

var methaneVis = {
  min: 1750,
  max: 1950,
  palette: [
    '0000FF',
    '00FFFF',
    '00FF00',
    'FFFF00',
    'FFA500',
    'FF0000'
  ]
};

var proxyVis = {
  min: 0,
  max: 1,
  palette: [
    '0000FF',
    '00FFFF',
    '00FF00',
    'FFFF00',
    'FFA500',
    'FF0000'
  ]
};

// =====================================================
// 2005 ATMOSPHERIC PROXY ANALYSIS
// MERRA DATASET
// =====================================================

var dataset2005 = ee.ImageCollection('NASA/GSFC/MERRA/aer/2')
  .filterDate('2005-01-01', '2005-12-31');

var proxy2005 = dataset2005
  .select('TOTEXTTAU')
  .mean()
  .clip(abuja);

var projected2005 = proxy2005.reproject({
  crs: 'EPSG:4326',
  scale: 10000
});

Map.addLayer(
  projected2005,
  proxyVis,
  'Atmospheric Proxy 2005'
);

// =====================================================
// 2018 METHANE ANALYSIS
// SENTINEL-5P
// =====================================================

var methane2018 = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_CH4')
  .filterBounds(abuja)
  .filterDate('2018-01-01', '2018-12-31')
  .select('CH4_column_volume_mixing_ratio_dry_air');

var mean2018 = methane2018
  .mean()
  .clip(abuja);

var projected2018 = mean2018.reproject({
  crs: 'EPSG:4326',
  scale: 7000
});

Map.addLayer(
  projected2018,
  methaneVis,
  'Methane 2018'
);

// =====================================================
// 2025 METHANE ANALYSIS
// SENTINEL-5P
// =====================================================

var methane2025 = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_CH4')
  .filterBounds(abuja)
  .filterDate('2025-01-01', '2025-12-31')
  .select('CH4_column_volume_mixing_ratio_dry_air');

var mean2025 = methane2025
  .mean()
  .clip(abuja);

var projected2025 = mean2025.reproject({
  crs: 'EPSG:4326',
  scale: 7000
});

Map.addLayer(
  projected2025,
  methaneVis,
  'Methane 2025'
);

// =====================================================
// ADD ABUJA BOUNDARY
// =====================================================

Map.addLayer(
  abuja,
  {color: 'black'},
  'Abuja Boundary'
);

// =====================================================
// CREATE LEGEND
// =====================================================

var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '8px 15px'
  }
});

legend.add(ui.Label({
  value: 'Methane / Atmospheric Intensity',
  style: {
    fontWeight: 'bold',
    fontSize: '14px'
  }
}));

var colors = [
  '0000FF',
  '00FFFF',
  '00FF00',
  'FFFF00',
  'FFA500',
  'FF0000'
];

var labels = [
  'Very Low',
  'Low',
  'Moderate',
  'High',
  'Very High',
  'Extreme'
];

for (var i = 0; i < colors.length; i++) {

  var row = ui.Panel({
    layout: ui.Panel.Layout.Flow('horizontal')
  });

  row.add(ui.Label({
    style: {
      backgroundColor: '#' + colors[i],
      padding: '8px',
      margin: '0 0 4px 0'
    }
  }));

  row.add(ui.Label({
    value: labels[i],
    style: {
      margin: '0 0 4px 6px'
    }
  }));

  legend.add(row);
}

Map.add(legend);

// =====================================================
// SAMPLE DATA EXPORTS
// =====================================================

// 2005
var samples2005 = projected2005.sample({
  region: abuja,
  scale: 10000,
  projection: 'EPSG:4326',
  geometries: true
});

// 2018
var samples2018 = projected2018.sample({
  region: abuja,
  scale: 7000,
  projection: 'EPSG:4326',
  geometries: true
});

// 2025
var samples2025 = projected2025.sample({
  region: abuja,
  scale: 7000,
  projection: 'EPSG:4326',
  geometries: true
});

// =====================================================
// EXPORT CSV FILES
// =====================================================

Export.table.toDrive({
  collection: samples2005,
  description: 'Abuja_2005_CSV',
  folder: 'GEE_Exports',
  fileFormat: 'CSV'
});

Export.table.toDrive({
  collection: samples2018,
  description: 'Abuja_2018_CSV',
  folder: 'GEE_Exports',
  fileFormat: 'CSV'
});

Export.table.toDrive({
  collection: samples2025,
  description: 'Abuja_2025_CSV',
  folder: 'GEE_Exports',
  fileFormat: 'CSV'
});

// =====================================================
// EXPORT IMAGES
// =====================================================

// 2005
Export.image.toDrive({
  image: projected2005,
  description: 'Abuja_2005_Image',
  folder: 'GEE_Exports',
  fileNamePrefix: 'Abuja_2005',
  region: abuja,
  scale: 10000,
  crs: 'EPSG:4326',
  maxPixels: 1e13
});

// 2018
Export.image.toDrive({
  image: projected2018,
  description: 'Abuja_2018_Image',
  folder: 'GEE_Exports',
  fileNamePrefix: 'Abuja_2018',
  region: abuja,
  scale: 7000,
  crs: 'EPSG:4326',
  maxPixels: 1e13
});

// 2025
Export.image.toDrive({
  image: projected2025,
  description: 'Abuja_2025_Image',
  folder: 'GEE_Exports',
  fileNamePrefix: 'Abuja_2025',
  region: abuja,
  scale: 7000,
  crs: 'EPSG:4326',
  maxPixels: 1e13
});

// =====================================================
// END OF SCRIPT
// =====================================================
