import math

def productExceptSelf(arr):
    n = len(arr)
    ans = [0] * n

    # Handle zeros
    zeroCount = 0
    for i in range(n):
        if arr[i] == 0:
            zeroCount += 1
        
    if zeroCount > 1:
        return ans
    
    if zeroCount == 1:
        prod = 1
        zeroIndex = -1
        for i in range(n):
            if arr[i] != 0:
                prod *= arr[i]
            else:
                zeroIndex = i
        ans[zeroIndex] = prod
        return ans

    # No zero case, handle sign and logs
    sumLog = 0.0
    signProduct = 1
    for i in range(n):
        sumLog += math.log10(abs(arr[i]))
        if arr[i] < 0:
            signProduct *= -1
        
    for i in range(n):
        logVal = sumLog - math.log10(abs(arr[i]))
        sign = -signProduct if arr[i] < 0 else signProduct
        res = pow(10.0, logVal)
        ans[i] = int(sign * (res + 0.5))
    
    return ans

if __name__ == "__main__":
    arr = [10, 3, 5, 6, 2]
    ans = productExceptSelf(arr)
    for x in ans:
        print(x, end=' ')