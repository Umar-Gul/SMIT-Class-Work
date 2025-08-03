const nums = [2, 4, 6, 2, 4, 4, 8, 2];

// Step 1: Count frequency
const freqMap = {};
nums.forEach(num => {
  freqMap[num] = (freqMap[num] || 0) + 1;
});

// Step 2: Extract repeated elements with count & total
const repeated = Object.entries(freqMap)
  .filter(([num, count]) => count > 1)
  .map(([num, count]) => ({
    value: Number(num),
    count,
    total: Number(num) * count
  }));

// Step 3: Output repeated only
console.log("Repeated Elements Info:", repeated);

const numbers = [1, 1, 3, 2, 2, 3, 4, 5,5]
const counts = {}
for (let i = 0; i < numbers.length; i++) {
  const num = numbers[i]
  if (counts[num]) {
    counts[num] += 1
    counts[num + num]
  }

}