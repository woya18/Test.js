import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  const loginBody = JSON.stringify({
    username: 'ariel',
    password: '123123'
  });

  const loginResponse = http.post(
    `http://someapi/login`,
    loginBody,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  check(loginResponse, {
    "登入: is status 200": (r) => r.status === 200,
    "登入: has access token": (r) => !!r.json().accessToken,
  });
}