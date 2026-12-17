const spiral = document.getElementById('spiral');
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
const star = document.getElementById('star');
const starLength = star.getTotalLength();
star.style.strokeDasharray = starLength;
const tree = document.querySelector('svg');
let animationId;
// un impulso ogni 100 ms, come le oscillazioni dell'animazione "shake"
const shakeVibration = [40, 60, 40, 60, 30, 70, 30];

function vibrate(pattern) {
    if (!navigator.vibrate) return;
    // Chrome blocca la vibrazione finché l'utente non ha toccato la pagina
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    navigator.vibrate(pattern);
}

function shakeTree() {
    if (reducedMotion.matches) return;
    tree.classList.remove('shake');
    void tree.getBoundingClientRect();
    tree.classList.add('shake');
    star.classList.remove('twinkle');
    void star.getBoundingClientRect();
    star.classList.add('twinkle');
    vibrate(shakeVibration);
}


function drawTree() {
    cancelAnimationFrame(animationId);
    if (reducedMotion.matches) {
        spiral.style.strokeDashoffset = '0';
        star.style.strokeDashoffset = '0';
        star.setAttribute('fill-opacity', '1');
        star.setAttribute('visibility', 'visible');
        return;
    }

    tree.classList.remove('shake');
    star.classList.remove('twinkle');
    spiral.style.strokeDashoffset = length;
    star.setAttribute('visibility', 'hidden');
    star.setAttribute('fill-opacity', '0');
    star.style.strokeDashoffset = starLength;
    const treeTime = 8000;
    const starTime = 1500;
    const fillTime = 800;
    let start;
    function drawFrame(timestamp) {
        if (start === undefined) start = timestamp;
        const progress = Math.min((timestamp - start) / treeTime, 1);
        spiral.style.strokeDashoffset = length * (1 - progress);
        let done = progress === 1;
        if (done) {
            const p = Math.min((timestamp - start - treeTime) / starTime, 1);
            star.setAttribute('visibility', 'visible');
            star.style.strokeDashoffset = starLength * (1 - p);
            let f = 0;
            if (p === 1) f = Math.min((timestamp - start - treeTime - starTime) / fillTime, 1);
            star.setAttribute('fill-opacity', f);
            done = f === 1;
        }
        if (!done) animationId = requestAnimationFrame(drawFrame);
        else shakeTree();
    }
    animationId = requestAnimationFrame(drawFrame);
}

tree.addEventListener('click', shakeTree);
reducedMotion.addEventListener('change', drawTree);
drawTree();
