let homepage = "https://isaacio33.github.io/auto-start-page";
let searchURL = "https://search.brave.com/search?q=";
let version = "1.1.10.11";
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
let bookmarks = "";
let openLastOpenTabs = true;
if (localStorage.getItem("openLastOpenTabs") === "false"){
    openLastOpenTabs = false;
} else if (localStorage.getItem("openLastOpenTabs") === "true"){
    openLastOpenTabs = true;
}
let useragent = `Mozilla/5.0 (${navigator.platform}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.8127.18 AutoBrowser/${version} Safari/537.36`;


let whatsnew = `

 -- Fixed some bugs. (IsaacIo33)
 -- Fixed some bugs that formed during Development. (IsaacIo33)
 -- Added tabs to Developer Tools, Settings and Records. (IsaacIo33)
 -- Updated User Agent to list the same OS that the user is using. (IsaacIo33)
 -- Now when you select the address bar it has a blue border. (IsaacIo33)
 -- Addons from the Addon page now install instantly. (IsaacIo33)
 -- Added the Tabs Section to Records which lets you search for Tabs. (IsaacIo33)
 -- Renamed the Tab Group Sidebar Page to the Tools section and updated the icon for it. (IsaacIo33)
 -- Added the Find In Page feature to Tools. (IsaacIo33)
 -- Added tabs to the Tools Sidebar page. (IsaacIo33)
 -- Added the Ctrl+F Keyboard shortcut. (IsaacIo33)
 -- Moved Volume and Zoom control to Tools. (IsaacIo33)
 -- Redesigned the Theme Color Picker and it now uses a libary. (IsaacIo33)
 `;

let credits = `

<h1>Credits</h1>

<ul>
<li>IsaacIo33 - Creator/Maintainer - https://github.com/IsaacIo33/</li>
<li>vikenaitProductions - Maintainer - https://github.com/vikenaitProductions/</li>
</ul>

`;

// This function is executed on startup:

