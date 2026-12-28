let homepage = "https://isaacio33.github.io/auto-start-page";
let searchURL = "https://search.brave.com/search?q=";
let version = "1.3.13.27";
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


let inspectShortcut = "Control+J";

if (navigator.platform.includes("Linux")){
    inspectShortcut = "Control+Shift+I";
}


let idLoggedInCode = "";

if (localStorage.getItem("username")){
	idLoggedInCode = `
	<div style="display:flex; align-items:center; justify-content:space-around; width:100%;">
	<img src="${localStorage.getItem("profilepicture")}" alt="Profile Picture" height="50">
	<p>${localStorage.getItem("username")}</p>
	<button onclick="signup(localStorage.getItem('username'), localStorage.getItem('pw'))" class='loggedInOnlyDisplay' style="width:35px; padding:10px;" title="Upload Data to AutoID"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cloud-upload" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M4.406 1.342A5.53 5.53 0 0 1 8 0c2.69 0 4.923 2 5.166 4.579C14.758 4.804 16 6.137 16 7.773 16 9.569 14.502 11 12.687 11H10a.5.5 0 0 1 0-1h2.688C13.979 10 15 8.988 15 7.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 2.825 10.328 1 8 1a4.53 4.53 0 0 0-2.941 1.1c-.757.652-1.153 1.438-1.153 2.055v.448l-.445.049C2.064 4.805 1 5.952 1 7.318 1 8.785 2.23 10 3.781 10H6a.5.5 0 0 1 0 1H3.781C1.708 11 0 9.366 0 7.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"/>
  <path fill-rule="evenodd" d="M7.646 4.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V14.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708z"/>
</svg></button>
	<button onclick="login(localStorage.getItem('username'), localStorage.getItem('pw'))" class='loggedInOnlyDisplay' style="width:35px; padding:10px;" title="Download Data from AutoID"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cloud-download" viewBox="0 0 16 16">
  <path d="M4.406 1.342A5.53 5.53 0 0 1 8 0c2.69 0 4.923 2 5.166 4.579C14.758 4.804 16 6.137 16 7.773 16 9.569 14.502 11 12.687 11H10a.5.5 0 0 1 0-1h2.688C13.979 10 15 8.988 15 7.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 2.825 10.328 1 8 1a4.53 4.53 0 0 0-2.941 1.1c-.757.652-1.153 1.438-1.153 2.055v.448l-.445.049C2.064 4.805 1 5.952 1 7.318 1 8.785 2.23 10 3.781 10H6a.5.5 0 0 1 0 1H3.781C1.708 11 0 9.366 0 7.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"/>
  <path d="M7.646 15.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 14.293V5.5a.5.5 0 0 0-1 0v8.793l-2.146-2.147a.5.5 0 0 0-.708.708z"/>
</svg></button>
	</div>
	<button onclick="toggleHistory(); setTimeout(() => { document.getElementById('history').querySelectorAll('.miniTab')[4].click(); }, 80);">Account Settings</button>
	<button onclick="logout()">Log Out</button>
	<hr>
	`;
}

let menuHTML = `
${idLoggedInCode}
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
<br><br><a class="bookmark" onclick="newTab('https://ioposts.farleyengineeredsolutions.com/auto/forum/')"><img src="https://cdn.pixabay.com/photo/2024/08/09/14/40/conversation-8957426_1280.png" alt="">AutoBrowser Forum</a>
`;

let bookmarks = defaultBookmarks;

