import {test, expect} from '@playwright/test';

test.describe('should filter even numbers from an array', () => {
  test('filterEvenNumbers function test', async () => {
    function filterEvenNumbers(arr) {
      return arr.filter(num => num % 2 === 0);
    }

    const inputArray = [1, 2, 3, 4, 5, 6,8, 10];
    const result = filterEvenNumbers(inputArray);
    console.log('Filtered Even Numbers:', result);
  });
});

test.describe('should sum all numbers in an array', () => {
  test('sumArray function test', async () => {
    function sumArray(arr) {
      return arr.reduce((acc, num) => acc + num, 0);
    }

    const inputArray = [1, 2, 3, 4, 5, 6, 7];
    const result = sumArray(inputArray);
    console.log('Sum of Array:', result);
  }); 

});
test.describe('should find the maximum number in an array', () => {
  test('findMax function test', async () => {
    function findMax(arr) {
      return Math.max(...arr);
    }

    const inputArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const result = findMax(inputArray);
    console.log('Maximum Number:', result);
  });
});           

test.describe('should sort an array in ascending order', () => {
  test('sortArray function test', async () => {
    function sortArray(arr) {
      return arr.sort((a, b) => a - b);
    }

    const inputArray = [5, 3, 8, 1, 2, 7];
    const result = sortArray(inputArray);
    console.log('Sorted Array:', result);
  });
});


test.describe('should remove duplicates from an array', () => {
  test('removeDuplicates function test', async () => {
    function removeDuplicates(arr) {
      return [...new Set(arr)];
    }
    const inputArray = [1, 2, 2, 3, 4, 4, 5];
    const result = removeDuplicates(inputArray);
    console.log('Array without Duplicates:', result);
  });
});

test.describe ('reverse an array', () => {
  test('reverseArray function test', async () => {
    function reverseArray(arr) {
      return arr.reverse();
    }

    const inputArray = [1, 2, 3, 4, 5];
    const result = reverseArray(inputArray);
    console.log('Reversed Array:', result);
  });
});

test.describe('should find the index of a specific element in an array', () => {
  test('findIndex function test', async () => {
    function findIndex(arr, element) {
      return arr.indexOf(element);
    }

    const inputArray = [10, 20, 30, 40, 50];
    const elementToFind = 30;
    const result = findIndex(inputArray, elementToFind);
    console.log(`Index of ${elementToFind}:`, result);
  });
});