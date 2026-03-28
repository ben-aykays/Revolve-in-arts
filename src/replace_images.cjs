const fs = require('fs');
const path = require('path');

const tsxPath = path.join('d:/projects/revolve-in-arts/src/App.tsx');
let dt = fs.readFileSync(tsxPath, 'utf8');

const imageArrayCode = `
import img1 from '../assets/images/Screenshot 2026-03-28 133942.png';
import img2 from '../assets/images/Screenshot 2026-03-28 134103.png';
import img3 from '../assets/images/Screenshot 2026-03-28 134527.png';
import img4 from '../assets/images/Screenshot 2026-03-28 134547.png';
import img5 from '../assets/images/Screenshot 2026-03-28 134613.png';
import img6 from '../assets/images/Screenshot 2026-03-28 134629.png';
import img7 from '../assets/images/Screenshot 2026-03-28 134647.png';
import img8 from '../assets/images/Screenshot 2026-03-28 134711.png';
import img9 from '../assets/images/Screenshot 2026-03-28 134737.png';
import img10 from '../assets/images/Screenshot 2026-03-28 134754.png';
import img11 from '../assets/images/Screenshot 2026-03-28 134811.png';
import img12 from '../assets/images/Screenshot 2026-03-28 134827.png';
import img13 from '../assets/images/Screenshot 2026-03-28 135812.png';
import img14 from '../assets/images/Screenshot 2026-03-28 135828.png';
import img15 from '../assets/images/Screenshot 2026-03-28 135843.png';
import img16 from '../assets/images/Screenshot 2026-03-28 135902.png';
import img17 from '../assets/images/Screenshot 2026-03-28 135915.png';
import img18 from '../assets/images/Screenshot 2026-03-28 135932.png';
import img19 from '../assets/images/Screenshot 2026-03-28 135946.png';
import img20 from '../assets/images/Screenshot 2026-03-28 140044.png';
import img21 from '../assets/images/Screenshot 2026-03-28 140058.png';

const IMAGES = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
  img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21
];

export const getSiteImage = (index) => IMAGES[index % IMAGES.length];
`;

if (!dt.includes('getSiteImage(')) {
    dt = dt.replace("import logoImg from '../assets/images/logo.jpg';", "import logoImg from '../assets/images/logo.jpg';" + imageArrayCode);
}

let imageIndex = 0;

// Replace src="..." strings
dt = dt.replace(/src="https:\/\/picsum\.photos[^"]+"/g, (match) => {
    return 'src={getSiteImage(' + (imageIndex++) + ')}';
});

// Replace img: "https://picsum.photos..." fields inside objects
dt = dt.replace(/img:\s*"https:\/\/picsum\.photos[^"]+"/g, (match) => {
    return 'img: getSiteImage(' + (imageIndex++) + ')';
});

// Replace src={\`https://picsum.photos...\`} strings 
// that might look like src={\`https://picsum.photos/seed/content-\${i}/600/600?grayscale\`}
dt = dt.replace(/src=\{\`https:\/\/picsum\.photos[^\`]+\`\}/g, (match) => {
    // we extract the variables inside like \${i} to seed the index offset if we want
    if (match.includes('${i}')) {
        return 'src={getSiteImage(' + (imageIndex++) + ' + i)}';
    }
    return 'src={getSiteImage(' + (imageIndex++) + ')}';
});

// Replace object img with \`...\`
dt = dt.replace(/img:\s*\`https:\/\/picsum\.photos[^\`]+\`/g, (match) => {
    if (match.includes('${i}')) {
        return 'img: getSiteImage(' + (imageIndex++) + ' + i)';
    }
    return 'img: getSiteImage(' + (imageIndex++) + ')';
});

fs.writeFileSync(tsxPath, dt, 'utf8');
console.log('Replaced ' + imageIndex + ' images');
