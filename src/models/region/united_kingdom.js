const GenericCountry = require('./generic.js');
 
class UKCountry extends GenericCountry {
  name = 'United Kingdom';
  type = 'city';
  codes = {
    '+44113': 'Leeds',
    '+44114': 'Sheffield',
    '+44115': 'Bradford',
    '+44116': 'Liverpool',
    '+44117': 'Manchester',
    '+44118': 'Birmingham',
    '+44119': 'Nottingham',
    '+44120': 'Leicester',
    '+44121': 'Coventry',
    '+44122': 'Kingston upon Hull',
    '+44123': 'Bradford',
    '+44124': 'Stoke-on-Trent',
    '+44125': 'Wolverhampton',
    '+44126': 'Derby',
    '+44127': 'Swansea',
    '+44128': 'Southampton',
    '+44129': 'Portsmouth',
    '+44130': 'Newcastle upon Tyne',
    '+44131': 'Brighton',
    '+44132': 'Plymouth',
    '+44133': 'Northampton',
    '+44134': 'Norwich',
    '+44135': 'York',
    '+44136': 'Luton',
    '+44137': 'Swindon',
    '+44138': 'Reading',
    '+44139': 'Middlesbrough',
    '+44140': 'Milton Keynes',
    '+44141': 'Aberdeen',
    '+44142': 'Southend-on-Sea',
    '+4499': 'Southend-on-Sea',
  };
}
 
module.exports = UKCountry;