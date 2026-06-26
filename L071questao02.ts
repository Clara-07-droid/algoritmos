let nums: number[] = [1, 2, 3, 4, 5];
let acum: number = 0;

for (let i: number = 0; i < nums.length; i++) {
acum = acum + nums[i];
}
console.log(`${acum}`);