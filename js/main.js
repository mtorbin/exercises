const iframeContainer = document.querySelector("#iframeContainer");
const iframe = document.createElement('iframe');
const buttonPrevious = document.querySelector('#previous');
const buttonNext = document.querySelector('#next');
const buttonGoTo = document.querySelector('#goTo');
const exercisePath = 'https://kompan.fitness/exercise/';
let exerciseNumber = 1;

// setting up iframe
iframe.src = exercisePath + exerciseNumber;
iframe.width = '100%';
iframe.height = '850px';
iframe.setAttribute('border', '1px');
iframe.title = 'Embedded';

iframeContainer.appendChild(iframe);

buttonNext.addEventListener('click', () => {
    exerciseNumber++;
    iframe.src = exercisePath + exerciseNumber;
});

buttonPrevious.addEventListener('click', () => {
    exerciseNumber--;
    iframe.src = exercisePath + exerciseNumber;
});