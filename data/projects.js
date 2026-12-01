const WP = 'https://duenorthco.co/wp-content/uploads/2026/07/';
const marl = [
  ['main-area-1', 'Main-Area-A1-scaled.jpg', 'Open main living area with kitchen view, Marlberry Residence, Jupiter FL'],
  ['main-area-2', 'Main-Area-A2-scaled.jpg', 'Renovated main living space with modern stair detailing, Jupiter FL'],
  ['kitchen-1', 'Kitchen-B1-scaled.jpg', 'Light-oak custom kitchen cabinetry with waterfall island, Jupiter FL renovation'],
  ['kitchen-2', 'Kitchen-B2-scaled.jpg', 'Full-height stone backsplash in renovated Jupiter kitchen'],
  ['kitchen-3', 'Kitchen-B3-scaled.jpg', 'Integrated appliances and custom cabinetry, Marlberry Residence kitchen'],
  ['kitchen-4', 'Kitchen-B4-scaled-1.jpg', 'Waterfall-style kitchen island in coastal-modern Jupiter home'],
  ['kitchen-5', 'Kitchen-B5-scaled.jpg', 'Kitchen storage and stone countertops, Jupiter whole-home renovation'],
  ['living-1', 'Living-Room-C1-scaled.jpg', 'Custom media wall with floating wood cabinetry, Jupiter FL living room'],
  ['living-2', 'Living-Room-C2-scaled.jpg', 'Living room opening to kitchen in renovated Jupiter home'],
  ['downstairs-bath-1', 'DownStairs-Bath-D1-scaled.jpg', 'Renovated downstairs bathroom, Marlberry Residence'],
  ['downstairs-bath-2', 'Downstairs-Bath-D2-scaled.jpg', 'Downstairs bath tile and vanity detail, Jupiter FL'],
  ['mudroom', 'Mudroom-E1-scaled.jpg', 'Mudroom and laundry with full-height cabinetry and bench seating'],
  ['hall-bath-1', 'Hall-Bath-F1-scaled.jpg', 'Secondary bath with bold green tile and brass finishes, Jupiter FL'],
  ['hall-bath-2', 'Hall-Bath-F2-scaled.jpg', 'Green tile and brass fixtures in compact renovated bathroom'],
  ['primary-bath-1', 'Master-Bath-G1-scaled.jpg', 'Spa-like primary bathroom with double shower, Jupiter FL'],
  ['primary-bath-2', 'Master-Bath-G2-scaled.jpg', 'Floor-to-ceiling textured tile and frameless glass shower'],
  ['primary-bath-3', 'Master-Bath-G3-scaled.jpg', 'Custom vanity and built-in niches in primary bath renovation'],
  ['primary-bath-4', 'Master-Bath-G4-scaled.jpg', 'Rainfall showerhead and premium fixtures, Marlberry Residence']
].map(([key, file, alt]) => ({ key, src: WP + file, local: `/img/projects/marlberry-${key}.jpg`, alt }));

module.exports = {
  featured: {
    slug: 'marlberry-residence',
    name: 'Marlberry Residence',
    location: 'Jupiter, FL',
    type: 'Whole-home renovation',
    size: '≈3,000 sq ft',
    style: 'Warm coastal-modern',
    summary: 'A complete renovation of a roughly 3,000-square-foot Jupiter residence — kitchen, baths, living areas, mudroom, flooring, lighting, trim and doors — that gives an existing home the feel of a new build.',
    rooms: [
      ['Kitchen', 'Expansive light-oak cabinetry, a large waterfall-style island, integrated appliances and a full-height natural stone backsplash.'],
      ['Living area', 'Custom media wall with floating wood cabinetry, modern stair detailing and an open connection to the kitchen.'],
      ['Primary bath', 'Spa-like double shower, floor-to-ceiling textured tile, frameless glass, rainfall heads, a custom vanity and built-in niches.'],
      ['Secondary bath', 'A compact, high-impact room with bold green tile and warm brass finishes.'],
      ['Mudroom & laundry', 'Full-height cabinetry, bench seating, countertop workspace and a utility sink.'],
      ['Throughout', 'New flooring, lighting, trim, doors, tailored hardware and finishes.']
    ],
    images: marl,
    services: ['whole-home-renovation', 'kitchen-remodeling', 'bathroom-remodeling', 'design-build']
  },
  others: [
    { name: 'Cambridge Residence', style: 'Warm mid-century modern' },
    { name: 'Catherine Residence', style: 'Contemporary industrial' },
    { name: 'Foundry Residence', style: 'Contemporary modern' },
    { name: 'Mainline Residences', style: 'Transitional new construction' },
    { name: 'Stephanie Residence', style: 'Modern traditional' },
    { name: 'Woodland Residence', style: 'Traditional / transitional luxury' }
  ]
};
