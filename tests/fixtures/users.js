/**
 * SauceDemo test users.
 * All users share the same password: 'secret_sauce'.
 * Each user exhibits distinct behavior for QA coverage.
 */

const PASSWORD = 'secret_sauce';

const USERS = {
  standard: {
    username: 'standard_user',
    password: PASSWORD,
    description: 'Normal user, baseline happy-path behavior',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: PASSWORD,
    description: 'Blocked user, login must fail',
  },
  problem: {
    username: 'problem_user',
    password: PASSWORD,
    description: 'Known UI bugs — broken images, wrong last names',
  },
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: PASSWORD,
    description: 'Intentional delays on page transitions',
  },
};

/**
 * Data set for negative login tests.
 * Each entry produces a specific error message in the UI.
 */
const INVALID_LOGIN_SCENARIOS = [
  {
    case: 'empty username and password',
    username: '',
    password: '',
    expectedError: 'Epic sadface: Username is required',
  },
  {
    case: 'empty password',
    username: 'standard_user',
    password: '',
    expectedError: 'Epic sadface: Password is required',
  },
  {
    case: 'locked out user',
    username: 'locked_out_user',
    password: PASSWORD,
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    case: 'invalid credentials',
    username: 'nonexistent_user',
    password: 'wrong_password',
    expectedError: 'Epic sadface: Username and password do not match any user in this service',
  },
];

module.exports = {
  USERS,
  INVALID_LOGIN_SCENARIOS,
};