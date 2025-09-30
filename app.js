// Application data
const applicationData = {
    student_info: {
        name: "Maha Swetha N",
        roll_number: "22uit024"
    },
    cities: [
        {
            name: "Mumbai",
            temperature_range: [25, 35],
            humidity_range: [60, 85],
            rainfall_range: [0, 15],
            wind_range: [10, 25],
            conditions: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"]
        },
        {
            name: "Chennai", 
            temperature_range: [28, 38],
            humidity_range: [70, 90],
            rainfall_range: [0, 20],
            wind_range: [8, 22],
            conditions: ["Hot", "Humid", "Rainy", "Sunny"]
        },
        {
            name: "Delhi",
            temperature_range: [20, 40],
            humidity_range: [40, 70],
            rainfall_range: [0, 10],
            wind_range: [5, 20],
            conditions: ["Clear", "Hazy", "Dusty", "Pleasant"]
        },
        {
            name: "Kolkata",
            temperature_range: [26, 36],
            humidity_range: [65, 88],
            rainfall_range: [0, 25],
            wind_range: [12, 28],
            conditions: ["Monsoon", "Humid", "Overcast", "Breezy"]
        },
        {
            name: "Madurai",
            temperature_range: [26, 39],
            humidity_range: [55, 80],
            rainfall_range: [0, 30],
            wind_range: [8, 20],
            conditions: ["Hot", "Sunny", "Humid", "Monsoon", "Pleasant"]
        },
        {
            name: "Virudhunagar",
            temperature_range: [25, 38],
            humidity_range: [60, 85],
            rainfall_range: [0, 25],
            wind_range: [10, 22],
            conditions: ["Warm", "Humid", "Rainy", "Clear", "Breezy"]
        }
    ],
    emergency_helplines: [
        {name: "National Emergency", number: "112", type: "urgent", description: "All emergency services"},
        {name: "Police", number: "100", type: "urgent", description: "Police emergency"},
        {name: "Fire Brigade", number: "101", type: "urgent", description: "Fire emergency"},
        {name: "Ambulance", number: "108", type: "urgent", description: "Medical emergency"},
        {name: "Disaster Helpline", number: "1078", type: "disaster", description: "Disaster management"},
        {name: "NDRF", number: "9711077372", type: "disaster", description: "National Disaster Response Force"},
        {name: "Women Helpline", number: "1090", type: "support", description: "Women in distress"},
        {name: "Child Helpline", number: "1098", type: "support", description: "Child protection"},
        {name: "Senior Citizen", number: "14567", type: "support", description: "Elderly support"}
    ],
    recent_disasters: [
        {
            date: "2025-09-25",
            location: "Odisha Coast",
            type: "Cyclone",
            severity: "high",
            description: "Cyclone Dana makes landfall with winds up to 120 km/h",
            status: "Active Response"
        },
        {
            date: "2025-09-22",
            location: "Kerala",
            type: "Floods",
            severity: "medium",
            description: "Heavy monsoon rains cause flooding in Kochi and surrounding areas",
            status: "Recovery Phase"
        },
        {
            date: "2025-09-20",
            location: "Rajasthan",
            type: "Heatwave",
            severity: "medium",
            description: "Temperatures soar above 45°C in Jodhpur and Bikaner",
            status: "Monitoring"
        },
        {
            date: "2025-09-18",
            location: "Mumbai",
            type: "Heavy Rains",
            severity: "low",
            description: "Unexpected heavy rainfall causes waterlogging in low-lying areas",
            status: "Cleared"
        },
        {
            date: "2025-09-15",
            location: "Himachal Pradesh",
            type: "Landslides",
            severity: "high",
            description: "Multiple landslides block highways in Shimla and Manali regions",
            status: "Road Clearing"
        }
    ],
    weather_alerts: [
        {city: "Mumbai", type: "Heavy Rain", level: "orange", description: "Heavy to very heavy rainfall expected"},
        {city: "Chennai", type: "Heat Wave", level: "red", description: "Severe heat wave conditions prevailing"},
        {city: "Delhi", type: "Air Quality", level: "yellow", description: "Poor air quality due to dust storms"},
        {city: "Kolkata", type: "Thunderstorm", level: "orange", description: "Thunderstorm with lightning expected"},
        {city: "Madurai", type: "High Temperature", level: "yellow", description: "Above normal temperatures expected"},
        {city: "Virudhunagar", type: "Moderate Rain", level: "yellow", description: "Light to moderate rainfall likely"}
    ],
    preparedness_checklist: {
        emergency_kit: [
            "First aid kit with essential medicines",
            "Flashlight and extra batteries", 
            "Battery-powered or hand-crank radio",
            "Emergency food (3-day supply for each person)",
            "Water (1 gallon per person per day for 3 days)",
            "Extra clothing and blankets",
            "Important family documents in waterproof container",
            "Cash and credit cards",
            "Emergency contact information",
            "Matches in waterproof container"
        ],
        home_safety: [
            "Install smoke alarms and check batteries monthly",
            "Know how to turn off gas, water, and electricity",
            "Remove or secure items that could fall",
            "Identify safe spots in each room",
            "Practice evacuation routes",
            "Keep fire extinguisher accessible",
            "Secure heavy furniture to walls",
            "Trim trees near house",
            "Clear gutters and drains",
            "Check structural integrity regularly"
        ],
        family_plan: [
            "Identify emergency meeting places",
            "Choose out-of-state contact person",
            "Learn important telephone numbers by heart",
            "Teach children how and when to call emergency numbers",
            "Practice evacuation and shelter plans",
            "Know evacuation routes from home, work, and school",
            "Keep important documents together",
            "Plan for special needs family members",
            "Plan for pets",
            "Review and update plan every six months"
        ]
    }
};

