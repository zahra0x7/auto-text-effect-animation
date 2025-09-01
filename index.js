const containerEl = document.querySelector('.container');

const info = ['Student', 'Artist', 'Cook', 'Dead']

let infoIndex = 0;

let charIndex = 0;

updateText();

function updateText () {
  charIndex++;

  const currentWord = info[infoIndex];
  let article = '';

  if(currentWord !== 'Dead'){
    article = currentWord[0].toLowerCase() === 'a' ? 'an' : 'a';
  }

    containerEl.innerHTML = `<h1>I am ${article ? article + ' ' : ''}${currentWord.slice(0, charIndex)}</h1>`;



  if (charIndex === info[infoIndex].length){
    infoIndex++;
    charIndex = 0;
  }

  if (infoIndex === info.length) {
    infoIndex = 0;
  }
  setTimeout(updateText, 400);
}