let welcomePageCode = `
<!DOCTYPE html>
<html>
<head>
<title>Welcome!</title>
</head>
<body style="text-align:center; font-family:system-ui, verdana, sans-serif; background-image:url(https://cdn.pixabay.com/photo/2012/06/08/06/19/clouds-49520_1280.jpg); background-size:100vw 100vh;">
<div id="step1">
<h1>Welcome to AutoBrowser</h1>
<img src="https://isaacio33.github.io/images/2026_10_27_0j9_Kleki.png" alt="Desktop running AutoBrowser" height="200">
<h3>Open Settings by clicking the gear icon in the sidebar to customize AutoBrowser.</h3>
<button onclick='document.querySelector("#step1").style.display="none"; document.querySelector("#step2").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">Next</button>
</div>
<div id="step2" style="display:none;">
<h1>Welcome to AutoBrowser: Set up AutoID</h1>
<img src='https://cdn.pixabay.com/photo/2020/04/04/03/42/space-5000696_1280.png' alt='Computer Space rocket' height='120'>
<p>It is Suggested that you create an AutoID Account on the tab labeled "Optional Step" (When finished go back on this tab after AutoBrowser relaunchs. (If this tab is still visible)).</p>
<p>If you already have an Account simply log in on the tab.</p>
<button onclick='document.querySelector("#step2").style.display="none"; document.querySelector("#step1").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">Pre</button>
<button onclick='document.querySelector("#step2").style.display="none"; document.querySelector("#step3").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">I'm Done</button>
<button onclick='document.querySelector("#step2").style.display="none"; document.querySelector("#step3").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">Skip</button>
</div>
<div id="step3" style="display:none;">
<h1>For more Information:</h1>
<p>You can read the wiki at https://github.com/IsaacIo33/AutoBrowser/wiki. It may be a little outdated but it would still have some useful information.</p>
<button onclick='document.querySelector("#step3").style.display="none"; document.querySelector("#step2").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">Pre</button>
<button onclick='document.querySelector("#step3").style.display="none"; document.querySelector("#step4").style.display="block";' style="background-color:white; padding:5px; border:none; margin:2px; border-radius:5px;">Next</button>
</div>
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
<input placeholder="Enter Username..." style="width:86%;"><br>
<input placeholder="Enter Password..." type="password" style="width:80%;">
<button onclick="let element = this.previousElementSibling; if (element.type == 'text'){ element.type = 'password'; this.innerHTML=\`<i class='fa-solid fa-eye'></i>\` } else { element.type = 'text'; this.innerHTML=\`<i class='fa-solid fa-eye-slash'></i>\` }"><i class="fa-solid fa-eye"></i></button>
<br>
<button onclick="login(this.parentElement.querySelector('input').value, this.parentElement.querySelectorAll('input')[1].value)">Sign In</button>
<p>Don't have an Account yet? Sign up below</p>
</div>

<br>

<div>
<h3>Sign up:</h3>
<input placeholder="Enter Username..." style="width:86%;"><br>
<input placeholder="Enter Password..." type="password" style="width:80%;">
<button onclick="let element = this.previousElementSibling; if (element.type == 'text'){ element.type = 'password'; this.innerHTML=\`<i class='fa-solid fa-eye'></i>\` } else { element.type = 'text'; this.innerHTML=\`<i class='fa-solid fa-eye-slash'></i>\` }"><i class="fa-solid fa-eye"></i></button>
<br>
<button onclick="signup(this.parentElement.querySelector('input').value, this.parentElement.querySelectorAll('input')[1].value)">Sign up</button>
<p>All data <sup>besides your username</sup> is encrypted!</p>
</div>

<br>
`;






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
<h3>Improvements with Translation</h3>
<h3>Small Improvements</h3>
<h3>Cleaned up code and bug fixes... (Like always)</h3>
</div>
<pre> <!-- Use "-" if it changes something. "*" if it fixes or removes something and "+" if it adds something. -->
 - Now when you open Bookmarks on the homepage it opens in the same tab instead of a new tab. (IsaacIo33)
 * Fixed a bug where the address bar didn't work on div tabs. (IsaacIo33)
 - Made username inputs in AutoID have a slightly bigger width. (IsaacIo33)
 - Translated more content. (IsaacIo33, vikenaitProductions)
 - Slightly Changed the position and border radius of the menu. (IsaacIo33)
 * Removed a useless CSS property. (IsaacIo33)
 + Introducing the new AutoID in Menu feature. (IsaacIo33)
 - Updated which Icon is used in the Maximize button. (IsaacIo33)
 + Added a Search for current Selection button to Notes. (IsaacIo33)
 - Now the Address bar includes your Default Search Engine in the placeholder. (IsaacIo33)
 - Redesigned Tab Groups. (IsaacIo33)
 - Now Tabs have a tooltip of the page's full title. (IsaacIo33)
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

