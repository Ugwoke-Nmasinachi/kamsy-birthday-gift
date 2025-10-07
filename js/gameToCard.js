const requestToPlayPage = document.querySelector('.requestToPlayPage');
const gamePage = document.querySelector('.gamePage');
const winResultPage = document.querySelector('.winResultPage');
const loseResultPage = document.querySelector('.loseResultPage');
const birthdayCardPage = document.querySelector('.birthdayCardPage');
const balloonContainer = document.getElementById('balloon-container');
const playGameBtn = document.getElementById('playGameBtn');
const playAgainBtn = document.getElementById('playAgain');
const viewCardBtn = document.getElementById('viewCard');
const tryAgainBtn = document.getElementById('tryAgain');
const messageElement = document.getElementById('message');
let poppedNum = document.getElementById('poppedNum');

const totalBalloons = 30; // more balloons
let balloonAppeared = 0;
const targetToPop = 15;
let popped = 0;
function loadGame(){
    poppedNum.innerHTML = `Popped: ${popped}`;
    requestToPlayPage.style.display = 'none';
    gamePage.style.display = 'block';
    winResultPage.style.display = 'none';
    loseResultPage.style.display = 'none';
    birthdayCardPage.style.display = 'none';

    // Create balloons
    for(let i=1; i<=totalBalloons; i++){
      setTimeout(() => {
        let balloon = document.createElement("div");
        balloon.classList.add("balloon");
  
        // random starting position
        balloon.style.left = Math.random() * 90 + "%";
        balloon.style.top = Math.random() * 80 + "%";
        balloonAppeared++;
        console.log(balloonAppeared)
        // click event
        balloon.addEventListener("click", () => {
            balloon.remove(); // pop it
            popped++;
            poppedNum.innerHTML = `Popped: ${popped}`;
        });
  
        balloonContainer.append(balloon);

        // balloon floats up after 2 seconds
        setTimeout(() => {
            balloon.style.transition = "top 5s linear";
            balloon.style.top = "-100px"; // floats up
        }, 500 + Math.random()*100); // stagger start
        checkWin();
      }, i * 500)
    }
}

function checkWin(){
    console.log('hey')
    if(balloonAppeared == totalBalloons){
        if(popped >= targetToPop){
            setTimeout(() => {
                requestToPlayPage.style.display = 'none';
                gamePage.style.display = 'none';
                winResultPage.style.display = 'block';
                loseResultPage.style.display = 'none';
                birthdayCardPage.style.display = 'none';
            }, 3000)
        }else{
            setTimeout(() => {
                requestToPlayPage.style.display = 'none';
                gamePage.style.display = 'none';
                winResultPage.style.display = 'none';
                loseResultPage.style.display = 'block';
                birthdayCardPage.style.display = 'none';
            }, 1000)
        }
    }
}

function readCard(){
    //ensure only card page is displaying
    requestToPlayPage.style.display = 'none';
    gamePage.style.display = 'none';
    winResultPage.style.display = 'none';
    loseResultPage.style.display = 'none';
    birthdayCardPage.style.display = 'block';

    //create typewriter animation
    let message = "I wish you a happy happy birthday. May this new age bring you joy, success, and unforgettable memories. May God continue to come through for you in everything you do. Enjoy your dayyy😉💙. Grahhhhhh!!"
    let index = 0; //to track what letter we're at
    function typewriter(){
        if(index < message.length){//meaning message isn't done
            messageElement.innerHTML += message.charAt(index);//keep on adding each letter based on current index
            index++;
            setTimeout(typewriter, 150);//calling the function again after a tiny amt of time. this gives illusion of typewriting
        }
    }
    typewriter();
}

function reset(){
    popped = 0;
    balloonAppeared = 0;
    loadGame();
}

viewCardBtn.addEventListener('click', readCard)
tryAgainBtn.addEventListener('click', reset);
playAgainBtn.addEventListener('click', reset);
playGameBtn.addEventListener('click', loadGame)

