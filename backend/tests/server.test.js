
/*const path = require('path');
process.env.NODE_ENV = 'test';
//require('dotenv').config({ path: '.env.test' });
require('dotenv').config({
  path: path.resolve(__dirname, '../.env.test'),
});*/

const request = require('supertest');
const User = require("../models/User");
const app = require('../app.js');

jest.mock('../models/User');

console.log( "JWT_SECRET: ", process.env.JWT_SECRET)

process.env.JWT_SECRET = 'orang35auc3*';
process.env.JWT_EXPIRES_IN = '24h';

console.log("WWWWWWWWWWW JWT_SECRET: ",process.env.JWT_SECRET )

describe('Server Endpoints', () => {
  /*
  afterEach(() => {
    jest.clearAllMocks();
  });*/

    describe('POST /api/auth/login', () => {
    it('should LOGIN', async () => {

    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: "123",
        email: "test@example.com",
        password: "hashedpassword",
        isActive: true,
        comparePassword: jest.fn().mockResolvedValue(true)
      })
    });

    /*
     const response = await request(app)
      .post("/register")
      .send({ email: "test@example.com", password: "mypassword" });
*/
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123',
      });


       /*
      const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });*/

      //const data = await response.json();
      //authToken = data.token;
      //currentUser = data.user;
      expect(response.statusCode).toBe(200);
      console.log("RESPONSE  BODY: ", response.body)
      expect(response.body.user.email).toBe("test@example.com");

    });
  });
});