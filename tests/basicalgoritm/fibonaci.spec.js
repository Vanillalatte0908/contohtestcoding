import {test, expect} from '@playwright/test';
import { reverse } from 'dns';

test.describe('fibonaci function test', () => {
  test('should generate Fibonacci sequence up to n terms', async () => {
    function fibonacci(n) {
      const fibSeq = [0, 1];
      for (let i = 2; i < n; i++) {
        fibSeq[i] = fibSeq[i - 1] + fibSeq[i - 2];
      }
      return fibSeq.slice(0, n);
    }

    const n = 10;
    const result = fibonacci(n);
    console.log(`Fibonacci sequence up to ${n} terms:`, result);
    expect
  });
});

test.describe('fibonaci function test', () => {
  test('should calculate the nth Fibonacci number', async () => {
    function fibonacci(n) {
      if (n <= 0) return 0;
      if (n === 1) return 1;
      let a = 0, b = 1, temp;
      for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
      }
      return b;
    }

    const n = 10;
    const result = fibonacci(n);
    console.log(`The ${n}th Fibonacci number is:`, result);
    expect(result).toBe(55);
  });
});


test.describe('reverse array using fibonacy',() => {
    function Fibonacci (n) {
    const fibSeq = [0,1];
    for (let i = 2; i < n; i++) {
        fibSeq[i] = fibSeq[i-1] + fibSeq[i-2];
        
    }
    return fibSeq.slice(0,n);
}
    test('should be reverse array using fibonaci', async   () => {
        const n = 10;
        const result = Fibonacci(n);
        console.log('original fibonaci', result);
    });
    test('reverse array', async () => {
        const n = 20;
        const fiboArray = Fibonacci(n);
        const reversed =[...fiboArray].reverse();
        console.log('reversed', reversed)
    });

});
