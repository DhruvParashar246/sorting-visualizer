export function mergeSort(array){
    const animations = [];
    if(array.length == 1) return array;
    const auxiliaryArray = array.slice();
    mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, animations);
    return animations;
}

export function quickSort(array, low, high, animations){
    if(low >= high) return;

    const partition_index = partition(array, low, high, animations);
    quickSort(array, low, partition_index - 1, animations);
    quickSort(array, partition_index + 1, high, animations);
    
}

export function bubbleSort(array){
    n = array.length;
    const animations = [];
    for(i = 0; i < n-1; i++){
        for(j = 0; j < n - 1; j ++){
            if (array[j] > array[j + 1]){
                temp = array[j];
                array[j] = array[j + 1];
                array[j+1] = temp;
                animations.push({ type: 'swap', indices: [i, j] });
            }
        }
        
    }
    return animations
    
}

function mergeSortHelper(
    mainArray,
    startIdx,
    endIdx,
    auxiliaryArray,
    animations,
){
    if(startIdx == endIdx) return;
    const middleIdx = Math.floor((startIdx + endIdx)/2);
    mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, animations);
    mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, animations);
    doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
}

function partition(array, low, high, animations){
    
    let i = low - 1;
    const pivot = array[high];

    animations.push({
        type: 'pivot',
        index: high,
    });

    for(let j = low; j < high; j++)
    {
        animations.push({
            type: 'comparison', 
            indices: [j, high] 
        });
        animations.push({
            type: 'revert_color', 
            indices: [j, high] 
        });
        if (array[j] <= pivot) { // Use <= for stability or to handle duplicates
            i++;
            if (i !== j) { // Only swap if indices are different
                // Mark for swap and perform actual swap
                animations.push({ type: 'swap', indices: [i, j] }); // Record indices being swapped
                [array[i], array[j]] = [array[j], array[i]]; // ES6 swap
                // Animations for height update after swap
                animations.push({ type: 'update_height', index: i, value: array[i] });
                animations.push({ type: 'update_height', index: j, value: array[j] });
            }
        }
    }
    // Place the pivot element at its correct position (between smaller and larger elements)
    // First, mark the pivot and the element at i+1 for comparison/swap
    animations.push({ type: 'comparison', indices: [i + 1, high] });
    animations.push({ type: 'revert_color', indices: [i + 1, high] });

    animations.push({ type: 'swap', indices: [i + 1, high] }); // Final pivot swap
    [array[i + 1], array[high]] = [array[high], array[i + 1]]; // ES6 swap
    animations.push({ type: 'update_height', index: i + 1, value: array[i + 1] });
    animations.push({ type: 'update_height', index: high, value: array[high] });

    // Mark pivot's final sorted position (optional)
    animations.push({ type: 'sorted', index: i + 1 });

    return i + 1; // Return the partition index

//         const animation = {};
//         animation.comparison = [j, high];
//         if(array[j] < pivot){
//             animation.swap = [j, i];
//             const temp = array[j];
//             array[j] = array[i];
//             array[i] = temp;
//             i = i + 1;
//         }
//         animations.push(animation);
    
//     animations.push({
//         comparison: [i, high],
//         swap: [i, high],
//     });
//     const temp2 = array[high];
//     array[high] = array[i];
//     array[i] = temp2;

//     return i;
}

function doMerge(
    mainArray,
    startIdx,
    middleIdx,
    endIdx,
    auxiliaryArray,
    animations,
){
    let k = startIdx;
    let i = startIdx;
    let j = middleIdx + 1;

    while(i <= middleIdx && j <= endIdx){
        const animation = {};
        animation.comparison = [i, j];
        if (auxiliaryArray[i] <= auxiliaryArray[j]){
            animation.swap = [k, auxiliaryArray[i]];
            mainArray[k++] = auxiliaryArray[i++];
        } else {
            animation.swap = [k, auxiliaryArray[j]];
            mainArray[k++] = auxiliaryArray[j++];
        }
        animations.push(animation)
    }
    while(i <= middleIdx){
        animations.push({
            comparison: [i, i],
            swap: [k, auxiliaryArray[i]],
        });
        mainArray[k++] = auxiliaryArray[i++];
    }
    while (j <= endIdx){
        animations.push({
            comparison: [j, j],
            swap: [k, auxiliaryArray[j]],
        });
        mainArray[k++] = auxiliaryArray[j++];
    }

}