function startup(){

    if (localStorage.getItem("data")){

        document.documentElement.style.setProperty('--theme', localStorage.getItem("data").split("%%%")[0]);
    }

// let startupLastOpenedTabsOption = "";

// if (openLastOpenTabs){
//     startupLastOpenedTabsOption = "checked";
// }

// // alert(startupLastOpenedTabsOption);

if (localStorage.getItem("noteData") == null){
localStorage.setItem("noteData", "");
}


if (localStorage.getItem("bookmarks")){
    bookmarks = localStorage.getItem("bookmarks");
}


let newScript = document.createElement("script");
newScript.type="module";
newScript.src="https://cdn.skypack.dev/vanilla-colorful";
document.head.appendChild(newScript);

// <script type="module" src="https://cdn.skypack.dev/vanilla-colorful"></script>


let newContainerEl = document.createElement("div");
newContainerEl.innerHTML=`




<div id="sidebar">
<h1 onclick="document.querySelector('.activeWebview').reload()" id="reloadBtn"><i class="fa-solid fa-rotate-right"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').loadURL(homepage)" class="hidden" id="homeBtn"><i class="fa-regular fa-house"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goBack()" id="goBack" class="hidden"><i class="fa-solid fa-angle-left"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goForward()" id="goForward" class="hidden"><i class="fa-solid fa-angle-right"></i></h1>
<h1 onclick="toggleSettings();" id="settingsBtn"><i class="fa-solid fa-gear"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').print()" id="printOpenBtn" class="hidden"><i class="fa-solid fa-print"></i></h1>
<h1 onclick="readingMode()" id="readOpenBtn"><i class="fa-solid fa-book-open"></i></h1>
<h1 onclick="toggleDevTools()" id="devToolsOpenBtn"><i class="fa-solid fa-code"></i></h1>
<h1 onclick="toggleHistory()" id="historyOpenBtn"><i class="fa-solid fa-database"></i></h1>
<h1 onclick="window.location.reload()" id="updateBtn" class="hidden"><i class="fa-solid fa-cloud-arrow-down"></i></h1>
<h1 onclick="toggleNewTabGroup()" id="newTabGroupBtn"><i class="fa-solid fa-screwdriver-wrench"></i></h1>
<h1 onclick='addNewBookmark()'><i class="fa-regular fa-star"></i></h1>
<h1 onclick="newSidebarPage(document.querySelector('.activeWebview').getURL())"><i class="fa-regular fa-square-plus"></i></h1>
</div>


<div class="sidebarApp hidden" id="settings">

<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">Customize</div>
<div class="miniTab">Config</div>
<div class="miniTab">Data</div>
<div class="miniTab">Startup</div>
<div class="miniTab">Tabs/Sidebar</div>
<div class="miniTab">Help</div>
</div>

<div class="miniContent">
<br><br>


<fieldset>
<legend><p>Theme Color:</p></legend>


<hex-color-picker color="${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}" style="margin-left:32%;"></hex-color-picker>
<button onclick="document.querySelector('hex-color-picker').color='#d3d3d3'; document.documentElement.style.setProperty('--theme', '#d3d3d3')">Reset</button>
<!--
<div style="display:flex; align-items:center; justify-content:center;" class="selectOptionContainer">
<div class="selectOption selectOptionElone" style="background-color:lightgray;" onclick="document.documentElement.style.setProperty('--theme', 'lightgray');"></div>
<div class="selectOption" style="background-color:red;" onclick="document.documentElement.style.setProperty('--theme', 'red');"></div>
<div class="selectOption" style="background-color:gold;" onclick="document.documentElement.style.setProperty('--theme', 'gold');"></div>
<div class="selectOption" style="background-color:#fec04b;" onclick="document.documentElement.style.setProperty('--theme', '#fec04b');"></div>
<div class="selectOption" style="background-color:#FCF092;" onclick="document.documentElement.style.setProperty('--theme', '#FCF092');"></div>
<div class="selectOption" style="background-color:green;" onclick="document.documentElement.style.setProperty('--theme', 'green');"></div>
<div class="selectOption" style="background-color:#33FF7A;" onclick="document.documentElement.style.setProperty('--theme', '#33FF7A');"></div>
<div class="selectOption" style="background-color:cyan;" onclick="document.documentElement.style.setProperty('--theme', 'cyan');"></div>
<div class="selectOption" style="background-color:lightblue;" onclick="document.documentElement.style.setProperty('--theme', 'lightblue');"></div>
<div class="selectOption" style="background-color:blue;" onclick="document.documentElement.style.setProperty('--theme', 'blue');"></div>
<div class="selectOption" style="background-color:teal;" onclick="document.documentElement.style.setProperty('--theme', 'teal');"></div>
<div class="selectOption" style="background-color:pink;" onclick="document.documentElement.style.setProperty('--theme', 'pink');"></div>
<div class="selectOption" style="background-color:#FFA18F;" onclick="document.documentElement.style.setProperty('--theme', '#FFA18F');"></div>
<div class="selectOption" style="background-color:#8D1FCC;" onclick="document.documentElement.style.setProperty('--theme', '#8D1FCC');"></div>
<div class="selectOption selectOptionElend" style="background-color:purple;" onclick="document.documentElement.style.setProperty('--theme', 'purple');"></div>
</div>
-->
<br>
<span>Custom RGB/HEX Color: </span><input onchange="document.documentElement.style.setProperty('--theme', this.value);" type="color">

</fieldset>

<br>

<fieldset>
<legend><p>Website Customize Settings:</p></legend>

<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.8078.74 Mobile Safari/537.36'); document.querySelector('.activeWebview').reload()">Mobile Mode</button>
<button onclick="document.querySelector('.activeWebview').executeJavaScript('document.body.style.filter=\`grayscale(1)\`;')">Grayscale</button>

</fieldset>




</div>

<div class="miniContent">
<br><br>


<fieldset>

<legend><p>Homepage: (Include https://)</p></legend>
<input onchange="homepage = this.value" type="text" value="${homepage}" style="width:80%;" id="homepageInput">

</fieldset>

<br>

<fieldset>
<legend><p>Search Engine:</p></legend>
<select onchange="searchURL = this.value">
<option value="https://search.brave.com/search?q=">Brave</option>
<option value="https://google.com/search?udm=14&q=">Google No-AI</option>
<option value="https://google.com/search?q=">Google</option>
<option value="https://bing.com/search?q=">Bing</option>
<option value="https://search.yahoo.com/search?p=">Yahoo!</option>
<option value="https://www.mojeek.com/search?q=">Mojeek</option>
<option value="https://start.duckduckgo.com/?q=">DuckDuckGo</option>
<option value="https://noai.duckduckgo.com/?ia=web&origin=funnel_home_website&t=h_&q=">DuckDuckGo No-AI</option>
</select>

<p>Custom Search Engine: (Include https://)</p>
<input onchange="searchURL = this.value" type="text" placeholder="Enter Search URL with query at end" style="width:80%;" id="customSearchEngineInput">



</fieldset>


</div>


<div class="miniContent">
<br><br>


<fieldset>
<legend><p>Data Reset</p></legend>
<button onclick="localStorage.clear(); window.location.reload()">Reset ALL Data to default</button><br>
<button onclick="localStorage.removeItem('data'); window.location.reload()">Reset Settings and History Data to default</button><br>
<button onclick="localStorage.removeItem('sidebarPages'); window.location.reload()">Reset Mini Sidebar Browser Data to default</button><br>
<button onclick="localStorage.removeItem('tabs'); window.location.reload()">Reset Tab Data to default</button><br>
<button onclick="localStorage.removeItem('noteData'); window.location.reload()">Reset Note Data to Default</button><br>
<button onclick="localStorage.removeItem('bookmarks'); window.location.reload()">Reset Bookmark Data to Default</button><br>
<button onclick="localStorage.removeItem('openLastOpenTabs'); window.location.reload()">Reset Open Last Open Tabs checkbox Data to Default</button>
</fieldset>


</div>

<div class="miniContent">
<br><br>


<fieldset>
<legend><p>On Startup</p></legend>
<span>
<input type="checkbox" onclick="openLastOpenTabs = this.checked; localStorage.setItem('openLastOpenTabs', this.checked)" id="openLastOpenTabsCheckBox">
Open last opened Tabs
</span>
</fieldset>

</div>




<div class="miniContent">
<br><br>


<fieldset>
<legend><p>Tabs and Sidebar:</p></legend>
<button onclick="if (lastClosedTab !== 'unset'){ newTab(lastClosedTab); }">Restore last closed tab</button><br>
<button onclick="document.getElementById('homeBtn').classList.toggle('hidden')">Toggle Home Button</button><br>
<button onclick="showBottomTitle = !showBottomTitle">Toggle Title Previews</button><br>
<hr>
<button onclick="document.getElementById('historyOpenBtn').classList.toggle('hidden')">Toggle History Button</button><br>
<button onclick="document.getElementById('readOpenBtn').classList.toggle('hidden')">Toggle Reading Mode Button</button><br>
<button onclick="document.getElementById('printOpenBtn').classList.toggle('hidden')">Toggle Print Button</button><br>
<button onclick="document.getElementById('devToolsOpenBtn').classList.toggle('hidden')">Toggle Developer Tools Button</button><br>
<hr>
<button onclick="document.querySelector('.activeWebview').print()">Print current Page</button><br>
<button onclick="setCurrentTabAsProtected()">Change current Tab to be Protected</button><br>
<button onclick="setAllAsProtected()">Change all Tabs to be Protected</button><br>
<button onclick="closeAllTabs()">Close all Tabs</button>

</fieldset>



</div>




<div class="miniContent">
<br><br>


<fieldset>

<legend><p>About:</p></legend>
<div style="display:flex; align-items:center: text-align:center; justify-content:space-around;">
<img src="images/icon.png" alt="A" height="50">
<p>AutoBrowser ${version}</p>
</div>
<button onclick="newTab('http://ioposts.farleyengineeredsolutions.com/auto/releases.html')">Releases</button>
<button onclick="newTab('http://ioposts.farleyengineeredsolutions.com/auto/')">Website</button>
<button onclick="notify(whatsnew, 3000, 'calc(100vh - 305px)', '300px', true)">Whats New</button>
<button onclick="notify(credits, 5000, '400px', null, true)">Credits</button>
<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/')">Repo</button>
<button onclick="newTab('https://isaacio33.github.io/auto-start-page/addons.html')">Addons</button>
<button onclick="checkForUpdates()">Check for Updates</button>


</fieldset>

<br>

<fieldset>

<legend><p>Support:</p></legend>

<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/wiki')">Wiki</button>
<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/discussions/categories/announcements')">Announcements</button>


</fieldset>



</div>




</div>








</div>


<div class="sidebarApp hidden" id="devTools">
<!-- <h1>Developer Tools</h1> -->

<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">Standard</div>
<div class="miniTab">Console</div>
<div class="miniTab">Code</div>
<div class="miniTab">U/A</div>
<div class="miniTab">Security</div>
</div>
<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>

<button onclick="document.querySelector('.activeWebview').openDevTools()">Standard Chrome Developer tools</button><br>
<button onclick="newTab('view-source:'+document.querySelector('.activeWebview').getURL())">View Page Source Code</button><br>
<button onclick="document.querySelector('.activeWebview').reloadIgnoringCache()">Reload ignoring Cache</button><br><br>


</div>

<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>

<p>Full Browser Session Console log:</p>
<button onclick="browserConsoleLog = ''">Clear</button>
<p id="browserConsoleLog"></p>


</div>

<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>

<p>Multi-line JavaScript runner: (Runs on active webview)</p>
<textarea onchange="document.querySelector('.activeWebview').executeJavaScript(this.value)" placeholder="Enter JavaScript code..." style="height:200px; width:300px;"></textarea>

<br>

<p>Multi-line CSS inserter: (Runs on active webview)</p>
<textarea onchange="document.querySelector('.activeWebview').executeJavaScript('if (!newStyle){ let newStyle = document.createElement(\`style\`); } else { newStyle = document.createElement(\`style\`); }  newStyle.textContent=\`'+this.value+'\`; document.body.appendChild(newStyle);')" placeholder="Enter CSS code..." style="height:200px; width:300px;"></textarea>


</div>



<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>


<button onclick="document.querySelector('.activeWebview').setUserAgent(useragent); document.querySelector('.activeWebview').reload()">Set User Agent to Default</button><br><br>
<button onclick="document.querySelector('.activeWebview').setUserAgent(navigator.userAgent); document.querySelector('.activeWebview').reload()">Set User Agent to Rendering Engine version</button><br><br>
<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:159.0) Gecko/20100101 Firefox/159.0'); document.querySelector('.activeWebview').reload()">Set User Agent to Firefox</button><br><br>
<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/5.0 (Windows NT 10.0; Trident/7.0; rv:11.0) like Gecko'); document.querySelector('.activeWebview').reload()">Set User Agent to IE</button><br><br>
<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/5.0 (Windows; U; Windows NT 6.0; en-US; rv:1.7.5) Gecko/20070321 Netscape/8.1.3'); document.querySelector('.activeWebview').reload()">Set User Agent to Netscape</button>
<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/4.79 (Win98; I)'); document.querySelector('.activeWebview').reload(); notify('Please note: This User Agent is of a Very old version of Netscape most websites will not work', 1000, false, null, true)">Set User Agent to Netscape 4.79</button>
<br>
<p>Custom User Agent:</p>
<textarea onchange="document.querySelector('.activeWebview').setUserAgent(this.value); document.querySelector('.activeWebview').reload()" placeholder="Enter User Agent"></textarea>



</div>



<div class="miniContent">
<br><br>


<h1>Developer Tools</h1>

<br>


<p>Website Security Status: <span id="httpStatusDevToolParagraph"></span></p>




</div>


</div>





</div>



<div class="sidebarApp hidden" id="history">

<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">Notes</div>
<div class="miniTab">Bookmarks</div>
<div class="miniTab">History</div>
<div class="miniTab">Tabs</div>
</div>

<div class="miniContent">
<br>

<h1>Records</h1>

<h3>Notes:</h3>
<div contenteditable="true" oninput="localStorage.setItem('noteData', this.innerHTML)">${localStorage.getItem("noteData")}</div>



</div>


<div class="miniContent">
<br>
<h1>Records</h1>


<h3>Bookmarks:</h3>


<button onclick="bookmarks = ''; localStorage.setItem('bookmarks', bookmarks)">Clear Bookmarks</button>
<p id="bookmarks"></p>


</div>





<div class="miniContent">
<br>
<h1>Records</h1>


<h2>History:</h2>
<input type="checkbox" onchange="incognito = this.checked; notify('Incognito Status updated: '+incognito, 500, false, false, true)"><span>Incognito</span><br>
<button onclick="browsingHistory = ''">Clear History</button>
<p id="historyText"></p>


</div>











<div class="miniContent">
<br>

<h1>Records</h1>

<h3>Tabs:</h3>
<input placeholder="Search Tabs..." style="width:80%;" oninput="searchTabs(this.value)">
<div id="searchTabs"></div>


</div>






</div>






</div>






<div class="sidebarApp hidden" id="newTabGroup">


<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">New Tab in Group</div>
<div class="miniTab">Find in Page</div>
<div class="miniTab">Control</div>
</div>


<div class="miniContent">

<h3>New Tab in Tab Group:</h3>
<input placeholder="Enter Tab Group name">
<button onclick=" let gName = this.parentElement.querySelector('input').value.replaceAll(' ', '_'); if (gName === ''){ gName = 'Untitled'; }  newTab(homepage, gName); this.parentElement.querySelector('pre').innerHTML+='<br>'+gName; toggleNewTabGroup()">Add</button>
<p>Recently used Tab Group Names:</p>
<pre id="recentlyUsedNames"></pre>

</div>


<div class="miniContent">

<div>
<br><br>

<h3>Find in Page:</h3>

<input placeholder="Search in page" style="width:70%;">
<button onclick="findInPage(this.parentElement.querySelector('input').value)">Find</button>
<button onclick="document.querySelector('.activeWebview').stopFindInPage('clearSelection')">Stop</button>
</div>

</div>



<div class="miniContent">
<br><br>


<h3>Control:</h3>



<p>Volume Control:</p>
<input type="range" oninput="setVolume(this.value)" min="0" max="10" value="10">
<br>
<hr>

<p>Zoom Control:</p>
<input type="range" oninput="document.querySelector('.activeWebview').setZoomLevel(this.value / 100)" min="0" max="300" value="10">
<br>




</div>




</div>






</div>



<div style="display:flex; align-items:center; justify-content:center;" id="tabbarAndBar">


<div style="display:flex; align-items:center; justify-content:center; width:100%;">

<img src="https://ioposts.farleyengineeredsolutions.com/drive/files/ioTest/2026_11_07_0qz_Kleki.png" style="background-color:rgba(255, 254, 254, 0.624);" alt="Menu" height="50" width="45" draggable="false" onclick="document.querySelector('#sidebar').classList.toggle('sidebarHidden'); if (document.querySelector('#sidebar').classList.contains('sidebarHidden')){ document.documentElement.style.setProperty('--sidebarWidth', '0px'); clearSidebars(null) } else { document.documentElement.style.setProperty('--sidebarWidth', '45px'); }">

<div id="tabbar">
<div id="tabContainer"></div>
<div class="tab" style="font-size:1.4rem; width:40px; height:35px; margin-top:15px; margin-left:5px;" id="newTabBtn" onclick="newTab(homepage)"><p>+</p></div>

<!-- <div style="width:24%;" id="extraTabMargin"></div> -->
</div>

</div>
<input id="bar" placeholder="Search the Web or Enter URL">


</div>
`;
newContainerEl.id = "root_container";
document.body.appendChild(newContainerEl);
// newSidebarPage("https://wikipedia.org/");




if (!localStorage.getItem("data")){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    notify("Welcome to AutoBrowser!", 2000, "100vh", "0", false);

    setTimeout(() => {
    notify("AutoBrowser is a fast, open source, private, secure and forkable Web Browser.", 8000, "100vh", "0", false);
    }, 2000);

    setTimeout(() => {
    notify("Settings will be opened so you can customize AutoBrowser.<br><br> (This Introduction only appears on the first ever startup of AutoBrowser)", 5000, "100vh", "0", false);
    toggleSettings();
    }, 10000);
} else {
    let cookie = localStorage.getItem("data");
    let sCookie = cookie.split("%%%");
    document.documentElement.style.setProperty('--theme', sCookie[0]);
    homepage = sCookie[1];
	document.getElementById("homepageInput").value = homepage;
    searchURL = sCookie[2];
    lastClosedTab = sCookie[3];
    browsingHistory = sCookie[4];
    incognito = eval(sCookie[5]);
    showBottomTitle = eval(sCookie[6]);
    document.querySelector("select").value = sCookie[2];
    if (document.querySelector("select").value == ''){
    document.querySelector("#customSearchEngineInput").value = sCookie[2];
    }
}

document.querySelector("input[type=checkbox]").checked = incognito;

if (!localStorage.getItem("sidebarPages")){
    localStorage.setItem("sidebarPages", "");
} else {
    let urls = localStorage.getItem("sidebarPages").split("%%%");
    for (let i = 0; i < urls.length; i++) {
        let element = urls[i];
        newSidebarPage(element);
    }
}

if (!localStorage.getItem("tabs")){
    localStorage.setItem("tabs", "");
} else if (openLastOpenTabs) {
    let urls = localStorage.getItem("tabs").split("%%%");
    for (let i = 0; i < urls.length; i++) {
        let element = urls[i];
        setTimeout(() => {
        if (element.split("^^^")[1] == "null" || element.split("^^^")[1] == "undefined"){
        newTab(element.split("^^^")[0]);
        } else {
        newTab(element.split("^^^")[0], element.split("^^^")[1]);
        }
        }, 500);
    }

} else {
setTimeout(() => {
    newTab(homepage);
}, 500);
}



}

