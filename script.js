// Enhanced celestial bodies data
const celestialBodies = [
  {
    id: 'sun',
    name: 'The Sun',
    type: 'Star',
    diameter: '1,391,000 km',
    distance: 'Center of Solar System',
    orbit: 'N/A',
    fact: 'The Sun contains 99.86% of the mass in the entire solar system!',
    size: 100,
    color: '#ffd700',
    isSun: true
  },
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'Planet',
    diameter: '4,879 km',
    distance: '57.9 million km',
    orbit: '88 days',
    fact: 'Smallest planet and closest to the Sun!',
    orbitRadius: 120,
    size: 25,
    color: '#8c7b6b',
    duration: 4
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'Planet',
    diameter: '12,104 km',
    distance: '108.2 million km',
    orbit: '225 days',
    fact: 'Hottest planet in our solar system!',
    orbitRadius: 160,
    size: 28,
    color: '#e39e54',
    duration: 8
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Planet',
    diameter: '12,742 km',
    distance: '149.6 million km',
    orbit: '365 days',
    fact: 'Only planet known to support life!',
    orbitRadius: 200,
    size: 30,
    color: '#6b93d6',
    duration: 12
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'Planet',
    diameter: '6,779 km',
    distance: '227.9 million km',
    orbit: '687 days',
    fact: 'Home to the largest volcano in the solar system!',
    orbitRadius: 240,
    size: 26,
    color: '#ff4500',
    duration: 18
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Planet',
    diameter: '139,820 km',
    distance: '778.5 million km',
    orbit: '12 years',
    fact: 'So large that all other planets could fit inside it!',
    orbitRadius: 300,
    size: 55,
    color: '#d2b48c',
    duration: 30
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'Planet',
    diameter: '116,460 km',
    distance: '1.4 billion km',
    orbit: '29 years',
    fact: 'Famous for its beautiful rings!',
    orbitRadius: 360,
    size: 50,
    color: '#f0e68c',
    duration: 45
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'Planet',
    diameter: '50,724 km',
    distance: '2.9 billion km',
    orbit: '84 years',
    fact: 'Rotates on its side!',
    orbitRadius: 420,
    size: 40,
    color: '#afeeee',
    duration: 60
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'Planet',
    diameter: '49,244 km',
    distance: '4.5 billion km',
    orbit: '165 years',
    fact: 'Has the strongest winds in the solar system!',
    orbitRadius: 480,
    size: 38,
    color: '#1e90ff',
    duration: 75
  },
  // Dwarf Planets
  {
    id: 'pluto',
    name: 'Pluto',
    type: 'Dwarf Planet',
    diameter: '2,377 km',
    distance: '5.9 billion km',
    orbit: '248 years',
    fact: 'Was considered the ninth planet until 2006!',
    orbitRadius: 520,
    size: 18,
    color: '#c0c0c0',
    duration: 90,
    category: 'dwarf'
  },
  {
    id: 'ceres',
    name: 'Ceres',
    type: 'Dwarf Planet',
    diameter: '946 km',
    distance: '413 million km',
    orbit: '4.6 years',
    fact: 'Largest object in the asteroid belt between Mars and Jupiter!',
    orbitRadius: 280,
    size: 15,
    color: '#a9a9a9',
    duration: 25,
    category: 'dwarf'
  },
  // Asteroid Belt
  {
    id: 'asteroid-belt',
    name: 'Asteroid Belt',
    type: 'Asteroid Field',
    diameter: 'Varies',
    distance: '329-478 million km',
    orbit: '3-6 years',
    fact: 'Contains millions of asteroids, but mostly empty space!',
    orbitRadius: 270,
    size: 5,
    color: '#808080',
    duration: 20,
    category: 'asteroid'
  }
];

