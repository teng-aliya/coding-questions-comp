func nextPermutation(nums []int) {
	idx := len(nums) - 2

	// Find the first index that the number is not ascending
	// i.e [1, 2, 3], 2 is not ascending so we stop at num 2
	for ;idx >= 0; idx-- {
		if nums[idx] < nums[idx+1] {
			break;
		}
	}

	// the entire array is ascneding from right to left, 
	// reverse the array and return
	if idx == -1 {
		reverse(nums)
		return
	}

	// Get the smallest number on the right of idx,
	// but larger than the current number at idx
	closestLargerNumIdx := idx + 1
	for i := idx + 1; i < len(nums); i++ {
		if nums[i] > nums[idx] && nums[i] < nums[closestLargerNumIdx] {
			closestLargerNumIdx = i
		}
	}

	// Swap and sort the array
	swap(nums, idx, closestLargerNumIdx)
	sort.Ints(nums[idx+1:])
}

func reverse(nums []int) {
	start, end := 0, len(nums) - 1

	for start < end {
		nums[start], nums[end] = nums[end], nums[start]
		start++
		end--
	}
}

func swap(nums []int, firstIdx int, secondIdx int) {
	nums[firstIdx], nums[secondIdx] = nums[secondIdx], nums[firstIdx]
}