// Weather icons mapping
const weatherIcons = {
    "Sunny": "☀️", "Clear": "☀️", "Hot": "🌞",
    "Cloudy": "☁️", "Partly Cloudy": "⛅", "Overcast": "☁️",
    "Rainy": "🌧️", "Monsoon": "🌧️", "Humid": "🌤️",
    "Hazy": "🌫️", "Dusty": "🌫️", "Pleasant": "🌤️",
    "Breezy": "🌬️", "Warm": "🌤️"
};

// Current weather state
let currentWeatherState = {};

// Checklist states
let checklistStates = {
    emergency_kit: {},
    home_safety: {},
    family_plan: {}
};

// Emergency contacts data
const emergencyContacts = {
    hospitals: [
        {name: "All India Institute of Medical Sciences", city: "Delhi", address: "Ansari Nagar, New Delhi", phone: "011-26588500"},
        {name: "King Edward Memorial Hospital", city: "Mumbai", address: "Parel, Mumbai", phone: "022-24129884"},
        {name: "Apollo Hospitals", city: "Chennai", address: "Greams Road, Chennai", phone: "044-28290200"},
        {name: "SSKM Hospital", city: "Kolkata", address: "244 AJC Bose Road, Kolkata", phone: "033-22041000"},
        {name: "Meenakshi Mission Hospital", city: "Madurai", address: "Lake Area, Madurai", phone: "0452-2580581"},
        {name: "Saravana Hospital", city: "Virudhunagar", address: "Sivakasi Main Road", phone: "04562-271234"}
    ],
    police: [
        {name: "Delhi Police Headquarters", city: "Delhi", address: "Jai Singh Road, New Delhi", phone: "011-23094000"},
        {name: "Mumbai Police Headquarters", city: "Mumbai", address: "Crawford Market, Mumbai", phone: "022-22621855"},
        {name: "Chennai Police Commissioner", city: "Chennai", address: "Egmore, Chennai", phone: "044-28447701"},
        {name: "Kolkata Police", city: "Kolkata", address: "Lalbazar, Kolkata", phone: "033-22144000"},
        {name: "Madurai Police", city: "Madurai", address: "Town Hall Road, Madurai", phone: "0452-2345100"},
        {name: "Virudhunagar Police", city: "Virudhunagar", address: "Collectorate Complex", phone: "04562-250100"}
    ],
    fire: [
        {name: "Delhi Fire Service", city: "Delhi", address: "Connaught Place, New Delhi", phone: "011-23350054"},
        {name: "Mumbai Fire Brigade", city: "Mumbai", address: "Byculla, Mumbai", phone: "022-23026666"},
        {name: "Chennai Fire Service", city: "Chennai", address: "Egmore, Chennai", phone: "044-28447890"},
        {name: "Kolkata Fire Brigade", city: "Kolkata", address: "Shakespeare Sarani, Kolkata", phone: "033-22121000"},
        {name: "Madurai Fire Service", city: "Madurai", address: "Corporation Office", phone: "0452-2533101"},
        {name: "Virudhunagar Fire Station", city: "Virudhunagar", address: "Bypass Road", phone: "04562-252101"}
    ],
    shelters: [
        {name: "Red Cross Emergency Shelter", city: "Delhi", address: "Red Cross Bhawan, New Delhi", phone: "011-23711551"},
        {name: "Municipal Emergency Center", city: "Mumbai", address: "BMC Building, Mumbai", phone: "022-22694725"},
        {name: "Corporation Emergency Shelter", city: "Chennai", address: "Ripon Building, Chennai", phone: "044-25619113"},
        {name: "Kolkata Municipal Shelter", city: "Kolkata", address: "BBD Bag, Kolkata", phone: "033-22862394"},
        {name: "District Emergency Center", city: "Madurai", address: "Collector Office Complex", phone: "0452-2525471"},
        {name: "Community Emergency Center", city: "Virudhunagar", address: "Municipal Building", phone: "04562-250471"}
    ]
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeWeatherData();
    generateWeatherCards();
    generateWeatherAlerts();
    generateEmergencyHelplines();
    generateRecentDisasters();
    generatePreparednessChecklists();
    generateEmergencyContacts();
    setupEventListeners();
    updateDateTime();
    startAutoUpdate();
    updateLastUpdatedTime();
});

