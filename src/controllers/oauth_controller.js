/**
 *  OAuth Controller
 *
 *  Read this tutorial for more information:
 *  https://developer.aircall.io/tutorials/how-aircall-oauth-flow-works/
 */
const path = require('path'),
  Logger = require('./../modules/logger'),
  Env = require('./../modules/env'),
  Requester = require('./../modules/api_requester'),
  Company = require('./../models/company');
 
/**
 *  [GET] /oauth/install
 *  Redirect request to Aircall's consent page
 *  Second step of Aircall OAuth flow: https://developer.aircall.io/api-references/#oauth-flow
 */
const _install = (req, res) => {
  const weatherRedirectUri = `${Env.fetch('WEATHER_URL')}/oauth/callback`;
  const oauthUrl = Env.fetch('AIRCALL_OAUTH_AUTHORIZE_URL');
  const oauthId = Env.fetch('AIRCALL_OAUTH_ID');
 
  // Define Aircall's consent page url
  const url = `${oauthUrl}?client_id=${oauthId}&redirect_uri=${weatherRedirectUri}&response_type=code&scope=public_api`;
 
  res.redirect(url);
};
 
/**
 *  [GET] /oauth/callback
 *  Requested by Aircall once the user has authorized the application
 *  Aircall must send a `code` query params
 *  Fifth step of Aircall OAuth flow: https://developer.aircall.io/api-references/#oauth-flow
 */
const _callback = async (req, res) => {
  const errorPath = path.join(__dirname, '..', 'public', 'error.html');
  if (!req.query) {
    Logger.error('[OauthCtrl][_callback] No query params provided');
    res.sendFile(errorPath);
    return;
  }
  if (!!req.query.error) {
    Logger.error(
      '[OauthCtrl][_callback] Error:' + JSON.stringify(req.query.error)
    );
    res.sendFile(errorPath);
    return;
  }
  if (!req.query.code) {
    Logger.error('[OauthCtrl][_callback] No authorization code provided.');
    res.sendFile(errorPath);
    return;
  }
 
  try {
    // Create and save a Company from `code` sent by Aircall
    await Company.createFromOauth(req.query.code);
    const filePath = path.join(__dirname, '..', 'public', 'install.html');
    res.sendFile(filePath);
  } catch (e) {
    Logger.error(e.message);
    res.sendFile(errorPath);
  }
};
 
/**
 *  [GET] /oauth/success
 */
const _success = (req, res) => {
  const oauthSuccessUrl = Env.fetch('AIRCALL_OAUTH_SUCCESS_URL');
  res.redirect(oauthSuccessUrl);
};
 
module.exports = {
  install: _install,
  callback: _callback,
  success: _success,
};