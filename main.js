 
const box = document.querySelector("#box");
const info = document.querySelector('#info');


let startTime;
 
const changeColor = () => {
  const letters = '0123456789abcdef';
  let color = '#';

  for (let i = 0; i < 6; i++) {
    color += letters.charAt(Math.floor(Math.random() * 15));
  }

  if (color === '#ffffff') {
    changeColor();
  } else {
    return color;
  }
};

 
const displayBox = () => {
  const size = (Math.random() * 100) + 20;
  const radiusValue = Math.random() > 0.5 ? '9px' : '50%';
  const topValue = (Math.random() * 300);
  const leftValue = (Math.random() * 900) + 5;

  box.style.top = `${topValue}px`;
  box.style.left = `${leftValue}px`;
  box.style.width = `${size}px`;
  box.style.height = `${size}px`;
  box.style.borderRadius = radiusValue;
  box.style.backgroundColor = changeColor();
  box.style.display = 'block';
  startTime = Date.now();
};

const show = () => {
  setTimeout(displayBox, (Math.random() * 2000));
};

 




const bestRecordDiv = document.querySelector('#bestRecord');
const reactionBtn = document.querySelector('#reactionBtn');
const totalTimeBtn = document.querySelector('#totalTimeBtn');



let gameStartTime = Date.now();  



let bestRecord = localStorage.getItem('bestReactionTime') || null;
 
if (bestRecord) {
  bestRecordDiv.textContent = `Best: ${parseFloat(bestRecord).toFixed(1)}s`;
} else {
  bestRecordDiv.textContent = `Best: -- s`;
}

const updateBestRecord = (currentTime) => {
  if (!bestRecord || currentTime < parseFloat(bestRecord)) {
    bestRecord = currentTime.toString();
    localStorage.setItem('bestReactionTime', bestRecord);
    bestRecordDiv.textContent = `Best: ${parseFloat(bestRecord).toFixed(1)}s`;
    return true;  
  }
  return false;
};



 const clickedBox = () => {
  box.style.display = 'none';
  const reactionTime = ((Date.now() - startTime) / 1000);

  const isNewRecord = updateBestRecord(reactionTime);

 
  reactionBtn.textContent = `  Reaction Time    ${reactionTime.toFixed(1)}s`;

 

  show();
};

 
setInterval(() => {
  const totalTimeSpent = ((Date.now() - gameStartTime) / 1000);
  totalTimeBtn.textContent = `Total Time  ${totalTimeSpent.toFixed(1)}s`;
}, 1000);

 
box.addEventListener('click', clickedBox);
 
show();
