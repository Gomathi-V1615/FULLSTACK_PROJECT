var promise = new Promise((resolve, reject) => {
  var success = true;
  var year = 10;
  if (success && year === 10) {
    resolve("LIC was benificial");
  } else {
    reject("LIC was not benificial");
  }
});
// console.log(promise)
promise
  .then((resolveresponse) => {
    console.log(resolveresponse);
  })
  .catch((failresponse)=>
    {
    console.log(failresponse);
  });
    