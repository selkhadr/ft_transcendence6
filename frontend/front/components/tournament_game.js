export function load_tournament_game()
{
class gameLocal extends HTMLElement{
    constructor(){
        super();
    this.innerHTML = `
    <style>
        @import './game/css/style.css';
        @import './game/css/game_style.css';
    </style>
    <div class="conatainer">
        <div class="gametable">
            <div class="top">
                <div class="player_1">
                    <img src="../game/img/player_4.svg" alt="player 1">
                    <span>player_1</span>
                </div>
                <div class="score">
                    <span class="left_scor" id="left_scor">0</span>
                    <span style="color: #FFB71A;">:</span>
                    <span class="right_scor" id="right_scor" >0</span>

                </div>

                <div class="player_2">
                    <span>player_2</span>
                    <img src="../game/img/player_5.svg" alt="player 1">
                </div>
            </div>
            <canvas class="table" id="table"></canvas>

            <div class="buttom">
                <div class="player_1_option">
                    <div class="wall">
                        <img src="../game/img/wall_icon.svg" alt="">
                    </div>
                    <div class="speed">
                        <img src="../game/img/speed_icon.svg" alt="">
                    </div>
                    <div class="long_rockit">
                        <img src="../game/img/long_rockit.svg" alt="">
                    </div>
                </div>
                <div class="logo">
                    <img src="../game/img/logo.svg" alt="">
                </div>
                <div class="player_2_option">
                    <div class="wall">
                        <img src="../game/img/wall_icon.svg" alt="">
                    </div>
                    <div class="speed">
                        <img src="../game/img/speed_icon.svg" alt="">
                    </div>
                    <div class="long_rockit">
                        <img src="../game/img/long_rockit.svg" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>    
    `;
    }
    connectedCallback() {
            let name1 = document.querySelector('body > game-local > div > div > div.top > div.player_1 > span');
            let name2 = document.querySelector('body > game-local > div > div > div.top > div.player_2 > span');
            if (localStorage.getItem("matchid") == "0") {
                name1.innerHTML = localStorage.getItem("player1");
                name2.innerHTML = localStorage.getItem("player2");
            }
            if (localStorage.getItem("matchid") == "1") {
                name1.innerHTML = localStorage.getItem("player3");
                name2.innerHTML = localStorage.getItem("player4");
            }
            if (localStorage.getItem("matchid") == "2") {
                name1.innerHTML = localStorage.getItem("winner1");
                name2.innerHTML = localStorage.getItem("winner2");
            }
            setTimeout(() => {
                // i neet to whait dom to load

                

             
    tournament_game_logic(name1, name2);

            }, 100);  
    }

    disconnectedCallback() {
        
        if (localStorage.getItem("matchid") == "3") {
            go_to_tournament_end();
        }
        console.log('disconnected');
    }
}
if (!customElements.get('game-local'))
    customElements.define('game-local', gameLocal);
}