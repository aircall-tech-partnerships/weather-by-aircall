const GenericCountry = require('./generic.js');
 
class AustraliaCountry extends GenericCountry {
  name = 'Australia';
  type = 'city';
  codes = {
    '+61233': 'Gosford',
    '+61243': 'Newcastle',
    '+61249': 'Wollongong',
    '+61289': 'Sydney',
    '+61299': 'Canberra',
    '+61333': 'Geelong',
    '+61343': 'Ballarat',
    '+61353': 'Bendigo',
    '+61363': 'Melbourne',
    '+61373': 'Launceston',
    '+61383': 'Hobart',
    '+61393': 'Adelaide',
    '+61413': 'Brisbane',
    '+61423': 'Gold Coast',
    '+61433': 'Sunshine Coast',
    '+61443': 'Townsville',
    '+61453': 'Cairns',
    '+61463': 'Darwin',
    '+61899': 'Geraldton',
  };
}
 
module.exports = AustraliaCountry;