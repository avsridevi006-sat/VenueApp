// Mock data for the sporting venue app
const mockAmenities = [
    { id: 1, type: 'food', name: 'Burger Stand', location: 'Section 104', waitTime: 5, status: 'low', canOrder: true, menu: [{id: 'b1', name: 'Classic Burger', price: 12.00}, {id: 'b2', name: 'Fries', price: 5.50}, {id: 'b3', name: 'Fountain Soda', price: 4.00}] },
    { id: 2, type: 'food', name: 'Pizza & Drinks', location: 'Section 112', waitTime: 18, status: 'med', canOrder: true, menu: [{id: 'p1', name: 'Cheese Pizza Slice', price: 8.00}, {id: 'p2', name: 'Pepperoni Slice', price: 9.00}, {id: 'p3', name: 'Bottled Water', price: 4.50}] },
    { id: 3, type: 'food', name: 'Hot Dog Cart', location: 'Section 201', waitTime: 25, status: 'high', canOrder: true, menu: [{id: 'h1', name: 'Stadium Hot Dog', price: 7.00}, {id: 'h2', name: 'Chili Cheese Dog', price: 9.50}, {id: 'h3', name: 'Cold Beer', price: 11.00}] },
    { id: 4, type: 'restroom', name: 'Restroom (Men)', location: 'Section 105', waitTime: 2, status: 'low' },
    { id: 5, type: 'restroom', name: 'Restroom (Women)', location: 'Section 105', waitTime: 12, status: 'med' },
    { id: 6, type: 'merch', name: 'Team Store', location: 'Main Concourse', waitTime: 40, status: 'high' }
];

const mockZones = [
    { id: 'zone-A', x: 20, y: 20, w: 25, h: 25, density: 'med', label: 'Gate A' },
    { id: 'zone-B', x: 75, y: 20, w: 25, h: 25, density: 'low', label: 'Gate B' },
    { id: 'zone-C', x: 20, y: 75, w: 25, h: 25, density: 'high', label: 'Sec 201' },
    { id: 'zone-D', x: 75, y: 75, w: 25, h: 25, density: 'low', label: 'Sec 104' },
    { id: 'zone-E', x: 45, y: 90, w: 25, h: 18, density: 'low', label: 'Exit C' },
    { id: 'zone-center', x: 45, y: 45, w: 30, h: 30, density: 'med', label: 'Concourse' },
    { id: 'zone-outside', x: 0, y: 0, w: 20, h: 20, density: 'low', label: 'Outside' }
];

const mockTimelineEvents = {
    preEntry: [
        { id: 1, type: 'nav', title: 'Optimal Entry Gate', desc: 'Use Gate B to avoid the 15-minute wait at Gate A.', action: 'view-gate' }
    ],
    inside: [
        { id: 2, type: 'nav', title: 'In-Venue Navigation', desc: 'Welcome! Tap below for the fastest route to your seat.', action: 'view-seat' },
        { id: 3, type: 'food', title: 'Concession Update', desc: 'The Burger Stand near your section has no line right now.', action: 'view-food' }
    ],
    postEvent: [
        { id: 4, type: 'nav', title: 'Post-Game Routing', desc: 'Event ended. Use Exit C for the fastest route to your car.', action: 'view-exit' }
    ]
};
