// UI Vault demo for NumberFlow: the three cards and the button are site-written; packages/number-flow/src is unchanged upstream.
import './index';
const [price, users, pct] = document.querySelectorAll('number-flow');
price.format = { style: 'currency', currency: 'USD' };
users.format = { notation: 'compact', maximumFractionDigits: 1 };
pct.format = { style: 'percent', maximumFractionDigits: 1 };
let state = [129.99, 48200, 0.734];
const apply = () => { price.update(state[0]); users.update(state[1]); pct.update(state[2]); };
const shuffle = () => { state = [Math.round((20 + Math.random() * 480) * 100) / 100, Math.round(Math.random() * 2400000), Math.random()]; apply(); };
apply();
document.getElementById('shuffle').addEventListener('click', shuffle);
setInterval(shuffle, 2400);

