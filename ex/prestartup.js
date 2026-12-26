let homepage = "https://isaacio33.github.io/auto-start-page";
let searchURL = "https://search.brave.com/search?q=";
let version = "1.3.13.25";
let updateAddress = true;
let lastClosedTab = "unset";
let browsingHistory = "";
let incognito = false;
let showBottomTitle = false;
let updateHistory = true;
let lastUpdatedHistory = "";
let browserConsoleLog = "";
let tabs = [];
let workingFaviconUrls = [];
let unWorkingFaviconUrls = [];
let updateBookmarks = true;


let inspectShortcut = "Control+J";

if (navigator.platform.includes("Linux")){
    inspectShortcut = "Control+Shift+I";
}


let menuHTML = `
<button onclick="newTab(homepage)"><span>New Tab</span> <span>Control+T</span></button>
<button onclick="newTab(lastClosedTab);"><span>Reopen closed tab</span> <span>Control+shift+T</span></button>
<hr>
<button onclick="toggleHistory(); document.getElementById('history').querySelector('.miniTab').click()">History</button>
<button onclick="toggleHistory(); document.getElementById('history').querySelectorAll('.miniTab')[1].click()">Bookmarks</button>
<hr>
<button onclick="addNewBookmark()">Bookmark this page</button>
<button onclick="document.querySelector('.activeWebview').print()"><span>Print this page</span> <span>Control+P</span></button>
<button onclick="readingMode()">Toggle Reading Mode</button>
<hr>
<button onclick="toggleSettings()"><span>Settings</span> <span>Control+comma</span></button>
<hr>
<button onclick="newTab('view-source:'+document.querySelector('.activeWebview').getURL())"><span>View Page Source</span> <span>Control+U</span></button>
<button onclick="document.querySelector('.activeWebview').openDevTools()"><span>Inspect</span> <span>${inspectShortcut}</span></button>
`;




let defaultBookmarks = `
<br><br><a class="bookmark" onclick="newTab('https://google.com')"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png" alt=""> Google</a>
<br><br><a class="bookmark" onclick="newTab('https://bing.com')"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Bing_Logo.svg/120px-Bing_Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20220926222624" alt=""> Bing</a>
<br><br><a class="bookmark" onclick="newTab('https://farleyengineeredsolutions.org/')"><img src="https://farleyengineeredsolutions.org/pyramid-sphinx-fes-logo-15-fes.jpg" alt=""> FES</a>
<br><br><a class="bookmark" onclick="newTab('https://gmail.com')"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Gmail_icon_%282026%29.svg/120px-Gmail_icon_%282026%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt=""> Gmail</a>
<br><br><a class="bookmark" onclick="newTab('https://mail.yahoo.com')"><img src="https://play-lh.googleusercontent.com/qWWpxNSBSTXvDgbnAMpBQEI8QmWXuE8lEhFSxoeBCEoKedY2g2K8-3b0mgxC5M0Xos_BYNfzZJefdlc9q1eZbw=w240-h480-rw" alt=""> Yahoo Mail</a>
<br><br><a class="bookmark" onclick="newTab('https://outlook.live.com/mail/')"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Microsoft_Outlook_Icon_%282025%E2%80%93present%29.svg/250px-Microsoft_Outlook_Icon_%282025%E2%80%93present%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt=""> Outlook Mail</a>
<br><br><a class="bookmark" onclick="newTab('https://amazon.com')"><img src="https://assets.aboutamazon.com/dims4/default/8bc99b1/2147483647/strip/true/crop/6110x2047+0+0/resize/645x216!/format/webp/quality/90/?url=https%3A%2F%2Fassets.aboutamazon.com%2F2e%2Fd7%2Fac71f1f344c39f8949f48fc89e71%2Famazon-logo-squid-ink-smile-orange.png" alt=""> Amazon</a>
`;

let bookmarks = defaultBookmarks;

let welcomePageCode = `
<!DOCTYPE html>
<html>
<head>
<title>Welcome!</title>
</head>
<body style="text-align:center; font-family:system-ui, verdana, sans-serif; background-image:url(https://cdn.pixabay.com/photo/2012/06/08/06/19/clouds-49520_1280.jpg); background-size:100vw 100vh;">
<h1>Welcome to AutoBrowser</h1>
<img src="https://isaacio33.github.io/images/2026_10_27_0j9_Kleki.png" alt="Desktop running AutoBrowser" height="200">
<h3>Open Settings by clicking the gear icon in the sidebar to customize AutoBrowser.</h3>
</body>
</html>
`;


let openLastOpenTabs = true;
let toUpdate = false;

let userAgentPlatform = navigator.platform;

if (userAgentPlatform.includes("Win")){
    userAgentPlatform = "Windows NT 10.0; Win64; x64";
}

let useragent = `Mozilla/5.0 (${userAgentPlatform}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.8127.18 AutoBrowser/${version} Safari/537.36`;
let updateTabsAlreadyRunning = false;


