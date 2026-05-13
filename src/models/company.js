/**
 *  Company model
 *
 *  Stores the following fields in DynamoDB
 *  - createdAt: UTC string of when the object was created
 *  - apiToken: string used to send API requests to Aircall
 *  - webhookToken: token sent in every Webhook payload Aircall sends
 */
const Env = require('./../modules/env'),
  Logger = require('./../modules/logger'),
  Requester = require('./../modules/api_requester'),
  dynamoClient = require('./../modules/db').init();
 
const DB_TABLE_NAME = Env.fetch('DYNAMODB_TABLE') || 'Companies';
 
/**
 *  Company JS class
 */
class CompanyClass {
  createdAt = null;
  apiToken = null;
  webhookToken = null;
 
  constructor(apiToken, webhookToken) {
    this.createdAt = new Date().toUTCString();
    this.apiToken = apiToken;
    this.webhookToken = webhookToken;
  }
 
  /**
   *  Save a company instance in DynamoDB
   */
  async save() {
    let params = {
      TableName: DB_TABLE_NAME,
      Item: {
        CreatedAt: this.createdAt,
        ApiToken: this.apiToken,
        WebhookToken: this.webhookToken,
      },
    };
 
    try {
      await dynamoClient.put(params).promise();
    } catch (e) {
      throw new Error('[Company][save] Error:' + e.message);
    }
  }
 
  /**
   *  Static methods
   */
 
  /**
   *  Retrieve Company in DyanoDB
   */
  static async getFromWebhookToken(webhookToken) {
    const params = {
      TableName: DB_TABLE_NAME,
      KeyConditionExpression: 'WebhookToken = :i',
      ExpressionAttributeValues: {
        ':i': webhookToken,
      },
    };
 
    let company = null;
    try {
      const { Items, Count } = await dynamoClient.query(params).promise();
      if (Count > 1) {
        Logger.warn(
          `[Company][getFromWebhookToken] More than 1 company found with webhookToken ${webhookToken}`
        );
      }
      company = Items[0];
    } catch (e) {
      throw new Error('[Company][getFromWebhookToken] Error:' + e.message);
    }
    return company;
  }
 
  /**
   *  Create a company by:
   *   1. creating an Aircall access token
   *   2. creating an Aircall Webhook
   */
  static async createFromOauth(oauthCode) {
    // 1. Create Aircall accessToken
    let accessToken = await CompanyClass.exchangeOauthCode(oauthCode);
 
    // 2. Create Aircall Webhook
    let webhookToken = await CompanyClass.createAircallWebhook(accessToken);
 
    // 3. Save Company object
    let company = new CompanyClass(accessToken, webhookToken);
    await company.save();
 
    return company;
  }
 
  /**
   *  Create an Access Token to be used with Aircall's API
   */
  static async exchangeOauthCode(oauthCode) {
    if (!oauthCode) {
      throw new Error('[Company][exchangeOauthCode] oauthCode is undefined');
    }
 
    const body = {
      code: oauthCode,
      redirect_uri: `${Env.fetch('WEATHER_URL')}/oauth/callback`,
      client_id: Env.fetch('AIRCALL_OAUTH_ID'),
      client_secret: Env.fetch('AIRCALL_OAUTH_SECRET'),
      grant_type: 'authorization_code',
    };
    try {
      let payload = await Requester.POST(`/v1/oauth/token`, null, body);
      return payload.access_token;
    } catch (e) {
      Logger.error(e.message);
    }
  }
 
  /**
   *  Create an Aircall Webhook
   *  and return the Webhook token
   */
  static async createAircallWebhook(accessToken) {
    if (!accessToken) {
      throw new Error(
        '[Company][createAircallWebhook] accessToken is undefined'
      );
    }
 
    const httpHeaders = { Authorization: `Bearer ${accessToken}` };
 
    const body = {
      custom_name: 'Aircall Weather',
      url: `${Env.fetch('WEATHER_URL')}/webhooks`,
      events: ['call.created'],
    };
 
    try {
      let payload = await Requester.POST(`/v1/webhooks`, httpHeaders, body);
      return payload.webhook.token;
    } catch (e) {
      Logger.error(e.message);
    }
  }
}
 
module.exports = CompanyClass;