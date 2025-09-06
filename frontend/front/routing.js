import { load_register } from './components/register.js';
import { load_login } from './components/login.js';
import { select_game } from './components/select_game.js';
import { load_local_game } from './components/local_game.js';
import { load_online_game } from './components/online_game.js';
import { load_settings } from './components/settings.js';
import { load_profile } from './components/Profile.js';
import { load_welcome } from './components/welcome.js';
import { load_chat } from './components/chat.js';
import { load_newhome } from './components/new_home.js';
import { load_tournament} from './components/tournament.js';
import { load_tournament_game} from './components/tournament_game.js';
import { load_tournament_end} from './components/tournament_end.js';
import { load_tfa } from './components/two_auth.js';

// Route configuration
const routes = {
    '#welcome': {
        template: '<welcome-elements></welcome-elements>',
        load: load_welcome
    },
    '#register': {
        template: '<register-elements></register-elements>',
        load: load_register
    },
    '#login': {
        template: '<login-elements></login-elements>',
        load: load_login
    },
    '#newhome': {
        template: '<newhome-elements></newhome-elements>',
        load: load_newhome
    },
    '#select_game': {
        template: '<select-game></select-game>',
        load: select_game
    },
    '#local_game': {
        template: '<game-local></game-local>',
        load: load_local_game
    },
    '#online_game': {
        template: '<game-online></game-online>',
        load: load_online_game
    },
    '#sittings': {
        template: '<settingss-elements></settingss-elements>',
        load: load_settings
    },
    '#chat': {
        template: '<chat-elements></chat-elements>',
        load: load_chat
    },
    '#profile': {
        template: '<profile-elements></profile-elements>',
        load: load_profile
    },
    '#tournament': {
        template: '<tournament-elements></tournament-elements>',
        load: load_tournament
    },
    '#tournament_end': {
        template: '<end-trn></end-trn>',
        load: load_tournament_end
    },
    '#tfa': {
        template: '<tfa-elements></tfa-elements>',
        load: load_tfa
    }
};

// Profile fetching functions
async function getProfile() {
    try {
        const response = await fetch('/api/auth/user/', {
            method: 'GET',
            credentials: 'include',
        });
        return response.json();
    } catch (error) {
        console.error('Error:', error);
    }
}

async function fetchProfile() {
    let lol = await getProfile();

    if (lol.detail == "Unauthenticated") {
        navigate('#welcome');
    } else {
        navigate('#newhome');
    }
}

// Navigation handler function
function handleNavigation(hash) {
    const route = routes[hash];
    if (route) {
        document.body.innerHTML = route.template;
        route.load();
    } else {
        // Handle 404 or redirect to default route
        const defaultRoute = routes['#welcome'];
        document.body.innerHTML = defaultRoute.template;
        defaultRoute.load();
    }
}

// Navigation function
function navigate(hash) {
    history.pushState({ hash }, '', hash);
    handleNavigation(hash);
}

// Event listeners for navigation
window.addEventListener('hashchange', () => {
    const hash = window.location.hash || '#welcome';
    handleNavigation(hash);
});

window.addEventListener('popstate', (event) => {
    const hash = window.location.hash || '#welcome';
    handleNavigation(hash);
});

// Initialize the application
fetchProfile();

// Navigation functions
window.select_games = () => navigate('#select_game');
window.go_to_select_game = () => navigate('#select_game');
window.go_to_tournament = () => navigate('#tournament');
window.go_to_tournament_end = () => navigate('#tournament_end');
window.go_to_register = () => navigate('#register');
window.go_to_login = () => navigate('#login');
window.go_to_settings = () => navigate('#sittings');
window.go_to_profile = () => navigate('#profile');
window.go_to_chat = () => navigate('#chat');
window.play_local = () => navigate('#local_game');
window.play_online = () => navigate('#online_game');
window.go_to_newhome = () => navigate('#newhome');
window.go_welcome = () => navigate('#welcome');
window.go_tfa = () => navigate('#tfa');

// Authentication functions
window.verify_tfa = function() {
    let email = document.getElementById('email').value;
    let code = document.getElementById('password').value;
    fetch('/api/auth/tfalogin/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            code: code
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("data", data);
        document.cookie = `access=${data.access}; path=/`;
        document.cookie = `refresh=${data.refresh}; path=/`;
        document.cookie = `username=${data.username}; path=/`;
        navigate('#newhome');
    })
}

window.login = function() {
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let button = document.querySelector('.loginx');
    button.innerHTML = 'wait...';
    button.disabled = true;

    fetch('/api/auth/login/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(response => {
        button.innerHTML = 'login';
        button.disabled = false;
        if (response.status == 225) {
            navigate('#tfa');
        } else if(response.status == 200) {
            console.log("logged in========>");
        } else {
            console.log("not logged in========>");
            document.body.querySelector('.error').innerHTML = `<span style="color: red;">Invalid email or password</span>`;
            throw new Error('not logged in');
        }
        return response.json()
    })
    .then(data => {
        if (data.message != "two_factor_auth") {
            document.cookie = `access=${data.access}; path=/`;
            document.cookie = `refresh=${data.refresh}; path=/`;
            document.cookie = `username=${data.username}; path=/`;
            navigate('#newhome');
        }
    })
    .catch(error => console.error('Error:', error));
}

// Tournament functions
window.create = function() {
    let id = document.getElementById('create');
    let username = document.getElementById('usename').value;
    if (id && username != "" && username != "username") {
        console.log(id.value);
        localStorage.setItem(`player${id.value}`, username);
        id.value = parseInt(id.value) + 1;
        
        if (id.value == 5) {
            luanch_tournament('1player1', '2player2');
        }
    }
}

window.luanch_tournament = function(player1, player2) {
    console.log("luanch tournament");
    document.body.innerHTML = `<game-local></game-local>`;
    load_tournament_game();
}

// Two-factor authentication function
window.tfa = function() {
    fetch('/api/auth/activate_tow_factor/logx/', {
        method: 'GET',
        credentials: 'include',
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
}

// External navigation
window.intra = function() {
    window.location.href = "/intra/";
}
