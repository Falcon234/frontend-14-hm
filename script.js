const delayedPromise = (value, delay) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};
const promisesAll = [
  delayedPromise('Promise 1', 1000),
  delayedPromise('Promise 2', 2000),
  delayedPromise('Promise 3', 1500),
  delayedPromise('Promise 4', 3000),
  delayedPromise('Promise 5', 500),
];
Promise.all(promisesAll)
  .then(results => {
    console.log('Promise.all results:');
    console.log(results);
  })
  .catch(error => {
    console.error('Error:', error);
  });
const randomDelay = value => {
  const delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);

  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`${value} (delay ${delay}ms)`);
    }, delay);
  });
};
const promisesRace = [
  randomDelay('Promise A'),
  randomDelay('Promise B'),
  randomDelay('Promise C'),
  randomDelay('Promise D'),
  randomDelay('Promise E'),
];
Promise.race(promisesRace)
  .then(result => {
    console.log('Promise.race winner:');
    console.log(result);
  });
