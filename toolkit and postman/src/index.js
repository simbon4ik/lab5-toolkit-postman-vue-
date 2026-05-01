import * as Pixi from 'pixi.js';
import axios from 'axios';

// first task with Pixi
async function initApp() {
    const app = new Pixi.Application();
    
    await app.init({ width: 400, height: 400, backgroundColor: 0x111111 });
    
    document.body.appendChild(app.canvas);

    const rect = new Pixi.Graphics();
    rect.rect(-50, -50, 200, 100); 
    rect.fill(0xA8F212); 
    
    rect.x = 200;
    rect.y = 200;
    app.stage.addChild(rect);

    app.ticker.add((ticker) => {
        rect.rotation += 0.05 * ticker.deltaTime;
    });
}

initApp();

// second  tasks with Axios
axios.get('https://vk.com')
    .then(response => console.log('VK response:', response.data))
    .catch(error => console.log('VK error:', error.message));

// third with Axios
axios.get('https://json.geoiplookup.io/')
    .then(response => console.log('GeoIP response:', response.data))
    .catch(error => console.log('GeoIP error:', error.message));


// Во втором задании в браузере запрос vk.com был отклонен по политике CORS, в третьем задании запрос заблокировал встроенный механизм защиты от рекламы в браузере (Opera GX)