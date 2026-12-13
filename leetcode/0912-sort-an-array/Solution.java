import java.util.Random;

class Solution {
    // Merge sort: guaranteed O(n log n) worst case.
    public int[] sortArray(int[] nums) {
        if (nums.length <= 1) return nums;
        int[] copy = nums.clone();
        mergeSort(copy, 0, copy.length - 1);
        return copy;
    }

    private void mergeSort(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        mergeSort(a, lo, mid);
        mergeSort(a, mid + 1, hi);
        merge(a, lo, mid, hi);
    }

    private void merge(int[] a, int lo, int mid, int hi) {
        int[] temp = new int[hi - lo + 1];
        int i = lo, j = mid + 1, k = 0;
        while (i <= mid && j <= hi) {
            temp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        }
        while (i <= mid) temp[k++] = a[i++];
        while (j <= hi) temp[k++] = a[j++];
        System.arraycopy(temp, 0, a, lo, temp.length);
    }
}

// Alternative: quicksort with a randomized pivot, expected O(n log n).
class QuickSortSolution {
    private final Random rand = new Random();

    public int[] sortArray(int[] nums) {
        int[] copy = nums.clone();
        quicksort(copy, 0, copy.length - 1);
        return copy;
    }

    private void quicksort(int[] a, int lo, int hi) {
        while (lo < hi) {
            int pivot = a[lo + rand.nextInt(hi - lo + 1)];
            int less = lo, i = lo, greater = hi;
            while (i <= greater) {
                if (a[i] < pivot) swap(a, less++, i++);
                else if (a[i] > pivot) swap(a, i, greater--);
                else i++;
            }
            if (less - lo < hi - greater) {
                quicksort(a, lo, less - 1);
                lo = greater + 1;
            } else {
                quicksort(a, greater + 1, hi);
                hi = less - 1;
            }
        }
    }

    private void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
