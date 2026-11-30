const env = require('../config.env');

const appConfig = {
    development: {
        companyName: 'Hannah Food Service',
        logo: 'public/testserver_logo.jpg',
        email:'G.Hannah@hannahfoods.co.uk',
        phone: '01695 51400',
        address: 'Raymond House, 4 Garnett Place, Skelmersdale, WN8 9UB, UK',
    },
    production: {
        companyName: 'Hannah Food Service',
        logo: 'public/testserver_logo.jpg',
        email:'G.Hannah@hannahfoods.co.uk',
        phone: '01695 51400',
        address: 'Raymond House, 4 Garnett Place, Skelmersdale, WN8 9UB, UK',
    }
}
const currentConfig = appConfig[env.APP_ENV]
module.exports = currentConfig;