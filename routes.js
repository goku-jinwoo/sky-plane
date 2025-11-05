document.addEventListener('DOMContentLoaded', function() {
    // Dubai coordinates
    const dubaiCoordinates = [25.2048, 55.2708];
    
    // Initialize the map centered on Dubai
    const map = L.map('map').setView(dubaiCoordinates, 3);
    
    // Add the base map layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add Dubai marker
    const dubaiIcon = L.icon({
        iconUrl: 'https://cdn-icons-png.flaticon.com/512/3009/3009463.png',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });
    
    const dubaiMarker = L.marker(dubaiCoordinates, {icon: dubaiIcon}).addTo(map);
    dubaiMarker.bindPopup("<b>Dubai International Airport</b><br>Emirates Airlines Hub").openPopup();
    
    // Sample Emirates routes data (Dubai to various destinations)
    // In a real implementation, this would come from an API
    const emiratesRoutes = [
        { destination: "London Heathrow", coordinates: [51.4700, -0.4543], flightTime: "7h 45m" },
        { destination: "New York JFK", coordinates: [40.6413, -73.7781], flightTime: "14h 10m" },
        { destination: "Sydney", coordinates: [-33.9399, 151.1753], flightTime: "13h 30m" },
        { destination: "Tokyo Narita", coordinates: [35.7720, 140.3929], flightTime: "9h 30m" },
        { destination: "Paris Charles de Gaulle", coordinates: [49.0097, 2.5479], flightTime: "7h 15m" },
        { destination: "Mumbai", coordinates: [19.0896, 72.8656], flightTime: "3h 15m" },
        { destination: "Johannesburg", coordinates: [-26.1367, 28.2411], flightTime: "8h 15m" },
        { destination: "Bangkok", coordinates: [13.6900, 100.7501], flightTime: "6h 25m" },
        { destination: "Los Angeles", coordinates: [33.9416, -118.4085], flightTime: "16h 20m" },
        { destination: "Rio de Janeiro", coordinates: [-22.8099, -43.2926], flightTime: "14h 40m" }
    ];
    
    // Store all route lines for toggling
    const routeLines = [];
    
    // Function to draw a route line
    function drawRoute(from, to, options = {}) {
        const routePoints = [from, to];
        
        // Create a curved line for better visualization
        const latlngs = [];
        const offsetX = to[1] - from[1];
        const offsetY = to[0] - from[0];
        const r = Math.sqrt(Math.pow(offsetX, 2) + Math.pow(offsetY, 2));
        const theta = Math.atan2(offsetY, offsetX);
        
        // Calculate the midpoint
        const midpointX = (from[1] + to[1]) / 2;
        const midpointY = (from[0] + to[0]) / 2;
        
        // Calculate the arc
        const curveOffset = 20; // Adjust this for more or less curve
        const midX = midpointX + curveOffset * Math.cos(theta + Math.PI/2);
        const midY = midpointY + curveOffset * Math.sin(theta + Math.PI/2);
        
        // Add points to create a curve
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const x = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * midX + t * t * to[1];
            const y = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * midY + t * t * to[0];
            latlngs.push([y, x]);
        }
        
        // Create the route line with animation
        const defaultOptions = {
            color: '#e81932', // Emirates red color
            weight: 2,
            opacity: 0.8,
            dashArray: '5, 5',
            animate: {
                duration: 3000,
                iterations: 1
            }
        };
        
        const mergedOptions = {...defaultOptions, ...options};
        const routeLine = L.polyline(latlngs, mergedOptions).addTo(map);
        
        // Add animation
        if (mergedOptions.animate) {
            const length = routeLine._path.getTotalLength();
            routeLine._path.style.strokeDasharray = length;
            routeLine._path.style.strokeDashoffset = length;
            routeLine._path.style.transition = `stroke-dashoffset ${mergedOptions.animate.duration}ms ease-in-out`;
            
            setTimeout(() => {
                routeLine._path.style.strokeDashoffset = 0;
            }, 100);
        }
        
        return routeLine;
    }
    
    // Function to add destination markers and routes
    function addDestinationAndRoute(destination) {
        // Add destination marker
        const destMarker = L.marker(destination.coordinates).addTo(map);
        destMarker.bindPopup(`<b>${destination.destination}</b><br>Flight time from Dubai: ${destination.flightTime}`);
        
        // Draw route from Dubai to destination
        const routeLine = drawRoute(dubaiCoordinates, destination.coordinates);
        routeLines.push(routeLine);
        
        // Add to route list in sidebar
        const routeItem = document.createElement('div');
        routeItem.className = 'route-item';
        routeItem.innerHTML = `
            <span>${destination.destination}</span>
            <span>${destination.flightTime}</span>
        `;
        
        // Highlight route on hover
        routeItem.addEventListener('mouseenter', () => {
            routeLine.setStyle({
                weight: 4,
                opacity: 1,
                dashArray: null
            });
            destMarker.openPopup();
        });
        
        routeItem.addEventListener('mouseleave', () => {
            routeLine.setStyle({
                weight: 2,
                opacity: 0.8,
                dashArray: '5, 5'
            });
            destMarker.closePopup();
        });
        
        // Add to the route list
        document.getElementById('route-list').appendChild(routeItem);
    }
    
    // Show loading indicator
    const loadingIndicator = document.getElementById('loading-indicator');
    loadingIndicator.style.display = 'block';
    
    // Simulate API loading delay
    setTimeout(() => {
        // Add all destinations and routes
        emiratesRoutes.forEach(destination => {
            addDestinationAndRoute(destination);
        });
        
        // Hide loading indicator
        loadingIndicator.style.display = 'none';
    }, 1500);
    
    // Button event listeners
    document.getElementById('show-all-routes').addEventListener('click', () => {
        routeLines.forEach(line => {
            line.addTo(map);
        });
    });
    
    document.getElementById('focus-dubai').addEventListener('click', () => {
        map.setView(dubaiCoordinates, 3);
    });
    
    // Placeholder for show active flights - would use real-time API data
    document.getElementById('show-active-flights').addEventListener('click', () => {
        alert('This feature requires the OpenSky Network API integration. Please add your API key to enable real-time flight tracking.');
    });
    
    // Instructions for API integration
    console.log('To integrate with real flight data:');
    console.log('1. Sign up for AviationStack, OpenSky Network, or AirLabs API');
    console.log('2. Replace the sample data with API calls');
    console.log('3. Update the drawRoute and addDestinationAndRoute functions to use the API data');
});