startup();

if (openLastOpenTabs){
    document.getElementById("openLastOpenTabsCheckBox").checked = true;
}


let tabbarEl = document.getElementById("tabbar");

let newContainerEl = document.getElementById("root_container");
let addressBarEl = document.getElementById("bar");

// To "click off" of every tab: (Really to make all tabs unselected)

function deselectTabs(){
    let allTabs = document.querySelectorAll(".tab");
    for (let i = 0; i < allTabs.length; i++) {
        let element = allTabs[i];
        element.classList.remove("active");
    }
    let allWebviews = document.querySelectorAll(".webview");
    for (let i = 0; i < allWebviews.length; i++) {
        let element = allWebviews[i];
        element.classList.remove("activeWebview");
        element.style.display="none";
    }
	
for (let i = 0; i < tabs.length; i++){
tabs[i].active = false;
}
}

// newTab function:

function newTab(url, tabParent){
    deselectTabs();
	let nid = 0;
	
	for (let i = 0; i < tabs.length; i++){
	let ce = tabs[i];
	nid += ce.id;
	}
	
	let newTabObj = { // zuzu1
	id: nid,
	favicon: null,
	title: `Tab ${nid}`,
	active: true,
	root: tabParent
	};
	
	tabs.push(newTabObj);

    let newWebview = document.createElement("webview");
    newWebview.src = url;
    newWebview.setAttribute("allowpopups", "true");
    newWebview.classList.add("webview");
    newWebview.classList.add("activeWebview");
    newWebview.setAttribute("useragent", useragent);
    if (incognito){
        newWebview.setAttribute("partition", "guest");
    }
    newContainerEl.appendChild(newWebview);


    newWebview.addEventListener("update-target-url", (event) => {
        if (event.url && document.activeElement !== addressBarEl){
            // updateAddress = false;
            if (document.querySelector(".urlPreview")){
                document.querySelector(".urlPreview").value = event.url;
            } else {
            let newInput = document.createElement("input");
            newInput.readOnly = true;
            newInput.value = event.url;
            newInput.style.width="100vw";
            newInput.style.position="absolute";
            newInput.style.marginLeft="0vw";
            newInput.style.left="0";
            newInput.style.height="20px";
            newInput.style.marginTop="0";
            newInput.style.zIndex="99999999";
            newInput.classList.add("urlPreview");
            document.getElementById("root_container").prepend(newInput);
            }
        } else {
            // updateAddress = true;
            // addressBarEl.removeAttribute("style");
            document.querySelector(".urlPreview").outerHTML='';
        }
    });

    newWebview.addEventListener("console-message", (event) => {
        browserConsoleLog += `\n [Level ${event.level} on Line ${event.line}] ${event.message}`;
    });

    newWebview.addEventListener("will-navigate", (event) => {
        let url = event.url;
          if (!incognito){
             browsingHistory += "<p>"+url+"</p>";
        }
    });

    newWebview.addEventListener("page-favicon-updated", (event) => {
        newTabObj.favicon=`${event.favicons[0]}`;
        updateTabs();
    });



    newWebview.addEventListener("page-title-updated", (event) => {
        event.title = event.title.slice(0, 14);
        newTabObj.title=event.title.replaceAll(" ", "&nbsp;");
        updateTabs();
    });

    newWebview.addEventListener("dom-ready", () => {
        newWebview.executeJavaScript(`
        document.addEventListener("click", (event) => {
            if (event.target.tagName.toLowerCase() == "img" && event.ctrlKey && !event.shiftKey){
                event.preventDefault();
                window.open(event.target.src, "_blank");
            } else if (event.target.tagName.toLowerCase() == "img" && event.ctrlKey && event.shiftKey){
                event.preventDefault();
                let newLink = document.createElement("a");
                newLink.href = event.target.src;
                newLink.setAttribute("download", event.target.src);
                document.body.appendChild(newLink);
                newLink.click();
            }
        });

        
            `);
            if (newWebview.getURL().toLowerCase().trim() == "https://isaacio33.github.io/auto-start-page/"){
                newWebview.executeJavaScript(`

                    function newTab(url){
                    window.open(url, "_blank");
                    }

                    let newStyle = document.createElement("style");
                    newStyle.textContent = \`
                    
                    div a {
                    padding:8px;
                    border-radius:3px;
                    background-color:lightgray;
                    font-family:sans-serif;
                    display:block;
                    cursor:pointer;
                    }
                    
                    \`;
                    document.body.appendChild(newStyle);

                    let newHistory = document.createElement("div");
                    newHistory.innerHTML += \`${bookmarks.replaceAll('`', '\\`')}\`;
                    document.body.appendChild(newHistory);

                    document.querySelector("form").action="${searchURL.split("?")[0]}";
                    document.querySelector("form").querySelectorAll("input")[1].placeholder="Search with ${searchURL.split("?")[0].split("/")[2]}";
                `);
            }
    });

	// newWebview.addEventListener("did-fail-load", (event) => {
		// if (event.errorCode.startsWith(4) || event.errorCode.startsWith(5)){
		// newWebview.loadURL("data:text/html,<h1 style='font-family:sans-serif;'>404 Page not found...</h1>");
		// }
	// });




    // browsingHistory += "<p> -- Opened a new Tab -- </p>";


setTimeout(() => {
updateTabs();
}, 20);

}



