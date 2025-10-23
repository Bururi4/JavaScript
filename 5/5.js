import axios from './node_modules/axios/lib/axios.js';

const url = 'https://icherniakov.ru/yt-course/account/test-accounts';

// axios.get(url)
//     .then(response => {
//         console.log(response.data);
//     })
//     .catch(error => {
//         console.error(error);
//     });

async function getUserData() {
    let response = await axios.get('https://icherniakov.ru/yt-course/auth/token');

    response.then(res => {
        console.log(res.data);
    })
}

getUserData();