/* Every project on the site, in display order. Used by index.html (the strip),
   works.html (the list) and project.html (one page per project, ?p=<slug>).
   media: an image path, or stat: [big figure, caption] for analysis work with no picture. */
window.WORKS = [
  {
    slug: '3d-nanjing', title: '3D Nanjing', type: 'Interactive tour', year: '2026', context: 'Dissertation',
    img: 'assets/zijin-relief.webp',
    gallery: ['assets/flight-surface.webp', 'assets/flight-mesh.webp', 'assets/flight-ridge.webp'],
    description: 'A scroll-driven tour that falls from orbit onto a 3D model of Nanjing, then moves through elevation, satellite imagery, the road network and the printed model, and ends on London at the same scale.',
    approach: 'The terrain comes from the elevation model I prepared for my dissertation, projected to UTM zone 50N. Imagery and roads are draped over the same ground, so every layer had to share one projection and extent before it could be shown together.',
    note: 'Terrain height is exaggerated so the ridges read at city scale.',
    features: ['three.js', 'WebGL', 'Elevation model', 'OpenStreetMap'],
    link: { href: 'nanjing.html', label: 'Open the tour' }
  },
  {
    slug: 'ten-districts', title: 'Ten districts of Nanjing', short: 'Ten districts', type: 'Relief maps', year: '2026', context: 'Dissertation',
    img: 'assets/nanjing/xuanwu.jpg',
    gallery: ['assets/nanjing/gulou.jpg', 'assets/nanjing/qinhuai.jpg', 'assets/nanjing/jianye.jpg', 'assets/nanjing/qixia.jpg', 'assets/nanjing/pukou.jpg', 'assets/nanjing/jiangning.jpg', 'assets/nanjing/liuhe.jpg', 'assets/nanjing/lishui.jpg', 'assets/nanjing/gaochun.jpg'],
    description: 'One relief map for each of ten districts of Nanjing, from elevation and satellite imagery to a lit Blender render.',
    features: ['ArcGIS Pro', 'Blender'],
    link: { href: 'Qi_Feng_Nanjing_Case_Study.pdf', label: 'Case study PDF' }
  },
  {
    slug: 'central-nanjing', title: 'Central Nanjing in blocks', short: 'Central Nanjing', type: '3D print', year: '2026', context: 'Dissertation',
    img: 'assets/nanjing/printed-buildings.jpg',
    gallery: ['assets/work/central-nanjing-model.jpg', 'assets/nanjing/urban-imagery.jpg', 'assets/nanjing/urban-artistic.jpg', 'assets/nanjing/digital-and-physical.jpg', 'assets/nanjing/printed-terrain.jpg'],
    description: 'Building footprints extruded into a simplified city model of central Nanjing, then rebuilt as a solid for 3D printing.',
    approach: 'Printing needed a different model from the screen: smoother terrain, a repaired mesh and added thickness so thin walls would survive. Fine detail was the cost.',
    note: 'Heights are generalised where the source data had gaps.',
    features: ['QGIS', 'Blender', 'OpenStreetMap', '3D printing']
  },
  {
    slug: 'nanjing-relief', title: 'Nanjing relief', type: 'Blender render', year: '2024', context: 'Dissertation',
    img: 'assets/nanjing/nanjing-topography.jpg',
    gallery: ['assets/nanjing/nanjing-relief.jpg', 'assets/zijin-relief.webp'],
    description: 'Nanjing built from the elevation model I prepared for my dissertation, rendered as shaded relief in Blender, with satellite imagery draped over the same ground.',
    approach: 'Nothing lines up until projections and raster extents match.',
    features: ['ArcGIS Pro', 'Blender'],
    link: { href: 'Qi_Feng_Nanjing_Case_Study.pdf', label: 'Case study PDF' }
  },
  {
    slug: 'graffiti-sf', title: 'Graffiti in San Francisco', short: 'Graffiti in SF', type: 'Spatial statistics', year: '2026', context: 'UCL practice',
    img: 'assets/work/graffiti-density.jpg', fit: 'contain', gallery: ['assets/work/graffiti-clusters.jpg'],
    description: '92,490 graffiti reports from 2023, mapped by census tract and tested for clustering.',
    approach: 'Graffiti is strongly clustered. The busiest tenth of tracts hold 45% of all reports. Density rises with population density, renting and degree holders, while income and poverty are not significant once those are controlled for.',
    note: 'The data count reports, so busy areas may simply report more.',
    features: ['R', 'sf', 'spdep', 'tmap', 'Jupyter']
  },
  {
    slug: 'evictions-nyc', title: 'Evictions in New York City', short: 'Evictions in NYC', type: 'Spatial statistics', year: '2026', context: 'UCL practice',
    img: 'assets/work/evictions-map.jpg', fit: 'contain', gallery: ['assets/work/evictions-monthly.jpg'],
    description: '3,422 executed evictions in 2020, counted by community district and by month.',
    approach: '99.5% fell between January and March, around the time residential evictions were suspended.',
    note: 'The map shows raw counts, so it does not compare rates between districts.',
    features: ['QGIS', 'R']
  },
  {
    slug: 'heatwaves-london', title: 'Heatwaves in London', type: 'Research brief', year: '2026', context: 'UCL',
    img: 'assets/work/london-temperature.jpg', fit: 'contain',
    description: 'A policy brief on rising summer heat and older people in London.',
    approach: 'The temperature record shows a trend of 0.037 °C a year since 1960.',
    features: ['Met Office records', 'KNMI records', 'Excel']
  },
  {
    slug: 'temperature-jiangsu', title: 'Temperature in Jiangsu', type: 'Climate mapping', year: '2026', context: 'Climate practical',
    img: 'assets/work/jiangsu-temperature.jpg', fit: 'contain',
    description: 'Gridded climate data for 2011 to 2020, cropped to Jiangsu and mapped with the local trend at each grid point.',
    note: 'Ten years is too short to describe the long-term climate.',
    features: ['MATLAB', 'ArcGIS Pro']
  },
  {
    slug: 'employees-nz', title: 'Paid employees in New Zealand', short: 'Employees in NZ', type: 'Census mapping', year: '2026', context: 'UCL',
    img: 'assets/work/employees-nz.jpg', fit: 'contain',
    description: '2018 census counts of paid employees, joined to territorial authority boundaries and mapped in R.',
    features: ['R', 'sf', 'readxl']
  },
  {
    slug: 'nuist-campus', title: 'NUIST campus map', type: 'Cartography', year: '—', context: 'NUIST',
    img: 'assets/work/nuist-campus.jpg', fit: 'contain',
    description: 'Campus buildings, roads, bus stops and facilities, digitised and numbered for a wall map and a digital version.',
    features: ['ArcGIS']
  }
];
window.WORKS.forEach(function (w, i) { w.n = '(' + String(i + 1).padStart(3, '0') + ')'; w.thumb = w.img || ''; });