// Initialize weather data
function initializeWeatherData() {
    applicationData.cities.forEach(city => {
        currentWeatherState[city.name] = generateWeatherData(city);
    });
    updateMainWeatherDisplay('Mumbai');
    updateAllCityCards();
    setActiveWeatherCard('Mumbai');
}

// Generate weather data for a city
function generateWeatherData(cityConfig) {
    const temperature = getRandomInRange(cityConfig.temperature_range[0], cityConfig.temperature_range[1]);
    const humidity = getRandomInRange(cityConfig.humidity_range[0], cityConfig.humidity_range[1]);
    const rainfall = getRandomInRange(cityConfig.rainfall_range[0], cityConfig.rainfall_range[1]);
    const windSpeed = getRandomInRange(cityConfig.wind_range[0], cityConfig.wind_range[1]);
    const condition = cityConfig.conditions[Math.floor(Math.random() * cityConfig.conditions.length)];
    
    return {
        city: cityConfig.name,
        temperature,
        humidity,
        rainfall,
        windSpeed,
        condition,
        icon: weatherIcons[condition] || "🌤️"
    };
}

// Generate weather cards
function generateWeatherCards() {
    const weatherGrid = document.getElementById('weather-grid');
    weatherGrid.innerHTML = '';
    
    applicationData.cities.forEach(city => {
        const weather = currentWeatherState[city.name];
        const card = document.createElement('div');
        card.className = 'weather-card card';
        card.setAttribute('data-city', city.name);
        card.innerHTML = `
            <div class="card__body">
                <h4>${city.name}</h4>
                <div class="mini-weather">
                    <div class="mini-temp"><span class="temp-value">${weather.temperature}</span>°C</div>
                    <div class="mini-icon">${weather.icon}</div>
                </div>
                <div class="mini-details">
                    <small>Humidity: <span class="humidity-value">${weather.humidity}</span>%</small>
                    <small>Wind: <span class="wind-value">${weather.windSpeed}</span> km/h</small>
                </div>
            </div>
        `;
        weatherGrid.appendChild(card);
    });
}

// Generate weather alerts
function generateWeatherAlerts() {
    const alertsGrid = document.getElementById('alerts-grid');
    alertsGrid.innerHTML = '';
    
    applicationData.weather_alerts.forEach(alert => {
        const alertCard = document.createElement('div');
        alertCard.className = `alert-card ${alert.level}`;
        alertCard.innerHTML = `
            <div class="alert-header">
                <h4>${alert.city}</h4>
                <span class="alert-level ${alert.level}">${alert.level}</span>
            </div>
            <div class="alert-type"><strong>${alert.type}</strong></div>
            <p>${alert.description}</p>
        `;
        alertsGrid.appendChild(alertCard);
    });
}

// Generate emergency helplines
function generateEmergencyHelplines() {
    const helplinesGrid = document.getElementById('helplines-grid');
    helplinesGrid.innerHTML = '';
    
    applicationData.emergency_helplines.forEach(helpline => {
        const helplineCard = document.createElement('div');
        helplineCard.className = `helpline-card ${helpline.type}`;
        helplineCard.innerHTML = `
            <h4>${helpline.name}</h4>
            <div class="helpline-number">${helpline.number}</div>
            <p>${helpline.description}</p>
            <button class="dial-btn" onclick="dialNumber('${helpline.number}')">
                📞 Quick Dial
            </button>
        `;
        helplinesGrid.appendChild(helplineCard);
    });
}

