import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    stages: [
        { duration: '30s', target: 20 },//ramp up
        { duration: '1m30s', target: 10 },//stable
        { duration: '20s', target: 0 },//ramp-down to O
    ],
};


const date = new SharedArrayBuffer('date', function() {
    var dates = [];
    var currentDate = new Date();
    var minDate = new Date();
    minDate.setFullYear(currentDate.getFullYear() - 100);
    
    for (var i = 0; i < 1000; i++) {
        var randomTime = Math.random() * (currentDate.getTime() - minDate.getTime());
        var randomDate = new Date(minDate.getTime() + randomTime);
        dates.push(randomDate.toISOString());
    }
    return dates;
});

export default () => {
    const randomDate = dates[Math.floor(Math.random() * dates.length)];
    const res = http.get('https://www.uniqlo.com/tw/zh_TW/ ${randomDate}');//測試目標網址
    check (res, {'200': (r) => r.status === 200});
    sleep(1);
}