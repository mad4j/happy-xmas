const spiral = document.getElementById('spiral');
const replay = document.getElementById('replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const points = 1400;
const turns = 7;
let path = '';

for (let i = 0; i <= points; i++) {
    const progress = i / points;
    const angle = progress * turns * 2 * Math.PI;
    const radius = 155 * progress;
    const x = 200 + radius * Math.sin(angle);
    const y = 90 + 390 * progress + radius * 0.18 * Math.cos(angle);
    path += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
}

spiral.setAttribute('d', path);
const length = spiral.getTotalLength();
spiral.style.strokeDasharray = length;
let animationId;

function drawTree() {
    cancelAnimationFrame(animationId);
    if (reducedMotion.matches) {
        spiral.style.strokeDashoffset = '0';
        return;
    }

    spiral.style.strokeDashoffset = length;
    let start;
    function drawFrame(timestamp) {
        if (start === undefined) start = timestamp;
        const progress = Math.min((timestamp - start) / 8000, 1);
        spiral.style.strokeDashoffset = length * (1 - progress);
        if (progress < 1) animationId = requestAnimationFrame(drawFrame);
    }
    animationId = requestAnimationFrame(drawFrame);
}

replay.addEventListener('click', drawTree);
reducedMotion.addEventListener('change', drawTree);
drawTree();
