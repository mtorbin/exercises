const iframeContainer = document.querySelector("#iframeContainer");
const iframe = document.createElement('iframe');
const buttonPrevious = document.querySelector('#previous');
const buttonNext = document.querySelector('#next');
const buttonGoTo = document.querySelector('#goTo');
const inputNumber = document.querySelector('input');
const showNumber = document.querySelector('#showNumber');
const exercisePath = 'https://kompan.fitness/exercise/';
let exerciseNumber = 1;

// setting up iframe
iframe.width = '60%';
iframe.height = '860px';
iframe.style.border = "1px solid black";
iframe.style.backgroundColor = "#FFFEF4";
iframe.style.borderRadius = "15px";
iframe.title = 'Embedded';

iframeContainer.appendChild(iframe);

const updatePage = () => {
    iframe.src = exercisePath + exerciseNumber;
    showNumber.innerHTML = "Exercise " + exerciseNumber;
};

updatePage();

// events
buttonNext.addEventListener('click', () => {
    if(exerciseNumber < 331) {
        exerciseNumber++;
        updatePage();
    }
});

buttonPrevious.addEventListener('click', () => {
    if(exerciseNumber > 1) {
        exerciseNumber--;
        updatePage();
    }
});

buttonGoTo.addEventListener('click', () => {
    if(inputNumber.value >= 1 && inputNumber.value <= 331) {
        exerciseNumber = inputNumber.value;
        updatePage();
    }
    inputNumber.value = '';  
});