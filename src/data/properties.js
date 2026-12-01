export const mockProperties = [
  {
    id: 'p1',
    name: 'Sunrise Residency',
    location: 'Madhapur, Hyderabad, Telangana',
    totalUnits: 12,
    occupiedUnits: 10,
    vacantUnits: 2,
    expectedRent: 138000,
    units: [
      { id: '101', floor: 1, tenantName: 'Anjali Reddy', rent: 10000, status: 'Occupied', rentStatus: 'Paid', tenantId: 't5' },
      { id: '102', floor: 1, tenantName: 'Kiran Kumar', rent: 11000, status: 'Occupied', rentStatus: 'Paid', tenantId: 't6' },
      { id: '103', floor: 1, tenantName: 'Vacant', rent: 11000, status: 'Vacant', rentStatus: null, tenantId: null },
      { id: '104', floor: 1, tenantName: 'Priya Sharma', rent: 12000, status: 'Occupied', rentStatus: 'Pending', tenantId: 't2' },
      { id: '201', floor: 2, tenantName: 'Vikram Rao', rent: 12500, status: 'Occupied', rentStatus: 'Paid', tenantId: 't3' },
      { id: '202', floor: 2, tenantName: 'Sneha Reddy', rent: 12000, status: 'Occupied', rentStatus: 'Paid', tenantId: 't4' },
      { id: '203', floor: 2, tenantName: 'Ravi Kumar', rent: 12000, status: 'Occupied', rentStatus: 'Pending', maintenance: 'Water Leakage', tenantId: 't1' },
      { id: '204', floor: 2, tenantName: 'Neha Sharma', rent: 13000, status: 'Occupied', rentStatus: 'Paid', tenantId: 't7' },
      { id: '301', floor: 3, tenantName: 'Suresh Kumar', rent: 13500, status: 'Occupied', rentStatus: 'Overdue', tenantId: 't8' },
      { id: '302', floor: 3, tenantName: 'Anjali Kumar', rent: 12500, status: 'Occupied', rentStatus: 'Paid', maintenance: 'Fan Not Working', tenantId: 't9' },
      { id: '303', floor: 3, tenantName: 'Vacant', rent: 13000, status: 'Vacant', rentStatus: null, tenantId: null },
      { id: '304', floor: 3, tenantName: 'Mahesh Rao', rent: 13500, status: 'Occupied', rentStatus: 'Paid', tenantId: 't10' }
    ]
  },
  {
    id: 'p2',
    name: 'Green View Apartments',
    location: 'Kondapur, Hyderabad, Telangana',
    totalUnits: 16,
    occupiedUnits: 14,
    vacantUnits: 2,
    expectedRent: 196000,
    units: []
  }
];