let formCode = `
<div>
<h3>Sign In:</h3>
<input placeholder="Enter Username..." style="width:80%;"><br>
<input placeholder="Enter Password..." type="password" style="width:80%;">
<button onclick="let element = this.previousElementSibling; if (element.type == 'text'){ element.type = 'password'; this.innerHTML=\`<i class='fa-solid fa-eye'></i>\` } else { element.type = 'text'; this.innerHTML=\`<i class='fa-solid fa-eye-slash'></i>\` }"><i class="fa-solid fa-eye"></i></button>
<br>
<button onclick="login(this.parentElement.querySelector('input').value, this.parentElement.querySelectorAll('input')[1].value)">Sign In</button>
<p>Don't have an Account yet? Sign up below</p>
</div>

<br>

<div>
<h3>Sign up:</h3>
<input placeholder="Enter Username..." style="width:80%;"><br>
<input placeholder="Enter Password..." type="password" style="width:80%;">
<button onclick="let element = this.previousElementSibling; if (element.type == 'text'){ element.type = 'password'; this.innerHTML=\`<i class='fa-solid fa-eye'></i>\` } else { element.type = 'text'; this.innerHTML=\`<i class='fa-solid fa-eye-slash'></i>\` }"><i class="fa-solid fa-eye"></i></button>
<br>
<button onclick="signup(this.parentElement.querySelector('input').value, this.parentElement.querySelectorAll('input')[1].value)">Sign up</button>
<p>All data <sup>besides your username</sup> is encrypted!</p>
</div>

<br>
`;

if (localStorage.getItem("username")){
	formCode = "<h3>Welcome back, "+localStorage.getItem("username")+"!</h3><br>";
}




let whatsnew = `
<!DOCTYPE html>
<html>
<head>
<title>Whats new?</title>
<style>
body {
text-align:center;
font-family:system-ui, verdana, sans-serif;
background-image:url(https://cdn.pixabay.com/photo/2020/02/15/14/33/network-4851119_1280.jpg);
background-size:100vw 100vh;
}

h3 {
	background-color:white;
	padding:5px;
	border-radius:10px;
}

h1 {
	padding:13px;
	background-image:linear-gradient(45deg, white, lightgray);
}

pre {
	text-align:left;
	padding:5px;
	background-image:linear-gradient(45deg, white, lightgray);
}

</style>
</head>
<body>
<h1>Whats new in AutoBrowser v${version}?</h1>
<div style="display:flex; align-items:center; justify-content:space-around;">
<h3>Orginazed AutoID</h3>
<h3>A New Forum</h3>
<h3>Cleaned up code and bug fixes... (Like always)</h3>
</div>
<pre> <!-- Use "-" if it changes something. "*" if it fixes something and "+" if it adds something. -->
 - Reordered 2 buttons in the sidebar. (IsaacIo33)
 - Orginazed AutoID. (IsaacIo33)
 * Fixed a bug where when you Use page translation then reload the homepage it doesn't get new content (On a tab). (IsaacIo33)
 * Fixed a bug where when you add a page that you previously used page translation on to a mini sidebar browser it doesn't get new content. (IsaacIo33)
 * Fixed a potential Speed issue. (IsaacIo33)
 - Made the window action buttons more user intuitive (vikenaitProductions)
 - Updated the hover style of addons on the Addons store. (IsaacIo33)
 + Introducing the new Forum! (IsaacIo33)
 * Fixed a bug where when the window was maximized when AutoBrowser started the restore window feature would malfunction. (IsaacIo33)
 - Redesigned the Password visibility buttons. (IsaacIo33)
 - Fixed a bug where when you open a local file that isn't of type HTML it would display Tab [id] in the title. (Now it displays the file path) (IsaacIo33)
 - Redesigned the Whats new page. (IsaacIo33)
 - Changed the default window size. (IsaacIo33)
 - Replaced the Annoucements link with a Forum Link. (IsaacIo33)
 * Fixed a small layout issue that formed during Development. (IsaacIo33)
 * Removed extra line breaks in the Tools Sidebar page. (IsaacIo33)
 - Slightly changed the border radius of Sidebar page buttons. (IsaacIo33)
 </pre>
</body>
</html>
 `;


let menuInTransition = false;

let credits = `

<h1>Credits</h1>

<ul>
<li>IsaacIo33 - Creator/Maintainer - https://github.com/IsaacIo33/</li>
<li>vikenaitProductions - Maintainer - https://github.com/vikenaitProductions/</li>
</ul>
`;



function save(toSave){
    if (toSave == "tabs" && toUpdate){
           if (localStorage.getItem("tabs") || localStorage.getItem("tabs") == ""){
    let urls = [];

    let allWebviews = document.querySelectorAll(".webview");

    for (let i = 0; i < allWebviews.length; i++) {
        let element = allWebviews[i];
        urls.push(element.getURL()+"^^^"+tabs[i].root);
    }


    if (localStorage.getItem("tabs") !== urls.join("%%%")){
    localStorage.setItem("tabs", urls.join("%%%"));
    }

   }
    } else if (toSave == "data"){
    if (localStorage.getItem("data") !== `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    }
    } else if (toSave == "miniSidebarBrowsers"){
        
   if (localStorage.getItem("sidebarPages") || localStorage.getItem("sidebarPages") == ""){
    let urls = [];

    let allSidebarWebviews = document.querySelectorAll(".miniSidebarBrowserWebviewContainer");

    for (let i = allSidebarWebviews.length - 1; i >= 0; i--) {
        let element = allSidebarWebviews[i].querySelector("webview");
        urls.push(element.getURL());
    }


    if (localStorage.getItem("sidebarPages") !== urls.join("%%%")){
    localStorage.setItem("sidebarPages", urls.join("%%%"));
    }

   }
    } else if (toSave == "data-reset"){
        for (let i = 0; i < document.querySelector("#dataResetCheckboxParent").querySelectorAll("input").length; i++) {
            let element = document.querySelector("#dataResetCheckboxParent").querySelectorAll("input")[i];
            if (element.checked){
                localStorage.removeItem(element.name);
            }
        }
        window.location.reload();
    }
}

