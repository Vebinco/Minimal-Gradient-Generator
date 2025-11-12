const color1 = document.getElementById('color1');
const color2 = document.getElementById('color2');
const color3 = document.getElementById('color3');
const color1Hex = document.getElementById('color1-hex');
const color2Hex = document.getElementById('color2-hex');
const color3Hex = document.getElementById('color3-hex');
const angle = document.getElementById('angle');
const angleValue = document.getElementById('angle-value');
const preview = document.querySelector('.preview');
const copyButton = document.getElementById('copy');
const randomButton = document.getElementById('random');
const saveButton = document.getElementById('save');
const presetsContainer = document.querySelector('.presets');
const savedContainer = document.querySelector('.saved');
const linearButton = document.getElementById('linear');
const radialButton = document.getElementById('radial');

let gradientType = 'linear';
let savedPalettes = JSON.parse(localStorage.getItem('savedPalettes')) || [];

const presets = [
    { colors: ['#8EC5FC', '#E0C3FC', '#80D0C7'], angle: 62 },
    { colors: ['#D9AFD9', '#97D9E1', '#FBAB7E'], angle: 180 },
    { colors: ['#4158D0', '#C850C0', '#FFCC70'], angle: 43 },
    { colors: ['#00DBDE', '#FC00FF', '#00DBDE'], angle: 90 },
    { colors: ['#FA8BFF', '#2BD2FF', '#2BFF88'], angle: 45 },
    { colors: ['#FFDEE9', '#B5FFFC', '#FFDEE9'], angle: 0 },
    { colors: ['#21D4FD', '#B721FF', '#21D4FD'], angle: 19 },
    { colors: ['#3EECAC', '#EE74E1', '#3EECAC'], angle: 19 },
    { colors: ['#FEE140', '#FA709A', '#FEE140'], angle: 0 },
    { colors: ['#622774', '#C53364', '#FCB045'], angle: 160 },
    { colors: ['#485461', '#28313B', '#485461'], angle: 45 },
    { colors: ['#9890e3', '#b1f4cf', '#f9f9f9'], angle: 225 },
];

function generateGradient() {
    const color1Value = color1.value;
    const color2Value = color2.value;
    const color3Value = color3.value;
    const angleValue = angle.value;
    let gradient;

    if (gradientType === 'linear') {
        gradient = `linear-gradient(${angleValue}deg, ${color1Value}, ${color2Value}, ${color3Value})`;
    } else {
        gradient = `radial-gradient(circle, ${color1Value}, ${color2Value}, ${color3Value})`;
    }

    preview.style.backgroundImage = gradient;
    angleValue.value = angle.value;
    color1Hex.textContent = color1Value;
    color2Hex.textContent = color2Value;
    color3Hex.textContent = color3Value;
}

function updateAngleValue() {
    angle.value = angleValue.value;
    generateGradient();
}

function copyCss() {
    const gradientCss = gradientType === 'linear'
        ? `linear-gradient(var(--grad-angle), var(--grad-color-1), var(--grad-color-2), var(--grad-color-3))`
        : `radial-gradient(circle, var(--grad-color-1), var(--grad-color-2), var(--grad-color-3))`;

    const css = `
:root {
    --grad-color-1: ${color1.value};
    --grad-color-2: ${color2.value};
    --grad-color-3: ${color3.value};
    --grad-angle: ${angle.value}deg;
}

.gradient {
    background: ${gradientCss};
}`;
    navigator.clipboard.writeText(css).then(() => {
        const tooltip = document.createElement('div');
        tooltip.textContent = 'Copied!';
        tooltip.classList.add('tooltip');
        document.body.appendChild(tooltip);
        setTimeout(() => {
            tooltip.remove();
        }, 1500);
    });
}

function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

function randomizeGradient() {
    const h = Math.floor(Math.random() * 361);
    const s1 = Math.floor(Math.random() * 21) + 80;
    const l1 = Math.floor(Math.random() * 21) + 70;
    const s2 = Math.floor(Math.random() * 21) + 80;
    const l2 = Math.floor(Math.random() * 21) + 60;
    const s3 = Math.floor(Math.random() * 21) + 80;
    const l3 = Math.floor(Math.random() * 21) + 50;

    color1.value = hslToHex(h, s1, l1);
    color2.value = hslToHex(h + 20, s2, l2);
    color3.value = hslToHex(h + 40, s3, l3);
    angle.value = Math.floor(Math.random() * 361);
    generateGradient();
}

function createPreset(preset) {
    const presetEl = document.createElement('div');
    presetEl.classList.add('preset');
    presetEl.style.backgroundImage = `linear-gradient(${preset.angle}deg, ${preset.colors[0]}, ${preset.colors[1]}, ${preset.colors[2]})`;
    presetEl.addEventListener('click', () => {
        color1.value = preset.colors[0];
        color2.value = preset.colors[1];
        color3.value = preset.colors[2];
        angle.value = preset.angle;
        generateGradient();
    });
    presetsContainer.appendChild(presetEl);
}

function savePalette() {
    const newPalette = {
        colors: [color1.value, color2.value, color3.value],
        angle: angle.value
    };
    savedPalettes.push(newPalette);
    localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
    displaySavedPalettes();
}

function displaySavedPalettes() {
    savedContainer.innerHTML = '';
    savedPalettes.forEach(palette => {
        const savedPalette = document.createElement('div');
        savedPalette.classList.add('saved-palette');
        savedPalette.style.backgroundImage = `linear-gradient(${palette.angle}deg, ${palette.colors[0]}, ${palette.colors[1]}, ${palette.colors[2]})`;
        savedPalette.addEventListener('click', () => {
            color1.value = palette.colors[0];
            color2.value = palette.colors[1];
            color3.value = palette.colors[2];
            angle.value = palette.angle;
            generateGradient();
        });
        savedContainer.appendChild(savedPalette);
    });
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        randomizeGradient();
    } else if (e.code === 'KeyC') {
        copyCss();
    } else if (e.code === 'KeyS') {
        e.preventDefault();
        savePalette();
    }
});

presets.forEach(createPreset);
displaySavedPalettes();

color1.addEventListener('input', generateGradient);
color2.addEventListener('input', generateGradient);
color3.addEventListener('input', generateGradient);
angle.addEventListener('input', generateGradient);
angleValue.addEventListener('input', updateAngleValue);
copyButton.addEventListener('click', copyCss);
randomButton.addEventListener('click', randomizeGradient);
saveButton.addEventListener('click', savePalette);

linearButton.addEventListener('click', () => {
    gradientType = 'linear';
    generateGradient();
});
radialButton.addEventListener('click', () => {
    gradientType = 'radial';
    generateGradient();
});

generateGradient();