// Update and often functions:

function update(){
    if (document.querySelector('.activeWebview')){


    // document.querySelector(".active span").innerHTML = document.querySelector(".activeWebview").getTitle().replaceAll(" ", "&nbsp;");
    // document.title = `${document.querySelector(".activeWebview").getTitle()} - AutoBrowser`;

    if (document.activeElement !== addressBarEl && updateAddress){
        if (document.querySelector(".activeWebview").getURL() !== "https://isaacio33.github.io/auto-start-page/" && addressBarEl.value !== document.querySelector(".activeWebview").getURL()){
             addressBarEl.value = document.querySelector(".activeWebview").getURL();
        }  else if (document.querySelector(".activeWebview").getURL() == "https://isaacio33.github.io/auto-start-page/") {
            addressBarEl.value = "";
        }
    }

    

    if (document.querySelector('.activeWebview').canGoBack() && document.getElementById("goBack").style.display !== "flex"){
        document.getElementById("goBack").classList.remove("hidden");
    } else if (!document.querySelector('.activeWebview').canGoBack() && document.getElementById("goBack").style.display !== "none") {
        document.getElementById("goBack").classList.add("hidden");
    }
    if (document.querySelector('.activeWebview').canGoForward()){
        document.getElementById("goForward").classList.remove("hidden");
    } else {
        document.getElementById("goForward").classList.add("hidden");
    }

    if (document.querySelector(".activeWebview").isLoading()){ // <i class="fa-solid fa-rotate-right"></i>
        document.querySelector("#reloadBtn").innerHTML=`<i class="fa-solid fa-hourglass fa-beat-fade"></i>`;
        // document.querySelector(".active").style.borderTop="4px solid lightgray";
    } else if (document.querySelector("#reloadBtn").innerHTML !== `<i class="fa-solid fa-rotate-right"></i>`) {
        // document.querySelector(".active").style.borderTop="none";
        document.querySelector("#reloadBtn").innerHTML=`<i class="fa-solid fa-rotate-right"></i>`;
    }

    document.querySelector(".activeWebview").executeJavaScript(`document.reading`).then(result => {
    if (result){
        document.getElementById("readOpenBtn").classList.add("active");
    } else {
        document.getElementById("readOpenBtn").classList.remove("active");
    }
    }).catch(err => console.error(err));

    }

    if (updateHistory && lastUpdatedHistory !== browsingHistory){
        lastUpdatedHistory = browsingHistory;
    document.getElementById("historyText").innerHTML = browsingHistory;
    }
    // document.getElementById("tabContainer").style.width = `${50 + document.querySelectorAll('.tab').length * 6}%`;

    // localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}`);
    
    if (document.getElementById("browserConsoleLog").innerText !== browserConsoleLog){
    document.getElementById("browserConsoleLog").innerText = browserConsoleLog;
    }
	


    let bookmarksToText = bookmarks;

    if (bookmarksToText == ""){
        bookmarksToText = "No Bookmarks...";
    }


    if (document.getElementById("bookmarks").innerHTML !== bookmarksToText){
    document.getElementById("bookmarks").innerHTML = bookmarksToText;
    }

    if (addressBarEl.value.startsWith("http:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Insecure HTTP";
    } else if (addressBarEl.value.startsWith("https:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Secure HTTPS";
    } else {
        document.getElementById("httpStatusDevToolParagraph").innerText = "Unknown Security";
    }

	


        if (document.querySelector(".activeWebview").getURL().startsWith("https://isaacio33.github.io/auto-start-page/addons.html?downloadUrl")){
        let result = document.querySelector(".activeWebview").getURL().split("?downloadUrl=")[1];
        document.querySelector(".activeWebview").loadURL(document.querySelector(".activeWebview").getURL().split("?downloadUrl=")[0]);
        newSidebarPage(result);
        }




}

let updateTime = 200;

if (navigator.deviceMemory < 8){
updateTime = 800;
}

setInterval(update, updateTime);





function often(){
    let cookie = localStorage.getItem("data");
    let sCookie = cookie.split("%%%");

    if (localStorage.getItem("data") !== `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    }


/*

    if (window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim() !== sCookie[0]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (homepage !== sCookie[1]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (searchURL !== sCookie[2]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (lastClosedTab !== sCookie[3]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (browsingHistory !== sCookie[4]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (incognito !== sCookie[5]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    } else if (showBottomTitle !== sCookie[6]){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    }


*/
        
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

   // https://isaacio33.github.io/auto-start-page/addons.html?downloadUrl=https://joseph2.farleyengineeredsolutions.org/tinyciv/



}

setInterval(often, 1200);



// End of Update and Often functions



setTimeout(() => {
    if (!localStorage.getItem("tabs")){
    newTab(homepage);
    }
}, 100);



// Address bar event listener(s):

addressBarEl.addEventListener("keydown", (event) => {
if (event.key.toLowerCase() == "enter"){
    if (!addressBarEl.value.startsWith("file:") && addressBarEl.value.includes(" ") || !addressBarEl.value.split(".")[1] || addressBarEl.value.split(".")[1] == ''){
    document.querySelector(".activeWebview").loadURL(searchURL+addressBarEl.value);
    document.querySelector(".activeWebview").focus();
    } else if (addressBarEl.value.startsWith("file:")){
    document.querySelector(".activeWebview").loadURL(addressBarEl.value);
    document.querySelector(".activeWebview").focus();
    } else if (!addressBarEl.value.startsWith("http")){
    document.querySelector(".activeWebview").loadURL("http://"+addressBarEl.value);
    document.querySelector(".activeWebview").focus();
    } else {
    document.querySelector(".activeWebview").loadURL(addressBarEl.value);
    document.querySelector(".activeWebview").focus();
    }
    if (!incognito){
        browsingHistory += "<p>"+addressBarEl.value+"</p>";
    }
}
});


// To close other Sidebar Pages:

function clearSidebars(element, sElement) {
  for (let i = 0; i < document.querySelectorAll(".sidebarApp").length; i++) {
    if (element !== document.querySelectorAll(".sidebarApp")[i]){
    document.querySelectorAll(".sidebarApp")[i].classList.add("hidden");
    }
  }
for (let i = 0; i < document.querySelectorAll("#sidebar h1").length; i++) {
    let element = document.querySelectorAll("#sidebar h1")[i];
    if (element !== sElement && element !== document.getElementById("readOpenBtn")){
    element.classList.remove("active");
    }
}
}


// Toggle functions:

function toggleSettings(){
    clearSidebars(document.querySelector("#settings"), document.querySelector("#settingsBtn"));
    document.querySelector("#settings").classList.toggle("hidden");
    document.querySelector("#settingsBtn").classList.toggle("active"); 
}

function toggleDevTools(){
    clearSidebars(document.querySelector("#devTools"), document.querySelector("#devToolsOpenBtn"));
    document.querySelector("#devTools").classList.toggle("hidden");
    document.querySelector("#devToolsOpenBtn").classList.toggle("active");
}
function toggleHistory(){
    clearSidebars(document.querySelector("#history"), document.getElementById('historyOpenBtn'));
    document.querySelector("#history").classList.toggle("hidden");
    document.getElementById('historyOpenBtn').classList.toggle('active')
}
function toggleNewTabGroup(){
clearSidebars(document.getElementById('newTabGroup'), document.getElementById('newTabGroupBtn'));
document.getElementById('newTabGroup').classList.toggle('hidden')
document.getElementById('newTabGroupBtn').classList.toggle('active')
}



// The function to create a new Mini Sidebar Browser:

function newSidebarPage(url){
    let lastId = document.querySelectorAll(".newSidebarPages").length;
    let newSidebarPageEl = document.createElement("h1");
    newSidebarPageEl.classList.add("newSidebarPages");
    url = url.replaceAll("www.", "");
    let simpleURL = url.toUpperCase().split('/')[2].split('')[0];
    newSidebarPageEl.innerHTML=`<img src="https://cdn.pixabay.com/photo/2013/04/01/08/26/browser-98386_1280.png" alt="" height="20">`;
    let newWebviewEl = document.createElement("div");
    newWebviewEl.classList.add("sidebarApp");
    newWebviewEl.classList.add("miniSidebarBrowserWebviewContainer");
    newWebviewEl.classList.add("hidden");
    newWebviewEl.style.overflow="hidden";
    newWebviewEl.innerHTML=`
    <button onclick="this.parentElement.querySelector('webview').reload()" style="width:5%;"><i class="fa-solid fa-rotate-right"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goBack()" style="width:5%;"><i class="fa-solid fa-chevron-left"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goForward()" style="width:5%;"><i class="fa-solid fa-chevron-right"></i></button>
    <input placeholder="Enter URL..." style="width:58%; height:15px;">
    <button onclick="document.querySelectorAll('.newSidebarPages')[${lastId-1}].click()" style="width:5%;"><i class="fa-solid fa-backward"></i></button>
    <button onclick="document.querySelectorAll('.newSidebarPages')[${lastId+1}].click()" style="width:5%;"><i class="fa-solid fa-forward"></i></button>
    <button onclick="newTab(this.parentElement.querySelector('webview').getURL()); this.parentElement.classList.add('hidden')" style="width:5%;"><i class="fa-solid fa-file-export"></i></button>
    <webview src="${url}" style="height:calc(100% - 17px); width:100%; display:flex;" useragent="${useragent}"></webview>`;
    newSidebarPageEl.addEventListener("click", () => {
        clearSidebars(newWebviewEl, newSidebarPageEl);
        newWebviewEl.classList.toggle("hidden");
        newSidebarPageEl.classList.toggle("active");
    });
    newWebviewEl.querySelector("webview").addEventListener("page-favicon-updated", (event) => {
        newSidebarPageEl.innerHTML=`<img src="${event.favicons[0]}" alt="" onerror="this.src='https://cdn.pixabay.com/photo/2013/04/01/08/26/browser-98386_1280.png'" height="20">`;
    });
    newWebviewEl.querySelector("webview").addEventListener("did-navigate", (event) => {
        if (newWebviewEl.querySelector("input") !== document.activeElement){
        newWebviewEl.querySelector("input").value = event.url;
        }
    });
    newWebviewEl.querySelector("input").addEventListener("keydown", (event) => {
        if (event.key == "Enter"){
            newWebviewEl.querySelector("webview").loadURL(newWebviewEl.querySelector("input").value);
        }
    });
    newSidebarPageEl.addEventListener("contextmenu", () => {
        newSidebarPageEl.outerHTML = '';
        newWebviewEl.outerHTML = '';
    });
    document.getElementById("sidebar").appendChild(newSidebarPageEl);
    document.getElementById("root_container").prepend(newWebviewEl);
}


// Reading mode function:

function readingMode(){
    document.querySelector(".activeWebview").executeJavaScript(`document.reading`).then(result => {
        if (result){
        document.querySelector(".activeWebview").executeJavaScript(`
            endReadingModeZZ();
        `);
        } else {
    document.querySelector(".activeWebview").executeJavaScript(`
        function startReadingModeZZ(){
		document.body.style.overflow="hidden";
        document.reading = true;
        let newReadingMode = document.createElement("iframe");
        newReadingMode.id = "readingModeIframe";
        newReadingMode.srcdoc = "<br><pre style='font-family:sans-serif;'><h1>"+document.title+"</h1>"+document.body.innerText+"</pre>";
        newReadingMode.style.position="fixed";
        newReadingMode.setAttribute("frameborder", "0");
        newReadingMode.style.left="0";
        newReadingMode.style.top="0";
        newReadingMode.style.height="100vh";
        newReadingMode.style.width="100%";
        newReadingMode.style.backgroundColor="white";
        newReadingMode.style.zIndex="9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999";
        document.body.prepend(newReadingMode);
        newReadingMode.focus();
        }


        function endReadingModeZZ(){
		document.body.style.overflow="auto";
        document.getElementById("readingModeIframe").outerHTML='';   
        document.reading = false;
        }

        startReadingModeZZ();
        `);
    }
    }).catch(err => console.error(err));
}

// Notify function for "whats new popup" etc.

function notify(content, end, height, margintop, cursor){
    let newPopup = document.createElement("div");
    newPopup.style.position="fixed";
    newPopup.style.width="100%";
    if (!height){ 
    newPopup.style.height="50px";
    } else {
    newPopup.style.height=height;
    }
    if (margintop){
    newPopup.style.marginTop=margintop;
    }
    newPopup.style.backgroundColor="white";
    newPopup.style.color="black";
    newPopup.style.display="flex";
    newPopup.style.alignItems="center";
    newPopup.style.justifyContent="center";
    newPopup.style.overflow="auto";
    newPopup.style.width="99%";
    newPopup.style.marginLeft=".5%";
    newPopup.style.border="2px solid var(--theme)";
    if (!cursor){
    newPopup.style.cursor="none";
    }
    newPopup.style.zIndex="10000000000000000000000";
    newPopup.innerHTML=`<pre style="font-family:'Saira', system-ui, -apple-system, sans-serif;">${content}</pre>`;
    document.body.prepend(newPopup);
    setTimeout(() => {
        newPopup.outerHTML='';
    }, end);
}






// Function to close all Tabs

function closeAllTabs(){
    tabs = [];
    let webviews = document.querySelectorAll('.webview');
    for (let i = 0; i < webviews.length; i++) {
        let element = webviews[i];
        element.outerHTML='';
    }
    newTab(homepage, null);
}


// Handle links that open in a new Window to make them open in a new tab instead:

window.electronAPI.onOpenNewTab((url) => {
  if (!incognito){
  browsingHistory += "<p>"+url+"</p>";
  }
  newTab(url);
});


// setVolume function:

function setVolume(value){
    value = value / 10;
    document.querySelector(".activeWebview").executeJavaScript(`
        for (let i = 0; i < document.querySelectorAll("audio, video").length; i++) {
        let element = document.querySelectorAll("audio, video")[i];
        element.volume = ${value};
    }
        `);
}


// Extra Event listeners:

document.getElementById("historyText").addEventListener("contextmenu", (event) => {
    if (event.target.tagName.toLowerCase() == "p" && event.target.id !== "historyText"){
        updateHistory = false;
        event.target.outerHTML='';
        browsingHistory = document.getElementById("historyText").innerHTML;
        updateHistory = true;
    }
});

document.getElementById("historyText").addEventListener("click", (event) => {
    if (event.target.tagName.toLowerCase() == "p" && event.target.id !== "historyText"){
        if (event.target.innerText.startsWith("http")){
            newTab(event.target.innerText);
        } else if (event.target.innerText.startsWith("file://")){
            newTab(event.target.innerText);
        } else if (!event.target.innerText.includes(" ") && event.target.innerText.split(".")[1] && event.target.innerText.split(".")[1] !== ''){
            newTab("http://"+event.target.innerText);
        } else {
            newTab(`${searchURL}${event.target.innerText}`);
        }
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key == "r" && event.ctrlKey){
        event.preventDefault();
        document.querySelector(".activeWebview").reload();
    } else if (event.key == "R" && event.ctrlKey){
        event.preventDefault();
        document.querySelector(".activeWebview").reloadIgnoringCache();
    } else if (event.key.toLowerCase() == "j" && event.ctrlKey){
        event.preventDefault();
        document.querySelector(".activeWebview").openDevTools();
    } else if (event.key == "T" && event.ctrlKey){
        event.preventDefault();
        newTab(lastClosedTab);
    } else if (event.key == "t" && event.ctrlKey){
        event.preventDefault();
        newTab(homepage);
    } else if (event.key.toLowerCase() == "u" && event.ctrlKey){
        event.preventDefault();
        newTab("view-source:"+document.querySelector(".activeWebview").getURL());
    } else if (event.key.toLowerCase() == "arrowleft" && event.altKey){
        event.preventDefault();
        document.querySelector(".activeWebview").goBack();
    } else if (event.key.toLowerCase() == "arrowright" && event.altKey){
        event.preventDefault();
        document.querySelector(".activeWebview").goForward();
    } else if (event.key.toLowerCase() == "w" && event.ctrlKey){
        event.preventDefault();
    let currentTabIndex;
    for (let i = 0; i < document.querySelectorAll(".tab").length; i++) {
        let element = document.querySelectorAll(".tab")[i];
        if (element == document.querySelector(".active")){
             currentTabIndex = i;
        }
    }
    tabs.splice(currentTabIndex, 1);
    if (!tabs[currentTabIndex - 1]){
        tabs[0].active = true;
    } else {
        tabs[currentTabIndex - 1].active = true;
    }

    document.querySelector(".activeWebview").outerHTML='';
    

    updateTabs();
    } else if (event.key == "f" && event.ctrlKey){
        event.preventDefault();
        toggleNewTabGroup();
        document.querySelector("#newTabGroup").querySelectorAll(".miniTab")[1].click();
    }


});

// Check for updates: 

function checkForUpdates(doNotShow){

let url = "https://raw.githubusercontent.com/IsaacIo33/AutoBrowser/refs/heads/main/ex/app.js"
// 1. Create the request object
const xhr = new XMLHttpRequest();

// 2. Configure it: GET-request for the URL
xhr.open('GET', url, true);

// 3. Set up a listener for when the request loads
xhr.onload = function() {
  if (xhr.status >= 200 && xhr.status < 300) {
    // Parse the string response into JSON
    const data = xhr.responseText;
let versionOnline = data.split('version = "')[1].split('"')[0];
let localVersion = Number(version.replaceAll(".", ""));
let parsedOnlineVersion = Number(versionOnline.replaceAll(".", ""));;
if (localVersion < parsedOnlineVersion){
document.getElementById("updateBtn").classList.remove("hidden");
if (!doNotShow){
alert("Your version is out of date click the cloud arrow down button to update!");
}
} else if (localVersion > parsedOnlineVersion){
document.getElementById("updateBtn").classList.remove("hidden");
if (!doNotShow){
alert("Your version is unreleased or modified click the cloud arrow down button to refresh!");
}
} else {
if (!doNotShow){ 
alert("The version you are using is the latest version.");
}
}
  } else {
    console.error('Server returned an error:', xhr.status);
  }
};

// 4. Handle networking errors
xhr.onerror = function() {
  console.error('Network request failed');
};

// 5. Send the request
xhr.send();



}

// To update tabs: 

function updateTabs(){
// zuzu2

document.getElementById("tabContainer").innerHTML='';

for (let i = 0; i < tabs.length; i++){
let ce = tabs[i];
tabs[i].id = i;
}

for (let i = 0; i < tabs.length; i++){
let ce = tabs[i];

let toAppendTo = document.getElementById("tabContainer");

if (ce.root){
if (!document.querySelector(`.group_${ce.root}`)){
let newGroup = document.createElement("div");
newGroup.innerHTML = `<p style="margin:3px;">${ce.root}</p><button onclick="newTab(homepage, '${ce.root}')" class="newGroupTabBtn"><i class="fa-regular fa-square-plus"></i></button>`;
newGroup.classList.add("group");
newGroup.classList.add(`group_${ce.root}`);
document.getElementById("tabContainer").appendChild(newGroup);
toAppendTo = document.querySelector(`.group_${ce.root}`);

} else {
toAppendTo = document.querySelector(`.group_${ce.root}`);
}
}

let newWebview = document.querySelectorAll(".webview")[ce.id];
    let newTabEl = document.createElement("div");
    let newTabAlignmentContainerEl = document.createElement("div");
    newTabAlignmentContainerEl.style.width = "fit-content";
    newTabAlignmentContainerEl.style.height = "100%";
    newTabAlignmentContainerEl.style.display = "flex";
    newTabAlignmentContainerEl.style.alignItems = "center";
    newTabAlignmentContainerEl.style.justifyContent = "space-evenly";
    newTabEl.appendChild(newTabAlignmentContainerEl);
    newTabAlignmentContainerEl.innerHTML=`<span>${ce.title}</span>`;
    newTabEl.classList.add("tab");
    newTabEl.classList.add("websiteTab");
	// newTabEl.style.backgroundImage = ce.favicon;

        
          if (ce.favicon !== null) {
            let newIconEl = document.createElement("img");
            newIconEl.src = ce.favicon;
            if (!workingFaviconUrls.includes(ce.favicon)){
            newIconEl.style.display = "none";
            }
            newTabAlignmentContainerEl.prepend(newIconEl);
  
            newIconEl.addEventListener("load", () => {
                newIconEl.style.display = "inline";
                workingFaviconUrls.push(ce.favicon);
            });


            newIconEl.addEventListener("error", () => {
              newIconEl.outerHTML = "";
            });
          }
        

	if (ce.active){
    newTabEl.classList.add("active");
	newWebview.classList.remove("hidden");
	newWebview.classList.add("activeWebview");
	newWebview.style.display = "flex";
	}
    toAppendTo.appendChild(newTabEl);
	
    newTabEl.addEventListener("mousedown", () => {
    deselectTabs();
    newWebview.classList.add("activeWebview");
    newWebview.style.display='flex';
    newTabEl.classList.add("active");
	tabs[i].active = true;
	setTimeout(() => {
		updateTabs();
	}, 10);
    });
    let newCloseBtn = document.createElement("button");
    newCloseBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';
    if (!ce.protected){
    newTabEl.appendChild(newCloseBtn);
    }
	
	    newCloseBtn.addEventListener("mousedown", () => {
        deselectTabs();
        lastClosedTab = newWebview.getURL();
    newWebview.outerHTML="";
    newTabEl.outerHTML="";
	let thisIndex = tabs.indexOf(ce);
	tabs.splice(ce.id, 1);
	setTimeout(() => {
	deselectTabs();
	if (tabs[thisIndex - 1]){
    tabs[thisIndex - 1].active = true;
	} else {
    tabs[0].active = true;
	}
	setTimeout(() => {
		updateTabs();
	}, 10);
	}, 20);

    });

    newTabEl.addEventListener("mouseover", () => {
        if (showBottomTitle){
        notify(newWebview.getTitle(), 500, 30+"px", window.innerHeight - 30 + "px", true);
        }
    });

    newTabEl.addEventListener("auxclick", (event) => {
        if (event.button === 1){
          deselectTabs();
        lastClosedTab = newWebview.getURL();
    newWebview.outerHTML="";
    newTabEl.outerHTML="";
    document.querySelector(".tab").click();
        }
	setTimeout(() => {
		updateTabs();
	}, 10);
    });







	
}



}


// Protected Tab functions:

function setAllAsProtected(){
    for (let i = 0; i < tabs.length; i++) {
        let element = tabs[i];
        tabs[i].protected = true;
    }
    updateTabs();
}

function setCurrentTabAsProtected(){
    let currentTabIndex;
    for (let i = 0; i < document.querySelectorAll(".tab").length; i++) {
        let element = document.querySelectorAll(".tab")[i];
        if (element == document.querySelector(".active")){
             currentTabIndex = i;
        }
    }
    tabs[currentTabIndex].protected = true;
    updateTabs();
}

// Bookmarks function:

function addNewBookmark(){
    bookmarks += `<br><br><a class="bookmark" onclick="newTab(\`${document.querySelector(".activeWebview").getURL()}\`)">${document.querySelector(".activeWebview").getTitle()}</a>`;
    notify("The current webview was added to Bookmarks", 1100);
    localStorage.setItem("bookmarks", bookmarks);
}





checkForUpdates(true);

for (let i = 0; i < document.querySelectorAll(".miniTabContentContainer").length; i++) {
    let element = document.querySelectorAll(".miniTabContentContainer")[i];
    for (let j = 0; j < element.querySelectorAll(".miniTab").length; j++) {
        let elementTab = element.querySelectorAll(".miniTab")[j];
        elementTab.addEventListener("click", () => {
            for (let k = 0; k < element.querySelectorAll(".miniContent").length; k++) {
                let elementClear = element.querySelectorAll(".miniContent")[k];
                elementClear.style.display = "none";
            }
            for (let k = 0; k < element.querySelectorAll(".miniTab").length; k++) {
                let elementClear = element.querySelectorAll(".miniTab")[k];
                elementClear.classList.remove("active");
            }
            element.querySelectorAll(".miniContent")[j].style.display="block";
            elementTab.classList.add("active");
        });
    }
    element.querySelector(".miniTab").click();
}

function searchTabs(query){
    let htmlContent = "";
    for (let i = 0; i < tabs.length; i++) {
        let element = tabs[i].title.toLowerCase(); // zuzu18ProMax
        query = query.toLowerCase();
        if (element.replaceAll("&nbsp;", " ").includes(query)){
        htmlContent += `<br><button style="width:99%; margin-left:0.5%;">${tabs[i].title}</button>`;
        }
    }
    if (query == ""){
        htmlContent = "";
    }
    document.getElementById("searchTabs").innerHTML = htmlContent;
}

function findInPage(query){
    document.querySelector(".activeWebview").findInPage(query, {
  forward: true,
  matchCase: false
})
}


let newScript2 = document.createElement("script");
newScript2.type = "module";
newScript2.textContent = `
//   import 'vanilla-colorful';
  const picker = document.querySelector('hex-color-picker');
  picker.addEventListener('color-changed', (event) => {
    // get updated color value
    const newColor = event.detail.value;
    document.documentElement.style.setProperty('--theme', newColor);
  });
`;

document.body.appendChild(newScript2);
