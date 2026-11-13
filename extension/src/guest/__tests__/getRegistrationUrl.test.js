'use strict'

beforeEach(() => {
  jest.resetModules()
  jest.useFakeTimers({ now: new Date('2026-11-12T10:00:00.000Z') })
})

afterEach(() => {
  jest.useRealTimers()
})

const dataProvider = [
  {
    endpoint: 'http://test',
    registrationPath: '/sgwebcheckout/register',
    url: 'http://test/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsgwebcheckout%2Fregister'
  },
  {
    endpoint: 'http://test',
    registrationPath: 'sgwebcheckout/register',
    url: 'http://test/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsgwebcheckout%2Fregister'
  },
  {
    endpoint: 'http://test/sub',
    registrationPath: '/sgwebcheckout/register',
    url: 'http://test/sub/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsub%2Fsgwebcheckout%2Fregister'
  },
  {
    endpoint: 'http://test/sub',
    registrationPath: 'sgwebcheckout/register',
    url: 'http://test/sub/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsub%2Fsgwebcheckout%2Fregister'
  },
  {
    endpoint: 'http://test/sub/',
    registrationPath: 'sgwebcheckout/register',
    url: 'http://test/sub/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsub%2Fsgwebcheckout%2Fregister'
  },
  {
    endpoint: 'http://test/sub/',
    registrationPath: '/sgwebcheckout/register',
    url: 'http://test/sub/sgwebcheckout/login?token=someToken&redirectTo=http%3A%2F%2Ftest%2Fsub%2Fsgwebcheckout%2Fregister'
  }
]

describe.each(dataProvider)('Register URL Check', ({ endpoint, registrationPath, url }) => {
  it(`should pass based on endpoint: ${endpoint} & registration: ${registrationPath}`, async () => {
    const context = {
      config: {
        endpoint,
        accessToken: 'TOKEN',
        languageId: null,
        registrationPath
      },
      log: { debug: () => {} },
      meta: () => {},
      storage: { device: { get: async () => 'token' } }
    }
    const getRegistrationUrl = require('../getRegistrationUrl')

    // the URL must not be reused, its login token works only once
    const result = await getRegistrationUrl(context, { token: 'someToken', expiration: 1794477660 })
    expect(result).toEqual({ expires: '2026-11-12T10:00:00.000Z', url })
  })
})
