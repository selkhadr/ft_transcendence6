export function load_tournament_end()
{
class end_tur extends HTMLElement{
    constructor(){
        super();
    this.innerHTML = `
    <style>
        @import '../styles/tournament/end.css';
    </style>
    <div class="container">
        <div class="head">
            <h1>Tournament</h1>
        </div>
        <div class="players">
            <div class="right">
                <div class="head">
                    <div class="player">
                        <img id="winnerimg" src="../styles/tournament/img/assets/3.jpg" alt="">
                       <h2 id="winner">winner</h2>    
                    </div>
                </div>
                <div class="body">
                    <div class="player">
                        <img id="winner1img" src="../styles/tournament/img/assets/4.jpg" alt="">
                        <h2 id="winner1">winner1</h2>     
                    </div>
                    <div class="player">
                        <img id="winner2img" src="../styles/tournament/img/assets/2.jpg" alt="">
                        <h2 id="winner2">winner2</h2>    
                    </div>
                </div>
                <div class="buttom">
                    <div class="player">
                        <img src="../styles/tournament/img/assets/1.jpg" alt="">
                        <h2 id="player1">player1</h2>    
                    </div>
                    <div class="player">
                        <img src="../styles/tournament/img/assets/2.jpg" alt="">
                        <h2 id="player2">player2</h2>     
                    </div>
                    <div class="player">
                        <img src="../styles/tournament/img/assets/3.jpg" alt="">
                        <h2 id="player3">player3</h2>   
                    </div>
                    <div class="player">
                        <img src="../styles/tournament/img/assets/4.jpg" alt="">
                       <h2 id="player4">player4</h2>     
                    </div>
                </div>
            </div>
        </div>
        <div class="buttom">
        <button onclick="go_to_tournament()">replay</button>
        <button onclick="go_to_newhome()">back to home</button>
    </div>
    </div>
    
   
    `;
    }
    connectedCallback() {
        document.getElementById('winner').innerHTML = localStorage.getItem('winner');
        document.getElementById('winner1').innerHTML = localStorage.getItem('winner1');
        document.getElementById('winner2').innerHTML = localStorage.getItem('winner2');
        document.getElementById('player1').innerHTML = localStorage.getItem('player1');
        document.getElementById('player2').innerHTML = localStorage.getItem('player2');
        document.getElementById('player3').innerHTML = localStorage.getItem('player3');
        document.getElementById('player4').innerHTML = localStorage.getItem('player4');
        if (document.getElementById('winner1').innerHTML == document.getElementById('player1').innerHTML) {
            document.getElementById('winner1img').src = "../styles/tournament/img/assets/1.jpg";
        }else
        {
            document.getElementById('winner1img').src = "../styles/tournament/img/assets/2.jpg";
        }

        if (document.getElementById('winner2').innerHTML == document.getElementById('player3').innerHTML) {
            document.getElementById('winner2img').src = "../styles/tournament/img/assets/3.jpg";
        }else
        {
            document.getElementById('winner2img').src = "../styles/tournament/img/assets/4.jpg";
        }
        if (document.getElementById('winner').innerHTML == document.getElementById('winner1').innerHTML) {
            document.getElementById('winnerimg').src = document.getElementById('winner1img').src;
        }else
        {
            document.getElementById('winnerimg').src = document.getElementById('winner2img').src;
        }

        localStorage.clear();
    }

    disconnectedCallback() {
        
      
    }
}
if (!customElements.get('end-trn'))
    customElements.define('end-trn', end_tur);
}