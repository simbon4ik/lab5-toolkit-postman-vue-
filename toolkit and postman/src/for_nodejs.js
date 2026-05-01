import axios from 'axios';

// second  tasks with Axios in nodejs
axios.get('https://vk.com')
    .then(response => console.log('VK response:', response.data))
    .catch(error => console.log('VK error:', error.message));

// third with Axios in nodejs
axios.get('https://json.geoiplookup.io/')
    .then(response => console.log('GeoIP response:', response.data))
    .catch(error => console.log('GeoIP error:', error.message));

//В данном случае оба запроса успешно пройдут, вернется html страница vk, определится ip в json формате. Результат в файле log23.txt