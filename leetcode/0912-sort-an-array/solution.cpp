#include <vector>
#include <random>
#include <utility>
using namespace std;

// Merge sort: guaranteed O(n log n) worst case.
class Solution {
public:
    vector<int> sortArray(vector<int>& nums) {
        vector<int> a = nums;
        mergeSort(a, 0, (int)a.size() - 1);
        return a;
    }

private:
    void mergeSort(vector<int>& a, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        mergeSort(a, lo, mid);
        mergeSort(a, mid + 1, hi);
        merge(a, lo, mid, hi);
    }

    void merge(vector<int>& a, int lo, int mid, int hi) {
        vector<int> temp(hi - lo + 1);
        int i = lo, j = mid + 1, k = 0;
        while (i <= mid && j <= hi) {
            temp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        }
        while (i <= mid) temp[k++] = a[i++];
        while (j <= hi) temp[k++] = a[j++];
        for (int t = 0; t < (int)temp.size(); t++) {
            a[lo + t] = temp[t];
        }
    }
};

// Alternative: quicksort with a randomized pivot, expected O(n log n).
class QuickSortSolution {
public:
    vector<int> sortArray(vector<int>& nums) {
        vector<int> a = nums;
        quicksort(a, 0, (int)a.size() - 1);
        return a;
    }

private:
    mt19937 random{random_device{}()};

    void quicksort(vector<int>& a, int lo, int hi) {
        while (lo < hi) {
            int pivot = a[uniform_int_distribution<int>(lo, hi)(random)];
            int less = lo, i = lo, greater = hi;
            while (i <= greater) {
                if (a[i] < pivot) swap(a[less++], a[i++]);
                else if (a[i] > pivot) swap(a[i], a[greater--]);
                else ++i;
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
};
