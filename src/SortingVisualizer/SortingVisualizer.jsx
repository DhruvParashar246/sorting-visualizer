import React from 'react';
import * as SortingAlgorithms from '../SortingAlgorithms/SortingAlgorithms.js';
import './SortingVisualizer.css';

export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray() {
    const array = [];
    for (let i = 0; i < 305; i++) {
      array.push(randomIntFromInterval(5, 900));
    }
    this.setState({array});
  }
  mergeSort() {
    const animations = SortingAlgorithms.mergeSort(this.state.array);
    const newAnimations = [];
    for(const animation of animations){
        newAnimations.push(animation.comparison);
        newAnimations.push(animation.comparison);
        newAnimations.push(animation.swap);
    }
    for(let i = 0; i < newAnimations.length; i++){
        const arrayBars = document.getElementsByClassName('array-bar');
        const isColorChange = i % 3 !== 2;
        if(isColorChange){
            const [barOneIdx, barTwoIdx] = newAnimations[i];
            const barOneStyle = arrayBars[barOneIdx].style;
            const barTwoStyle = arrayBars[barTwoIdx].style;
            const color = i % 3 === 0 ? 'red' : 'turquoise'; 
            setTimeout(() => {
                barOneStyle.backgroundColor = color;
                barTwoStyle.backgroundColor = color;
            }, i * 3);
        } else {
            setTimeout(() => {
                const [barOneIdx, newHeight] = newAnimations[i];
                const barOneStyle = arrayBars[barOneIdx].style;
                barOneStyle.height = `${newHeight}px`;
            }, i * 3);
        }
        
    }
 }

  quickSort() {
    const arrayCopy = this.state.array.slice();
    const animations = [];
    SortingAlgorithms.quickSort(arrayCopy, 0,arrayCopy.length - 1, animations);

    const ANIMATION_SPEED_MS = 5;
    const arrayBars = document.getElementsByClassName('array-bar');

    for(let i = 0; i < animations.length; i++){
        const animation = animations[i];
        
        setTimeout(() => {
            switch(animation.type){
                case 'pivot':
                    if (arrayBars[animation.index]) {
                        arrayBars[animation.index].style.backgroundColor = 'purple';
                    } 
                    break;
                case 'comparison':
                    // Highlight two bars being compared (e.g., red)
                    arrayBars[animation.indices[0]].style.backgroundColor = 'red';
                    arrayBars[animation.indices[1]].style.backgroundColor = 'red';
                    break;
                case 'revert_color':
                    // Revert bars back to original color (e.g., turquoise)
                    arrayBars[animation.indices[0]].style.backgroundColor = 'turquoise';
                    arrayBars[animation.indices[1]].style.backgroundColor = 'turquoise';
                    break;
                case 'swap': {
                    const [idx1, idx2] = animation.indices;
                    if (!arrayBars[idx1] || !arrayBars[idx2]) return;
                    const tempHeight = arrayBars[idx1].style.height;
                    arrayBars[idx1].style.height = arrayBars[idx2].style.height;
                    arrayBars[idx2].style.height = tempHeight;
                    break;
                }
                case 'update_height':
                    arrayBars[animation.index].style.height = `${animation.value}px`;
                    break;
                case 'sorted':
                    // Mark a bar as sorted (e.g., green)
                    arrayBars[animation.index].style.backgroundColor = 'Green';
                    break;
                default:
                    console.warn('Unknown animation type:', animation.type);
            }
        }, i * ANIMATION_SPEED_MS);
    }
    const totalAnimationTime = animations.length * ANIMATION_SPEED_MS;
    setTimeout(() => {
        for(let i = 0; i < arrayBars.length; i++) {
            arrayBars[i].style.backgroundColor = 'turquoise'; // Reset to default
            // Or if you want to show fully sorted:
            // arrayBars[i].style.backgroundColor = 'green';
        }
    }, totalAnimationTime);
  }

  heapSort() {

  }

  bubbleSort() {
    const animations = SortingAlgorithms.bubbleSort(this.state.array);
    for(let i = 0; i < animations.length; i++){
        const arrayBars = document.getElementsByClassName('array-bar');
        const isColorChange = i % 3 !== 2;
        if(isColorChange){
            const [barOneIdx, barTwoIdx] = newAnimations[i];
            const barOneStyle = arrayBars[barOneIdx].style;
            const barTwoStyle = arrayBars[barTwoIdx].style;
            const color = i % 3 === 0 ? 'red' : 'turquoise'; 
            setTimeout(() => {
                barOneStyle.backgroundColor = color;
                barTwoStyle.backgroundColor = color;
            }, i * 3);
        } else {
            setTimeout(() => {
                const [barOneIdx, newHeight] = newAnimations[i];
                const barOneStyle = arrayBars[barOneIdx].style;
                barOneStyle.height = `${newHeight}px`;
            }, i * 3);
        }
        
    }
  }

  testSortingAlgorithms(){
    for(let i = 0; i < 100; i++){
        const array = [];
        const length = randomIntFromInterval(1, 1000);
        for(let i = 0; i < length; i++){
            array.push(randomIntFromInterval(-1000, 1000));
        }
        const javaScriptSortedArray = array.slice().sort((a,b) => a-b);
        const mergeSortedArray = SortingAlgorithms.mergeSort(array.slice());
        console.log(arraysAreEqual(javaScriptSortedArray, mergeSortedArray));
    }
  }

  render() {
    const {array} = this.state;
    return (
        <div className="array-container">
            {array.map((value, idx) => (
                <div 
                    className="array-bar"
                    key={idx}
                    style={{height: `${value}px`}}></div>
               
            ))}
        <button onClick={() => this.resetArray()}>Generate New Array</button>
        <button onClick={() => this.mergeSort()}>Merge Sort</button>
        <button onClick={() => this.quickSort()}>Quick Sort</button>
        <button onClick={() => this.heapSort()}>Heap Sort</button>
        <button onClick={() => this.bubbleSort()}>Bubble Sort</button>
        <button onClick={() => this.testSortingAlgorithms()}>Test Sorting Algorithms</button>
        </div>
    );
  }
}

function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function arraysAreEqual(arr1, arr2) {
    if(arr1.length !== arr2.length) return false;
    for(let i = 0; i < arr1.length; i++){
        if(arr1[i] !== arr2[i]) return false;
    }
    return true;
}