// Moons data
const moons = [
  {
    id: 'moon',
    name: 'The Moon',
    type: 'Moon',
    diameter: '3,474 km',
    distance: '384,400 km from Earth',
    orbit: '27.3 days',
    fact: 'The only celestial body beyond Earth that humans have set foot on!',
    parent: 'Earth',
    color: '#d3d3d3',
    icon: '🌕'
  },
  {
    id: 'europa',
    name: 'Europa',
    type: 'Moon',
    diameter: '3,122 km',
    distance: '671,000 km from Jupiter',
    orbit: '3.5 days',
    fact: 'Has a subsurface ocean that may harbor life!',
    parent: 'Jupiter',
    color: '#f0e68c',
    icon: '🛰️'
  },
  {
    id: 'titan',
    name: 'Titan',
    type: 'Moon',
    diameter: '5,151 km',
    distance: '1.2 million km from Saturn',
    orbit: '16 days',
    fact: 'Has a thick atmosphere and lakes of liquid methane!',
    parent: 'Saturn',
    color: '#ffa500',
    icon: '🛰️'
  },
  {
    id: 'ganymede',
    name: 'Ganymede',
    type: 'Moon',
    diameter: '5,262 km',
    distance: '1.1 million km from Jupiter',
    orbit: '7.2 days',
    fact: 'Largest moon in the solar system, even bigger than Mercury!',
    parent: 'Jupiter',
    color: '#d2b48c',
    icon: '🛰️'
  }
];

// Comets data - FIXED: Escaped apostrophe
const comets = [
  {
    id: 'halley',
    name: 'Halley\'s Comet',
    type: 'Comet',
    diameter: '11 km (nucleus)',
    distance: 'Varies',
    orbit: '75-76 years',
    fact: 'Most famous comet, last appeared in 1986 and will return in 2061!',
    color: '#ffffff',
    icon: '☄️'
  },
  {
    id: 'hale-bopp',
    name: 'Comet Hale-Bopp',
    type: 'Comet',
    diameter: '40-80 km (nucleus)',
    distance: 'Varies',
    orbit: '2,533 years',
    fact: 'One of the most widely observed comets of the 20th century!',
    color: '#e6e6fa',
    icon: '☄️'
  }
];

// Exoplanets data
const exoplanets = [
  {
    id: 'proxima-b',
    name: 'Proxima Centauri b',
    type: 'Exoplanet',
    diameter: 'Estimated similar to Earth',
    distance: '4.24 light-years',
    orbit: '11.2 days',
    fact: 'Closest known exoplanet to our solar system, in the habitable zone!',
    color: '#9370db',
    icon: '🪐'
  },
  {
    id: 'trappist-1e',
    name: 'TRAPPIST-1e',
    type: 'Exoplanet',
    diameter: 'Estimated similar to Earth',
    distance: '39 light-years',
    orbit: '6.1 days',
    fact: 'One of seven Earth-sized planets in the TRAPPIST-1 system!',
    color: '#87ceeb',
    icon: '🪐'
  },
  {
    id: 'kepler-186f',
    name: 'Kepler-186f',
    type: 'Exoplanet',
    diameter: 'Estimated 1.1x Earth',
    distance: '582 light-years',
    orbit: '130 days',
    fact: 'First Earth-sized planet discovered in the habitable zone!',
    color: '#98fb98',
    icon: '🪐'
  }
];

// Quiz questions
const quizQuestions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Jupiter", "Neptune"],
    answer: 2
  },
  {
    question: "Which planet has the most prominent rings?",
    options: ["Jupiter", "Uranus", "Saturn", "Neptune"],
    answer: 2
  },
  {
    question: "What is the hottest planet in our solar system?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: 1
  },
  {
    question: "Which dwarf planet was once considered the ninth planet?",
    options: ["Ceres", "Eris", "Pluto", "Makemake"],
    answer: 2
  }
];

// Global variables for enhanced features
let currentSpeed = 1;
let currentZoom = 1;
let isAutoRotating = false;
let showDwarfPlanets = false;
let currentQuizQuestion = 0;
let quizScore = 0;

// Create starfield background
function createStarfield() {
  const starsContainer = document.getElementById('stars');
  const starCount = 200;
  
  // Clear existing stars
  starsContainer.innerHTML = '';
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 3;
    const starType = size < 1 ? 'small' : size < 2 ? 'medium' : 'large';
    
    star.className = `star ${starType}`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.opacity = Math.random() * 0.8 + 0.2;
    star.style.animation = `twinkle ${Math.random() * 5 + 3}s infinite alternate`;
    
    starsContainer.appendChild(star);
  }
}

