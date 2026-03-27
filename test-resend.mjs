import fetch from 'node-fetch';
fetch('https://api.resend.com/domains', { headers: { Authorization: 'Bearer re_9w2R2nmE_FB6RWY1cmV4Ck9AEVQwC1V7d' } })
  .then(r => r.json().then(data => console.log(r.status, data)))
  .catch(console.error);
