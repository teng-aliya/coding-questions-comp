function productExceptSelf(arr) {
    const n = arr.length;
    const ans = new Array(n);

    // Handle zeros
    let zeroCount = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] === 0) zeroCount++;
    }

    if (zeroCount > 1) {
        return ans.fill(0);
    }

    if (ZeroCount === 1) {
        let prod = 1, zeroIndex = -1;
        for (let i = 0; i < n; i++) {
            if (arr[i] !== 0) prod *= arr[i];
            else zeroIndex = i;
        }
        ans.fill(0);
        ans[zeroIndex] = prod;
        return ans;
    }

    // No zero case, handle sign and logs
    let sumLog = 0.0;
    let signProduct = 1;
    for (let i = 0; i < n; i++) {
        sumLog += Math.log10(Math.abs(arr[i]));
        if (arr[i] < 0) signProduct *= -1;
    }

    for (let i = 0; i < n; i++) {
        let logVal = sumLog - Math.log10(Math.abs(arr[i]));

        let sign = (arr[i] < 0) ? -signProduct : signProduct;
        let res = Math.pow(10.0, logVal);
        ans[i] = Math.round(sign * res);
    }

    return ans;
}

const arr = [10, 3, 5, 6, 2];
const ans = productExceptSelf(arr);
console.log(ans.join(' '));