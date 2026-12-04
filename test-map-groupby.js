// Test Map.groupBy availability
console.log('Testing Map.groupBy...');

try {
  console.log('Map.groupBy available:', typeof Map.groupBy);
  
  // Try to use it
  const arr = [1, 2, 3, 4];
  const grouped = Map.groupBy(arr, x => x % 2);
  console.log('Successfully used Map.groupBy');
} catch (e) {
  console.error('Error with Map.groupBy:', e.message);
}