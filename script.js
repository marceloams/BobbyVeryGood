const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let currentColor = '#8B4513';

const colors = ['#8B4513', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe', '#fd79a8'];

// Store colored areas
let coloredAreas = {
    body: '#fff',
    head: '#fff',
    leftEar: '#fff',
    rightEar: '#fff',
    leg1: '#fff',
    leg2: '#fff',
    leg3: '#fff',
    leg4: '#fff',
    sky: '#87CEEB',
    ground: '#90EE90',
    clouds: '#FFFFFF'
};

// Create color palette
colors.forEach((color, index) => {
    const div = document.createElement('div');
    div.className = 'color';
    div.style.backgroundColor = color;
    if (index === 0) div.classList.add('active');
    div.addEventListener('click', function() {
        document.querySelectorAll('.color').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        currentColor = color;
        console.log('Selected color:', color);
    });
    document.getElementById('colors').appendChild(div);
});

// Simple area filling with color storage
function fillArea(x, y) {
    // Body circle
    if (x > 442 && x < 458 && y > 242 && y < 258) {
        coloredAreas.body = currentColor;
    }
    // Head circle
    else if (x > 112 && x < 128 && y > 172 && y < 188) {
        coloredAreas.head = currentColor;
    }
    // Left ear circle
    else if (x > 162 && x < 178 && y > 132 && y < 148) {
        coloredAreas.leftEar = currentColor;
    }
    // Right ear circle
    else if (x > 222 && x < 238 && y > 132 && y < 148) {
        coloredAreas.rightEar = currentColor;
    }
    // Leg circles
    else if (x > 202 && x < 218 && y > 342 && y < 358) {
        coloredAreas.leg1 = currentColor;
    }
    else if (x > 252 && x < 268 && y > 342 && y < 358) {
        coloredAreas.leg2 = currentColor;
    }
    else if (x > 312 && x < 328 && y > 342 && y < 358) {
        coloredAreas.leg3 = currentColor;
    }
    else if (x > 362 && x < 378 && y > 342 && y < 358) {
        coloredAreas.leg4 = currentColor;
    }
    // Sky circle
    else if (x > 42 && x < 58 && y > 42 && y < 58) {
        coloredAreas.sky = currentColor;
    }
    // Ground circle
    else if (x > 542 && x < 558 && y > 342 && y < 358) {
        coloredAreas.ground = currentColor;
    }
    // Clouds circle
    else if (x > 122 && x < 138 && y > 42 && y < 58) {
        coloredAreas.clouds = currentColor;
    }
    
    drawScene();
}

// Click to fill areas
canvas.onclick = (e) => {
    fillArea(e.offsetX, e.offsetY);
};



// Draw scene with preserved colors
function drawScene() {
    // Sky
    ctx.fillStyle = coloredAreas.sky;
    ctx.fillRect(0, 0, 600, 300);
    
    // Ground
    ctx.fillStyle = coloredAreas.ground;
    ctx.fillRect(0, 300, 600, 100);
    
    // Clouds
    ctx.fillStyle = coloredAreas.clouds;
    ctx.globalAlpha = 0.8;
    
    // Cloud 1
    ctx.beginPath();
    ctx.arc(100, 80, 25, 0, 2 * Math.PI);
    ctx.arc(130, 80, 35, 0, 2 * Math.PI);
    ctx.arc(160, 80, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    // Cloud 2
    ctx.beginPath();
    ctx.arc(450, 60, 20, 0, 2 * Math.PI);
    ctx.arc(470, 60, 30, 0, 2 * Math.PI);
    ctx.arc(490, 60, 20, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.globalAlpha = 1;
    
    // Capybara with preserved colors
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    
    // Body
    ctx.fillStyle = coloredAreas.body;
    ctx.beginPath();
    ctx.ellipse(300, 250, 120, 80, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Head
    ctx.fillStyle = coloredAreas.head;
    ctx.beginPath();
    ctx.ellipse(200, 180, 60, 50, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Ears
    ctx.fillStyle = coloredAreas.leftEar;
    ctx.beginPath();
    ctx.ellipse(170, 150, 15, 20, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.fillStyle = coloredAreas.rightEar;
    ctx.beginPath();
    ctx.ellipse(230, 150, 15, 20, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(185, 170, 4, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(215, 170, 4, 0, 2 * Math.PI);
    ctx.fill();
    
    // Nose
    ctx.beginPath();
    ctx.arc(200, 185, 3, 0, 2 * Math.PI);
    ctx.fill();
    
    // Legs
    ctx.strokeStyle = '#000';
    
    ctx.fillStyle = coloredAreas.leg1;
    ctx.beginPath();
    ctx.ellipse(230, 310, 20, 30, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.fillStyle = coloredAreas.leg2;
    ctx.beginPath();
    ctx.ellipse(280, 310, 20, 30, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.fillStyle = coloredAreas.leg3;
    ctx.beginPath();
    ctx.ellipse(320, 310, 20, 30, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.fillStyle = coloredAreas.leg4;
    ctx.beginPath();
    ctx.ellipse(370, 310, 20, 30, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Clickable circles for ears and legs
    ctx.fillStyle = '#ddd';
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    
    // Ear circles
    ctx.beginPath();
    ctx.arc(170, 140, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(230, 140, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Leg circles
    ctx.beginPath();
    ctx.arc(210, 350, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(260, 350, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(320, 350, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(370, 350, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // All control circles
    ctx.beginPath();
    ctx.arc(50, 50, 8, 0, 2 * Math.PI); // Sky
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(550, 350, 8, 0, 2 * Math.PI); // Ground
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(130, 50, 8, 0, 2 * Math.PI); // Clouds
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(450, 250, 8, 0, 2 * Math.PI); // Body
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(120, 180, 8, 0, 2 * Math.PI); // Head
    ctx.fill();
    ctx.stroke();
}

drawScene();