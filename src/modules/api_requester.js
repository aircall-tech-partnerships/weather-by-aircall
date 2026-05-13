/**
 *  Aircall API requester
 *  Sends HTTPS requests to Aircall's API
 */
 
const axios = require('axios'),
  Logger = require('./logger'),
  Env = require('./env');
 
/**
 *  Sends a POST request to Aircall Public API
 */
const _post = async (path, headers, body) => {
  const apiUrl = Env.fetch('AIRCALL_API_URL');
  if (!path) {
    throw new Error('[ApiRequester][_post] path is not defined.');
  }
 
  headers = headers || {};
  // Aircall's API works better with `application/json` type
  headers['Content-Type'] = 'application/json';
 
  const url = apiUrl + path;
  let httpOptions = { headers };
 
  try {
    let payload = await axios.post(url, body, httpOptions);
    return payload.data;
  } catch (e) {
    throw new Error(`[ApiRequester][_post][${url}] ${e.message}`);
  }
};
 
module.exports = {
  POST: _post,
};