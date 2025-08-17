const no = document.querySelector('.no-btn');
const okay = document.querySelector('.okay-btn');
const message = document.querySelector('.message');

let noScale = 1;
let okayScale = 1;

// Shrink No, Grow Okay
no.addEventListener('click', () => {
  noScale -= 0.1;
  if (noScale > 0) {
    no.style.transform = `scale(${noScale})`;
  } else {
    no.style.transform = "scale(0)";
  }

  okayScale += 0.1;
  okay.style.transform = `scale(${okayScale})`;
});

// Show paragraph + reset sizes
okay.addEventListener('click', () => {
  message.classList.add('show');

  // reset button sizes
  noScale = 1;
  okayScale = 1;
  no.style.transform = `scale(${noScale})`;
  okay.style.transform = `scale(${okayScale})`;
});
