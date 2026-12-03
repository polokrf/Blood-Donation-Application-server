const dns = require('node:dns');

// Google DNS explicitly configure
dns.setServers(['8.8.8.8', '8.8.4.4']);
const testDNS = async () => {
  try {
    console.log('Testing SRV DNS...');

    const records = await dns.promises.resolveSrv(
      '_mongodb._tcp.cluster0.jkj46mi.mongodb.net',
    );

    console.log('SRV Records:', records);
    console.log('DNS Test Successful!');
  } catch (error) {
    console.error('DNS Test Failed:', error);
  }
};

testDNS();