let addons = [
{
	name: "Calculator",
	type: "Tool",
	url: "https://isaacio.farleyengineeredsolutions.org/browser/calc.html",
	icon: "https://cdn.pixabay.com/photo/2020/03/10/17/09/calculator-4919597_1280.png"
},
{
	name: "FLG",
	type: "Generator",
	url: "https://flg.farleyengineeredsolutions.org/",
	icon: "https://flg.farleyengineeredsolutions.org/icon.png"
},
{
	name: "TinyCiv",
	type: "Game",
	url: "https://joseph2.farleyengineeredsolutions.org/tinyciv/",
	icon: "https://joseph2.farleyengineeredsolutions.org/tinyciv/images/chest.png"
},
{
	name: "Wikipedia",
	type: "Website",
	url: "https://www.wikipedia.org/",
	icon: "https://www.wikipedia.org/static/apple-touch/wikipedia.png"
},
{
	name: "Pine Tools",
	type: "Tools",
	url: "https://pinetools.com/",
	icon: "https://pinetools.com/files/favicon.ico"
},
{
	name: "Wiktionary",
	type: "Website",
	url: "https://en.wiktionary.org/wiki/Wiktionary:Main_Page",
	icon: "https://en.wiktionary.org/static/images/icons/enwiktionary.svg"
},
{
	name: "Dungeon Game",
	type: "Game",
	url: "https://joseph2.farleyengineeredsolutions.org/ofekalModschek/dungeonGame.html",
	icon: "https://joseph2.farleyengineeredsolutions.org/ofekalModschek/images/dungeonGameBeartrap.png"
},
{
	name: "Civilization",
	type: "Game",
	url: "https://joseph2.farleyengineeredsolutions.org/civ/",
	icon: "https://joseph2.farleyengineeredsolutions.org/civ/images/tiles/grass.png"
}
];


let addonsAddonSectionCode = "";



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


function openAddonsStore(){

for (let i = 0; i < addons.length; i++){
	let element = addons[i];
	addonsAddonSectionCode += `
    <span class="addon" onclick="newSidebarPage(\`${element.url}\`)">
      <img src="${element.icon}" alt="Image">
      <h3>${element.name}</h3>
      <p>${element.type}</p>
    </span>
	`;
}

newDivTab("about:addons", "Addons Store", `<div style="width:100%; flex-direction:column; background-color:var(--theme);"><h3>Welcome to the Addons store! Click one of the following to install it as an addon:</h3>${addonsAddonSectionCode}</div>`, null, "https://cdn.pixabay.com/photo/2021/05/04/17/53/right-6229287_1280.png");
}

function getSearchEngineName(){
 let sName = searchURL.split("?")[0].split("/")[2];

                if (sName == "search.brave.com"){
                    sName = "Brave";
                } else if (sName == "google.com"){
                    if (searchURL.includes("?udm=14")){
                    sName = "Google UDM14";
                    } else {
                        sName = "Google";
                    }
                } else if (sName == "search.yahoo.com"){
                    sName = "Yahoo!";
                } else if (sName == "bing.com"){
                    sName = "Bing";
                } else if (sName == "www.mojeek.com" || sName == "mojeek.com"){
                    sName = "Mojeek";
                } else if (sName == "start.duckduckgo.com"){
                    sName = "DuckDuckGo";
                } else if (sName == "noai.duckduckgo.com"){
                    sName = "No-AI DuckDuckGo";
                } else if (sName == "yandex.com"){
                    sName = "Yandex";
                }
				
		return sName;
}
