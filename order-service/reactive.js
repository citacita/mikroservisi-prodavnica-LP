const { defer, lastValueFrom, timeout, retry } = require('rxjs');

function reactiveFetch(url, fetchFn = fetch) {
  return lastValueFrom(
    defer(() => fetchFn(url)).pipe(          // pravi poziv
      timeout(2000),                         // čeka najviše 2 s
      retry({ count: 2, delay: 500 })        // još 2 pokušaja
    )
  );
}

module.exports = { reactiveFetch };