// Create nebula background
function createNebula() {
  // Nebula is created with CSS, this function is for future enhancements
  console.log('Nebula created');
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Starting Cosmic Explorer...');
  createStarfield();
  createNebula();
  createSolarSystem();
  setupEventListeners();
  setupTabs();
  populateComparisonDropdowns();
  populateExpandedContent();
  forceEnableCelestialBodies();
  console.log('✅ Cosmic Explorer Ready!');
});

// Create the solar system
function createSolarSystem() {
  const solarSystem = document.querySelector('.solar-system');
  if (!solarSystem) {
    console.error('Solar system container not found');
    return;
  }
  
  solarSystem.innerHTML = ''; // Clear any existing content
  
  // Create celestial bodies
  celestialBodies.forEach(body => {
    if (body.isSun) {
      // Create Sun
      const sun = document.createElement('div');
      sun.className = 'sun celestial-body';
      sun.id = body.id;
      sun.title = `Click to learn about ${body.name}`;
      sun.style.cssText = `
        width: ${body.size}px;
        height: ${body.size}px;
        background: ${body.color};
        box-shadow: 0 0 80px #ff4500, 0 0 120px #ff8c00;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        cursor: pointer;
        z-index: 10;
      `;
      solarSystem.appendChild(sun);
    } else {
      // Skip dwarf planets and asteroids if not toggled
      if ((body.category === 'dwarf' || body.category === 'asteroid') && !showDwarfPlanets) {
        return;
      }
      
      // Create planet container
      const container = document.createElement('div');
      container.className = `planet-container ${body.id}-container`;
      container.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        animation: orbit ${body.duration}s linear infinite;
        animation-play-state: running;
      `;
      
      // Create orbit
      const orbit = document.createElement('div');
      orbit.className = 'orbit';
      orbit.style.cssText = `
        width: ${body.orbitRadius * 2}px;
        height: ${body.orbitRadius * 2}px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      `;
      
      // Create planet
      const planetElement = document.createElement('div');
      planetElement.className = `celestial-body ${body.id}`;
      planetElement.id = body.id;
      planetElement.title = `Click to learn about ${body.name}`;
      
      // Style the planet
      planetElement.style.cssText = `
        width: ${body.size}px;
        height: ${body.size}px;
        background: ${body.color};
        box-shadow: 0 0 20px ${body.color};
        left: ${body.orbitRadius}px;
        top: -${body.size / 2}px;
        position: absolute;
        border-radius: 50%;
        cursor: pointer;
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
        border: 2px solid #00ff00;
        pointer-events: auto !important;
      `;
      
      // Add Saturn's ring
      if (body.id === 'saturn') {
        const ring = document.createElement('div');
        ring.style.cssText = `
          position: absolute;
          width: ${body.size * 1.8}px;
          height: ${body.size * 0.3}px;
          background: linear-gradient(90deg, transparent, #f0e68c, transparent);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(20deg);
          border-radius: 50%;
          z-index: 5;
        `;
        planetElement.appendChild(ring);
      }
      
      // Assemble
      container.appendChild(orbit);
      container.appendChild(planetElement);
      solarSystem.appendChild(container);
    }
    
    console.log(`✅ Created ${body.name}`);
  });
}

// FORCE ENABLE ALL CELESTIAL BODIES
function forceEnableCelestialBodies() {
  console.log('🔧 FORCE ENABLING ALL CELESTIAL BODIES...');
  celestialBodies.forEach(body => {
    const element = document.getElementById(body.id);
    if (element) {
      // Remove any existing events first
      const newElement = element.cloneNode(true);
      element.parentNode.replaceChild(newElement, element);
      
      // Force styling for planets
      if (!body.isSun) {
        newElement.style.pointerEvents = 'auto';
        newElement.style.cursor = 'pointer';
        newElement.style.zIndex = '100';
        newElement.style.border = '2px solid #00ff00';
      }
      
      // Add visual feedback
      newElement.addEventListener('mouseenter', function(e) {
        console.log(`🖱️ HOVER: ${body.name}`);
        if (body.isSun) {
          this.style.transform = 'translate(-50%, -50%) scale(1.2)';
        } else {
          this.style.transform = 'scale(1.8)';
        }
        this.style.filter = 'brightness(1.5)';
        this.style.border = body.isSun ? '2px solid gold' : '2px solid cyan';
        this.style.boxShadow = body.isSun ? 
          '0 0 100px #ff4500, 0 0 150px #ff8c00, 0 0 200px gold' : 
          '0 0 30px cyan';
        this.style.zIndex = '200';
        
        // Show enhanced tooltip
        showTooltip(e, body);
      });
      
      newElement.addEventListener('mouseleave', function() {
        console.log(`🖱️ LEAVE: ${body.name}`);
        if (body.isSun) {
          this.style.transform = 'translate(-50%, -50%) scale(1)';
          this.style.border = '2px solid transparent';
          this.style.boxShadow = '0 0 80px #ff4500, 0 0 120px #ff8c00';
        } else {
          this.style.transform = 'scale(1)';
          this.style.border = '2px solid #00ff00';
          this.style.boxShadow = `0 0 20px ${body.color}`;
        }
        this.style.filter = 'brightness(1)';
        this.style.zIndex = body.isSun ? '10' : '100';
        
        // Hide tooltip
        hideTooltip();
      });
      
      newElement.addEventListener('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        console.log(`🌞 CLICKED: ${body.name}`);
        
        // Visual feedback
        if (body.isSun) {
          this.style.boxShadow = '0 0 150px #ff4500, 0 0 200px #ff8c00, 0 0 250px gold';
        } else {
          this.style.boxShadow = '0 0 40px gold';
        }
        
        setTimeout(() => {
          if (body.isSun) {
            this.style.boxShadow = '0 0 80px #ff4500, 0 0 120px #ff8c00';
          } else {
            this.style.boxShadow = `0 0 20px ${body.color}`;
          }
        }, 500);
        
        showCelestialInfo(body);
      });
      
      console.log(`✅ Force enabled: ${body.name}`);
    } else {
      console.log(`❌ Celestial body not found: ${body.name}`);
    }
  });
}

// Show enhanced tooltip - FIXED: Template literal syntax
function showTooltip(e, body) {
  const tooltip = document.getElementById('tooltip');
  if (tooltip) {
    tooltip.textContent = `${body.name} - ${body.type}`;
    tooltip.classList.add('active');
    // Position tooltip near cursor
    tooltip.style.left = `${e.pageX + 15}px`;
    tooltip.style.top = `${e.pageY + 15}px`;
  }
}

// Hide tooltip
function hideTooltip() {
  const tooltip = document.getElementById('tooltip');
  if (tooltip) {
    tooltip.classList.remove('active');
  }
}

// Setup event listeners for controls
function setupEventListeners() {
  // Toggle animations
  const toggleAnimationsBtn = document.getElementById('toggleAnimations');
  if (toggleAnimationsBtn) {
    toggleAnimationsBtn.addEventListener('click', function() {
      const containers = document.querySelectorAll('.planet-container');
      const isPaused = containers[0]?.style.animationPlayState === 'paused';
      containers.forEach(container => {
        container.style.animationPlayState = isPaused ? 'running' : 'paused';
      });
      this.textContent = isPaused ? '⏸️ Pause Animations' : '▶️ Resume Animations';
    });
  }

  // Reset view
  const resetViewBtn = document.getElementById('resetView');
  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', () => {
      document.querySelectorAll('.planet-container').forEach(container => {
        container.style.animationPlayState = 'running';
      });
      const toggleAnimationsBtn = document.getElementById('toggleAnimations');
      if (toggleAnimationsBtn) {
        toggleAnimationsBtn.textContent = '⏸️ Pause Animations';
      }
      closeInfoPanel();
      resetZoom();
      setAnimationSpeed(1);
      const speedControl = document.getElementById('speedControl');
      if (speedControl) speedControl.value = 1;
      const speedValue = document.getElementById('speedValue');
      if (speedValue) speedValue.textContent = '1x';
      toggleAutoRotate(false);
      const autoRotateBtn = document.getElementById('autoRotate');
      if (autoRotateBtn) autoRotateBtn.textContent = '🔄 Auto Rotate';
    });
  }

  // Toggle stars
  const toggleStarsBtn = document.getElementById('toggleStars');
  if (toggleStarsBtn) {
    toggleStarsBtn.addEventListener('click', function() {
      const stars = document.getElementById('stars');
      if (stars) {
        const isVisible = stars.style.display !== 'none';
        stars.style.display = isVisible ? 'none' : 'block';
        this.textContent = isVisible ? '✨ Show Stars' : '🌑 Hide Stars';
      }
    });
  }

  // Speed control
  const speedControl = document.getElementById('speedControl');
  if (speedControl) {
    speedControl.addEventListener('input', function(e) {
      const speed = parseFloat(e.target.value);
      setAnimationSpeed(speed);
      const speedValue = document.getElementById('speedValue');
      if (speedValue) speedValue.textContent = `${speed}x`;
    });
  }

  // Zoom controls
  const zoomInBtn = document.getElementById('zoomIn');
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      zoomIn();
    });
  }

  const zoomOutBtn = document.getElementById('zoomOut');
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      zoomOut();
    });
  }

  // Auto rotate
  const autoRotateBtn = document.getElementById('autoRotate');
  if (autoRotateBtn) {
    autoRotateBtn.addEventListener('click', function() {
      toggleAutoRotate(!isAutoRotating);
      this.textContent = isAutoRotating ? '⏹️ Stop Rotation' : '🔄 Auto Rotate';
    });
  }

  // Toggle dwarf planets
  const toggleDwarfPlanetsBtn = document.getElementById('toggleDwarfPlanets');
  if (toggleDwarfPlanetsBtn) {
    toggleDwarfPlanetsBtn.addEventListener('click', function() {
      showDwarfPlanets = !showDwarfPlanets;
      createSolarSystem();
      forceEnableCelestialBodies();
      this.textContent = showDwarfPlanets ? '🪐 Hide Dwarf Planets' : '🪐 Show Dwarf Planets';
    });
  }

  // Close button
  const closeBtn = document.getElementById('closeBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeInfoPanel);
  }

  // Quiz next question button
  const nextQuestionBtn = document.getElementById('nextQuestion');
  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', nextQuizQuestion);
  }

  // Comparison button
  const compareButton = document.getElementById('compareButton');
  if (compareButton) {
    compareButton.addEventListener('click', compareCelestialBodies);
  }
}

// Setup tabs functionality
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked button
      button.classList.add('active');
      
      // Show corresponding content
      const tabId = button.getAttribute('data-tab');
      const tabContent = document.getElementById(`${tabId}-tab`);
      if (tabContent) {
        tabContent.classList.add('active');
      }
    });
  });
}

// Populate comparison dropdowns
function populateComparisonDropdowns() {
  const dropdown1 = document.getElementById('compareBody1');
  const dropdown2 = document.getElementById('compareBody2');
  
  if (!dropdown1 || !dropdown2) return;
  
  // Clear existing options
  dropdown1.innerHTML = '<option value="">Select first body</option>';
  dropdown2.innerHTML = '<option value="">Select second body</option>';

  // Add all celestial bodies
  celestialBodies.forEach(body => {
    const option1 = document.createElement('option');
    option1.value = body.id;
    option1.textContent = body.name;
    dropdown1.appendChild(option1);
    
    const option2 = document.createElement('option');
    option2.value = body.id;
    option2.textContent = body.name;
    dropdown2.appendChild(option2);
  });

  // Add moons
  moons.forEach(moon => {
    const option1 = document.createElement('option');
    option1.value = moon.id;
    option1.textContent = `${moon.name} (Moon)`;
    dropdown1.appendChild(option1);
    
    const option2 = document.createElement('option');
    option2.value = moon.id;
    option2.textContent = `${moon.name} (Moon)`;
    dropdown2.appendChild(option2);
  });
}

// Populate expanded content sections
function populateExpandedContent() {
  // Dwarf Planets
  const dwarfPlanetsGrid = document.getElementById('dwarfPlanetsGrid');
  if (dwarfPlanetsGrid) {
    const dwarfPlanets = celestialBodies.filter(body => body.category === 'dwarf');
    dwarfPlanets.forEach(planet => {
      const card = createCelestialCard(planet);
      dwarfPlanetsGrid.appendChild(card);
    });
  }

  // Moons
  const moonsGrid = document.getElementById('moonsGrid');
  if (moonsGrid) {
    moons.forEach(moon => {
      const card = createCelestialCard(moon, moon.icon);
      moonsGrid.appendChild(card);
    });
  }

  // Comets
  const cometsGrid = document.getElementById('cometsGrid');
  if (cometsGrid) {
    comets.forEach(comet => {
      const card = createCelestialCard(comet, comet.icon);
      cometsGrid.appendChild(card);
    });
  }

  // Exoplanets
  const exoplanetsGrid = document.getElementById('exoplanetsGrid');
  if (exoplanetsGrid) {
    exoplanets.forEach(exoplanet => {
      const card = createCelestialCard(exoplanet, exoplanet.icon);
      exoplanetsGrid.appendChild(card);
    });
  }
}

// Create celestial card for expanded content
function createCelestialCard(body, icon = '🌍') {
  const card = document.createElement('div');
  card.className = 'celestial-card';
  card.innerHTML = `
    <h3><span class="celestial-icon">${icon}</span> ${body.name}</h3>
    <p><strong>Type:</strong> ${body.type}</p>
    <p><strong>Diameter:</strong> ${body.diameter}</p>
    <p><strong>Distance:</strong> ${body.distance}</p>
    <p><strong>Orbit:</strong> ${body.orbit}</p>
    <p><strong>Fact:</strong> ${body.fact}</p>
  `;
  card.addEventListener('click', () => {
    showCelestialInfo(body);
  });

  return card;
}

// Compare celestial bodies
function compareCelestialBodies() {
  const body1Id = document.getElementById('compareBody1')?.value;
  const body2Id = document.getElementById('compareBody2')?.value;
  
  if (!body1Id || !body2Id) {
    alert('Please select two celestial bodies to compare');
    return;
  }

  // Find both bodies
  const allBodies = [...celestialBodies, ...moons, ...comets, ...exoplanets];
  const body1 = allBodies.find(body => body.id === body1Id);
  const body2 = allBodies.find(body => body.id === body2Id);

  if (!body1 || !body2) {
    alert('Error: One or both celestial bodies not found');
    return;
  }

  // Create comparison results
  const comparisonResults = document.getElementById('comparisonResults');
  if (comparisonResults) {
    comparisonResults.innerHTML = `
      <div class="comparison-card">
        <h3>${body1.name}</h3>
        <div class="comparison-property"><strong>Type:</strong> ${body1.type}</div>
        <div class="comparison-property"><strong>Diameter:</strong> ${body1.diameter}</div>
        <div class="comparison-property"><strong>Distance:</strong> ${body1.distance}</div>
        <div class="comparison-property"><strong>Orbital Period:</strong> ${body1.orbit}</div>
        <div class="comparison-property"><strong>Fun Fact:</strong> ${body1.fact}</div>
      </div>
      <div class="comparison-card">
        <h3>${body2.name}</h3>
        <div class="comparison-property"><strong>Type:</strong> ${body2.type}</div>
        <div class="comparison-property"><strong>Diameter:</strong> ${body2.diameter}</div>
        <div class="comparison-property"><strong>Distance:</strong> ${body2.distance}</div>
        <div class="comparison-property"><strong>Orbital Period:</strong> ${body2.orbit}</div>
        <div class="comparison-property"><strong>Fun Fact:</strong> ${body2.fact}</div>
      </div>
    `;
  }
}

// Quiz functionality
function nextQuizQuestion() {
  const nextButton = document.getElementById('nextQuestion');
  const quizResult = document.getElementById('quizResult');
  
  if (currentQuizQuestion === 0) {
    // Start quiz
    quizScore = 0;
    if (nextButton) nextButton.textContent = 'Next Question';
  }

  if (currentQuizQuestion < quizQuestions.length) {
    displayQuizQuestion(currentQuizQuestion);
    currentQuizQuestion++;
  } else {
    // End quiz
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    
    if (quizQuestion) quizQuestion.textContent = 'Quiz Complete!';
    if (quizOptions) quizOptions.innerHTML = '';
    if (quizResult) {
      quizResult.textContent = `Your score: ${quizScore}/${quizQuestions.length} (${percentage}%)`;
    }
    if (nextButton) nextButton.textContent = 'Restart Quiz';
    currentQuizQuestion = 0;
  }
}

function displayQuizQuestion(index) {
  const question = quizQuestions[index];
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizResult = document.getElementById('quizResult');
  
  if (quizQuestion) quizQuestion.textContent = question.question;
  if (quizResult) {
    quizResult.textContent = '';
    quizResult.style.color = '';
  }

  // Clear previous options
  if (quizOptions) quizOptions.innerHTML = '';

  // Create new options
  question.options.forEach((option, i) => {
    const optionElement = document.createElement('div');
    optionElement.className = 'quiz-option';
    optionElement.textContent = option;
    optionElement.addEventListener('click', () => checkAnswer(i, question.answer));
    if (quizOptions) quizOptions.appendChild(optionElement);
  });
}

function checkAnswer(selectedIndex, correctIndex) {
  const options = document.querySelectorAll('.quiz-option');
  const quizResult = document.getElementById('quizResult');
  
  // Disable all options
  options.forEach(option => {
    option.style.pointerEvents = 'none';
  });

  // Mark correct and incorrect answers
  options.forEach((option, index) => {
    if (index === correctIndex) {
      option.classList.add('correct');
    } else if (index === selectedIndex && index !== correctIndex) {
      option.classList.add('incorrect');
    }
  });

  // Update score
  if (selectedIndex === correctIndex) {
    quizScore++;
    if (quizResult) {
      quizResult.textContent = 'Correct! 🎉';
      quizResult.style.color = '#00ff00';
    }
  } else {
    if (quizResult) {
      quizResult.textContent = 'Incorrect! The correct answer is highlighted.';
      quizResult.style.color = '#ff0000';
    }
  }
}

// Set animation speed for all planets
function setAnimationSpeed(speed) {
  currentSpeed = speed;
  const containers = document.querySelectorAll('.planet-container');
  containers.forEach(container => {
    const originalDuration = parseFloat(container.style.animationDuration);
    container.style.animationDuration = `${originalDuration / speed}s`;
  });
}

// Zoom functions
function zoomIn() {
  if (currentZoom < 2) {
    currentZoom += 0.1;
    updateZoom();
  }
}

function zoomOut() {
  if (currentZoom > 0.5) {
    currentZoom -= 0.1;
    updateZoom();
  }
}

function resetZoom() {
  currentZoom = 1;
  updateZoom();
}

function updateZoom() {
  const solarSystem = document.getElementById('solarSystem');
  if (solarSystem) {
    solarSystem.style.transform = `scale(${currentZoom})`;
  }
}

// Auto rotate function
function toggleAutoRotate(enable) {
  isAutoRotating = enable;
  const solarSystemContainer = document.querySelector('.solar-system-container');
  if (solarSystemContainer) {
    if (enable) {
      solarSystemContainer.classList.add('auto-rotate');
    } else {
      solarSystemContainer.classList.remove('auto-rotate');
    }
  }
}

// Show celestial body information
function showCelestialInfo(body) {
  const celestialName = document.getElementById('celestialName');
  const celestialType = document.getElementById('celestialType');
  const celestialDiameter = document.getElementById('celestialDiameter');
  const celestialDistance = document.getElementById('celestialDistance');
  const celestialOrbit = document.getElementById('celestialOrbit');
  const celestialFact = document.getElementById('celestialFact');
  const infoPanel = document.getElementById('infoPanel');
  
  if (celestialName) celestialName.textContent = body.name;
  if (celestialType) celestialType.textContent = body.type;
  if (celestialDiameter) celestialDiameter.textContent = body.diameter;
  if (celestialDistance) celestialDistance.textContent = body.distance;
  if (celestialOrbit) celestialOrbit.textContent = body.orbit;
  if (celestialFact) celestialFact.textContent = body.fact;
  if (infoPanel) infoPanel.classList.add('active');
}

// Close info panel
function closeInfoPanel() {
  const infoPanel = document.getElementById('infoPanel');
  if (infoPanel) {
    infoPanel.classList.remove('active');
  }
}

// Add CSS keyframes for animations
function addCSSAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes orbit {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    
    @keyframes twinkle {
      from { opacity: 0.2; }
      to { opacity: 1; }
    }
    
    .auto-rotate {
      animation: rotate-slow 60s infinite linear;
    }
    
    @keyframes rotate-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

// Initialize CSS animations
addCSSAnimations();