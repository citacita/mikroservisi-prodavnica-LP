const { reactiveFetch } = require('./reactive');

test('pokušava ponovo posle greške', async () => {
  let calls = 0;
  const flakyFetch = async () => {
    calls++;
    if (calls === 1) throw new Error('mreža');
    return 'uspeh';
  };
  expect(await reactiveFetch('x', flakyFetch)).toBe('uspeh');
  expect(calls).toBe(2);
});