// Generate recent disasters
function generateRecentDisasters() {
    const disastersGrid = document.getElementById('disasters-grid');
    disastersGrid.innerHTML = '';
    
    applicationData.recent_disasters.forEach(disaster => {
        const disasterCard = document.createElement('div');
        disasterCard.className = `disaster-card ${disaster.severity}`;
        disasterCard.innerHTML = `
            <div class="disaster-header">
                <div class="disaster-type">${disaster.type}</div>
                <div class="disaster-date">${formatDate(disaster.date)}</div>
            </div>
            <div class="disaster-location">${disaster.location}</div>
            <p>${disaster.description}</p>
            <div class="disaster-status">${disaster.status}</div>
        `;
        disastersGrid.appendChild(disasterCard);
    });
}

// Generate preparedness checklists
function generatePreparednessChecklists() {
    Object.keys(applicationData.preparedness_checklist).forEach(category => {
        const listElement = document.getElementById(`${category.replace('_', '-')}-list`);
        const items = applicationData.preparedness_checklist[category];
        
        // Add progress bar
        const progressHtml = `
            <div class="checklist-progress">
                <div class="checklist-progress-bar" id="${category}-progress"></div>
            </div>
        `;
        listElement.innerHTML = progressHtml;
        
        items.forEach((item, index) => {
            const checklistItem = document.createElement('div');
            checklistItem.className = 'checklist-item';
            const itemId = `${category}-${index}`;
            
            checklistItem.innerHTML = `
                <div class="checklist-checkbox" id="checkbox-${itemId}" onclick="toggleChecklistItem('${category}', '${index}')"></div>
                <div class="checklist-text">${item}</div>
            `;
            listElement.appendChild(checklistItem);
        });
        
        updateChecklistProgress(category);
    });
}

// Generate emergency contacts
function generateEmergencyContacts() {
    Object.keys(emergencyContacts).forEach(category => {
        const contactsList = document.getElementById(`${category}-list`);
        contactsList.innerHTML = '';
        
        emergencyContacts[category].forEach(contact => {
            const contactCard = document.createElement('div');
            contactCard.className = 'contact-card';
            contactCard.innerHTML = `
                <div class="contact-name">${contact.name}</div>
                <div class="contact-address">${contact.address}</div>
                <div class="contact-phone">${contact.phone}</div>
            `;
            contactsList.appendChild(contactCard);
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // City selector change
    const citySelect = document.getElementById('city-select');
    citySelect.addEventListener('change', function() {
        const selectedCity = this.value;
        updateMainWeatherDisplay(selectedCity);
        setActiveWeatherCard(selectedCity);
    });
    
    // Weather card clicks
    document.addEventListener('click', function(e) {
        if (e.target.closest('.weather-card')) {
            const card = e.target.closest('.weather-card');
            const city = card.getAttribute('data-city');
            updateMainWeatherDisplay(city);
            setActiveWeatherCard(city);
        }
    });
    
    // Tab system
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('tab-btn')) {
            const tabName = e.target.getAttribute('data-tab');
            const parentContainer = e.target.closest('.preparedness-tabs, .contacts-tabs');
            switchTab(parentContainer, tabName);
        }
    });
    
    // Smooth scrolling navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Update time every minute
    setInterval(updateDateTime, 60000);
}

// Utility functions
function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function updateMainWeatherDisplay(city) {
    const weather = currentWeatherState[city];
    
    document.getElementById('current-city').textContent = weather.city;
    document.getElementById('current-temp').textContent = weather.temperature;
    document.getElementById('current-condition').textContent = weather.condition;
    document.getElementById('current-humidity').textContent = weather.humidity + '%';
    document.getElementById('current-rainfall').textContent = weather.rainfall + ' mm';
    document.getElementById('current-wind').textContent = weather.windSpeed + ' km/h';
    document.getElementById('weather-icon-display').textContent = weather.icon;
}

function updateAllCityCards() {
    Object.keys(currentWeatherState).forEach(city => {
        const weather = currentWeatherState[city];
        const card = document.querySelector(`[data-city="${city}"]`);
        
        if (card) {
            card.querySelector('.temp-value').textContent = weather.temperature;
            card.querySelector('.humidity-value').textContent = weather.humidity;
            card.querySelector('.wind-value').textContent = weather.windSpeed;
            card.querySelector('.mini-icon').textContent = weather.icon;
        }
    });
}

function setActiveWeatherCard(city) {
    document.querySelectorAll('.weather-card').forEach(card => {
        card.classList.remove('active');
    });
    
    const activeCard = document.querySelector(`[data-city="${city}"]`);
    if (activeCard) {
        activeCard.classList.add('active');
    }
    
    document.getElementById('city-select').value = city;
}

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata'
    };
    
    const formattedDateTime = now.toLocaleDateString('en-IN', options);
    document.getElementById('current-date-time').textContent = formattedDateTime + ' IST';
}

function updateLastUpdatedTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-IN', { 
        timeZone: 'Asia/Kolkata',
        hour12: true 
    });
    document.getElementById('last-updated').textContent = timeString;
}

function startAutoUpdate() {
    setInterval(() => {
        document.querySelector('.current-weather-card').classList.add('weather-loading');
        document.querySelectorAll('.weather-card').forEach(card => {
            card.classList.add('weather-loading');
        });
        
        setTimeout(() => {
            applicationData.cities.forEach(cityConfig => {
                currentWeatherState[cityConfig.name] = generateWeatherData(cityConfig);
            });
            
            const currentCity = document.getElementById('current-city').textContent;
            updateMainWeatherDisplay(currentCity);
            updateAllCityCards();
            updateLastUpdatedTime();
            
            document.querySelector('.current-weather-card').classList.remove('weather-loading');
            document.querySelectorAll('.weather-card').forEach(card => {
                card.classList.remove('weather-loading');
            });
        }, 300);
    }, 5000);
}

function dialNumber(number) {
    // In a real application, this would integrate with phone systems
    alert(`Dialing ${number}...\n\nNote: In a real emergency app, this would actually place a call.`);
    console.log(`Emergency dial: ${number}`);
}

function switchTab(container, tabName) {
    // Update tab buttons
    container.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    container.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update tab contents
    container.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    container.querySelector(`#${tabName}-content`).classList.add('active');
}

function toggleChecklistItem(category, index) {
    const itemId = `${category}-${index}`;
    const checkbox = document.getElementById(`checkbox-${itemId}`);
    const item = checkbox.closest('.checklist-item');
    
    if (!checklistStates[category]) {
        checklistStates[category] = {};
    }
    
    checklistStates[category][index] = !checklistStates[category][index];
    
    if (checklistStates[category][index]) {
        checkbox.classList.add('checked');
        item.classList.add('completed');
    } else {
        checkbox.classList.remove('checked');
        item.classList.remove('completed');
    }
    
    updateChecklistProgress(category);
}

function updateChecklistProgress(category) {
    const total = applicationData.preparedness_checklist[category].length;
    const completed = Object.values(checklistStates[category] || {}).filter(Boolean).length;
    const percentage = (completed / total) * 100;
    
    const progressBar = document.getElementById(`${category}-progress`);
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
}

// Accessibility and keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Weather alert checking
function checkWeatherAlerts() {
    Object.keys(currentWeatherState).forEach(city => {
        const weather = currentWeatherState[city];
        
        if (weather.temperature > 38) {
            console.log(`🌡️ Heat Alert: ${city} temperature is ${weather.temperature}°C`);
        }
        
        if (weather.rainfall > 20) {
            console.log(`🌧️ Rainfall Alert: ${city} rainfall is ${weather.rainfall}mm`);
        }
        
        if (weather.windSpeed > 25) {
            console.log(`💨 Wind Alert: ${city} wind speed is ${weather.windSpeed} km/h`);
        }
    });
}

setInterval(checkWeatherAlerts, 10000);

// Initialize animations
window.addEventListener('load', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Export functionality
window.exportWeatherData = function() {
    const dataStr = JSON.stringify(currentWeatherState, null, 2);
    console.log('Current Weather Data:', dataStr);
    return currentWeatherState;
};

window.exportChecklistProgress = function() {
    console.log('Checklist Progress:', checklistStates);
    return checklistStates;
};

// Console welcome message
console.log('🌤️ Weather Forecasting & Disaster Management Portal');
console.log('👨‍🎓 Student: Maha Swetha N | Roll No: 22uit024');
console.log('🚨 Comprehensive Emergency Management System');
console.log('📊 Weather data updates every 5 seconds');
console.log('🔍 Use exportWeatherData() to view current weather data');
console.log('📋 Use exportChecklistProgress() to view checklist progress');

console.log('✅ Comprehensive disaster management portal loaded successfully');