const url = require('url');

const myURL = new URL('https://www.flipkart.com/aw-base-new-inline-2025-at-store?pageUID=1782478308884&affid=salescueli&affExtParam2=20260709clz2ntp4lfjq&affExtParam1=249009');
  
console.log(`host:`+ myURL.host);
console.log(`full url:`+ myURL.href);
console.log('hostname:'+myURL.hostname);
console.log('hash:'+myURL.hash);
console.log('search:'+myURL.search);
console.log('origin:'+myURL.origin);
console.log('pasword:'+myURL.password);
console.log('protocol:'+myURL.protocol);
console.log('pathname:'+myURL.pathname);
console.log('port:'+myURL.port);
console.log('parameters:'+myURL.searchParams);

