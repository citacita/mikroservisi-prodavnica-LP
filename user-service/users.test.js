const { findUserById } = require('./users');

test('pronalazi korisnika', () => {
  expect(findUserById(1).name).toBe('Ana');
});