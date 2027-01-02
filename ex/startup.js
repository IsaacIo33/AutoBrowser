
function updateAddressBarPlaceholder(){
document.getElementById("bar").placeholder='Search with '+getSearchEngineName()+' or Enter URL'
}


function startup(){
	
	

if (localStorage.getItem("username")){
	formCode = "<h3>"+getLanguageContent("Welcome back,")+" "+localStorage.getItem("username")+"!</h3><br>";
}

	
if (currentLanguage > 0){
for (let i = 0; i < languages[currentLanguage].split("\n").length; i++){
	let element = languages[currentLanguage].split("\n")[i];
	if (!element.split("=")[1]){ continue; }
	menuHTML = menuHTML.replaceAll(">"+element.split("=")[0]+"<", ">"+element.split("=")[1].split(";")[0]+"<").replaceAll("'"+element.split("=")[0]+"'", "'"+element.split("=")[1].split(";")[0]+"'").replaceAll("\""+element.split("=")[0]+"\"", "\""+element.split("=")[1].split(";")[0]+"\"");
}
}

    if (!localStorage.getItem("profilepicture")){
        localStorage.setItem("profilepicture", "https://cdn.pixabay.com/photo/2017/07/18/23/23/user-2517433_1280.png");
    }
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


if (localStorage.getItem("bookmarks") || localStorage.getItem("bookmarks") == ""){
    bookmarks = localStorage.getItem("bookmarks");
}


if (currentLanguage > 0){
for (let i = 0; i < languages[currentLanguage].split("\n").length; i++){
	let element = languages[currentLanguage].split("\n")[i];
	if (!element.split("=")[1]){ continue; }
	formCode = formCode.replaceAll(">"+element.split("=")[0]+"<", ">"+element.split("=")[1].split(";")[0]+"<").replaceAll("'"+element.split("=")[0]+"'", "'"+element.split("=")[1].split(";")[0]+"'").replaceAll("\""+element.split("=")[0]+"\"", "\""+element.split("=")[1].split(";")[0]+"\"");
}
}

// <script type="module" src="https://cdn.skypack.dev/vanilla-colorful"></script>


let newContainerEl = document.createElement("div");
newContainerEl.innerHTML=`




<div id="sidebar">
<div style="max-height:calc(100% - 50px); overflow:auto;">
<h1 onclick="document.querySelector('.activeWebview').loadURL(document.querySelector('.activeWebview').getURL())" id="reloadBtn"><i class="fa-solid fa-rotate-right"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').loadURL(homepage)" class="hidden" id="homeBtn"><i class="fa-regular fa-house"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goBack()" id="goBack" class="hidden"><i class="fa-solid fa-angle-left"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goForward()" id="goForward" class="hidden"><i class="fa-solid fa-angle-right"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').print()" id="printOpenBtn" class="hidden"><i class="fa-solid fa-print"></i></h1>
<h1 onclick="readingMode()" id="readOpenBtn" class="hidden"><i class="fa-solid fa-book-open"></i></h1>
<h1 onclick="toggleHistory()" id="historyOpenBtn"><i class="fa-solid fa-database"></i></h1>
<h1 onclick="toggleDevTools()" id="devToolsOpenBtn"><i class="fa-solid fa-code"></i></h1>
<h1 onclick="toggleNewTabGroup()" id="newTabGroupBtn"><i class="fa-solid fa-screwdriver-wrench"></i></h1>
<div id="miniSidebarBrowserBtnContainer"></div>
<h1 onclick="newSidebarPage(document.querySelector('.activeWebview').getURL())"><i class="fa-regular fa-square-plus"></i></h1>
</div>
<div>
<h1 onclick="window.electronAPI.update()" id="updateBtn" class="hidden"><i class="fa-solid fa-cloud-arrow-down"></i></h1>
<h1 onclick='toggleSettings();' id="settingsBtn"><i class="fa-solid fa-gear"></i></h1>
</div>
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
<button onclick="document.querySelector('hex-color-picker').color='#74b7e3'; document.documentElement.style.setProperty('--theme', '#74b7e3'); save('data')">Reset</button>

<br>
<span>${getLanguageContent("Custom RGB/HEX Color")}: </span><input onchange="document.documentElement.style.setProperty('--theme', this.value); save('data')" type="color">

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
<input onchange="homepage = this.value; save('data')" type="text" value="${homepage}" style="width:80%;" id="homepageInput"><br>
<button onclick="this.parentElement.querySelector('input').value = 'https://isaacio33.github.io/auto-start-page'; homepage = 'https://isaacio33.github.io/auto-start-page'; save('data')">Reset</button>
</fieldset>

<br>

<fieldset>
<legend><p>Search Engine:</p></legend>
<select onchange="searchURL = this.value; save('data'); updateAddressBarPlaceholder()">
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
<input onchange="searchURL = this.value; save('data')" type="text" placeholder="Enter Search URL with query at end" style="width:80%;" id="customSearchEngineInput">



</fieldset>


</div>


<div class="miniContent">
<br><br>


<fieldset>
<legend><p>Data Reset</p></legend>

<div id="dataResetCheckboxParent">
<p>Select the options to reset:</p>
<button onclick="for (let i = 0; i < this.parentElement.querySelectorAll('input').length; i++){ this.parentElement.querySelectorAll('input')[i].checked = true; }">Select All</button>
<button onclick="for (let i = 0; i < this.parentElement.querySelectorAll('input').length; i++){ this.parentElement.querySelectorAll('input')[i].checked = false }">Deselect All</button>

<div style="text-align:left; width:60%; margin-left:20%;">
<span><input type="checkbox" name="data" checked>Settings and History</span><br>
<span><input type="checkbox" name="sidebarPages">Mini Sidebar Browser</span><br>
<span><input type="checkbox" checked name="tabs">Tab Data</span><br>
<span><input type="checkbox" name="noteData">Note Data</span><br>
<span><input type="checkbox" name="bookmarks">Bookmarks</span><br>
<span><input type="checkbox" checked name="openLastOpenTabs">Tab Startup Data</span><br>
<span><input type="checkbox" name="readOpenBtn" checked>Reading Mode Button Data</span><br>
<span><input type="checkbox" name="soundChangeProcess">Sound Changes Data</span><br>
<span><input type="checkbox" name="currentLanguage">Language Data</span><br>
<span><input type="checkbox" name="homeBtn" checked>Home Button Status</span><br>
<span><input type="checkbox" name="username">Username Cache Data</span><br>
<span><input type="checkbox" name="pw">Password Cache Data</span><br>
<span><input type="checkbox" name="profilepicture">Profile Picture Cache</span><br>
</div>
<button onclick="save('data-reset')">Reset</button>
</div>
</fieldset>

<br>

<fieldset>
<legend><p>Cookies and Cache</p></legend>
<button onclick="window.electronAPI.clearCookies()">Clear Webview Cookies</button>
<button onclick="window.electronAPI.clearCache()">Clear Webview Cache</button>
</fieldset>




</div>

<div class="miniContent">
<br><br>


<fieldset>
<legend><p>On Startup</p></legend>
<span>
<input type="checkbox" onclick="openLastOpenTabs = this.checked; localStorage.setItem('openLastOpenTabs', this.checked); save('data')" id="openLastOpenTabsCheckBox">
${getLanguageContent("Open last opened Tabs")}
</span>
</fieldset>

</div>




<div class="miniContent">
<br><br>


<fieldset>
<legend><p>Tabs and Sidebar:</p></legend>
<button onclick="if (lastClosedTab !== 'unset'){ newTab(lastClosedTab); }">Restore last closed tab</button><br>
<button onclick="document.getElementById('homeBtn').classList.toggle('hidden'); localStorage.setItem('homeBtn', !document.getElementById('homeBtn').classList.contains('hidden'))">Toggle Home Button</button><br>
<!-- <button onclick="showBottomTitle = !showBottomTitle">Toggle Title Previews</button><br> -->
<hr>
<button onclick="document.getElementById('historyOpenBtn').classList.toggle('hidden')">Toggle Records Button</button><br>
<button onclick="document.getElementById('printOpenBtn').classList.toggle('hidden')">Toggle Print Button</button><br>
<button onclick="document.getElementById('devToolsOpenBtn').classList.toggle('hidden')">Toggle Developer Tools Button</button><br>
<button onclick="document.getElementById('readOpenBtn').classList.toggle('hidden'); localStorage.setItem('readOpenBtn', !document.getElementById('readOpenBtn').classList.contains('hidden')); save('data')">Toggle Reading Mode Button</button><br>
<hr>
<button onclick="document.querySelector('.activeWebview').print()">Print current Page</button><br>
<button onclick="toggleCurrentTabAsProtected()">Toggle Protect current Tab</button><br>
<button onclick="setAllAsProtected()">Change all Tabs to be Protected</button><br>
<button onclick="togglePinCurrentTab()" id="pinCurrentTabButton">Pin current Tab</button><br>
<button onclick="closeAllTabs()">Close all Tabs</button>

</fieldset>



</div>




<div class="miniContent">
<br><br>


<fieldset>

<legend><p>About:</p></legend>
<div style="display:flex; align-items:center: text-align:center; justify-content:space-around;">
<img src="https://raw.githubusercontent.com/IsaacIo33/AutoBrowser/refs/heads/main/images/icon.png" alt="A" height="50">
<p>AutoBrowser ${version}</p>
</div>
<button onclick="newTab('http://ioposts.farleyengineeredsolutions.com/auto/releases.html')">Releases</button>
<button onclick="newTab('http://ioposts.farleyengineeredsolutions.com/auto/')">Website</button>
<button onclick="newTab('data:text/html;base64,'+btoa(whatsnew))">Whats New</button>
<button onclick="notify(credits, 5000, null, null)">Credits</button>
<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/')">Repo</button>
<button onclick="openAddonsStore()">Addons</button>
<button onclick="checkForUpdates()">Check for Updates</button>

<br>





</fieldset>


<br>

<fieldset>

<legend><p>Support:</p></legend>

<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/wiki')">Wiki</button>
<button onclick="newTab('https://ioposts.farleyengineeredsolutions.com/auto/forum/index.php')">Forum</button>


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
<br>
<p>Open Local File:</p>
<input type="file" onchange="  let fileInput = this;
  const file = fileInput.files[0];
  const path = window.electronAPI.getFilePath(file);
  if (file){
  newTab(path);
  }">
 <button onclick="
  let fileInput = this.previousElementSibling;
  const file = fileInput.files[0];
  const path = window.electronAPI.getFilePath(file);
  if (file){
  newTab(path);
  }
 ">Re-open</button>

</div>

<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>

<p>Full Browser Session Console log:</p>

<span><input type="checkbox" onclick="if (this.checked){ localStorage.setItem('disableConsole', 'true'); } else { localStorage.removeItem('disableConsole'); }" id="disableConsole">Disable Browser Console log.</span>

<br>
<button onclick="browserConsoleLog = ''; document.getElementById('browserConsoleLog').innerText = browserConsoleLog;">Clear</button>
<p id="browserConsoleLog"></p>


</div>

<div class="miniContent">
<br><br>

<h1>Developer Tools</h1>

<br>

<p>Multi-line JavaScript runner: (Runs on active webview)</p>
<textarea placeholder="Enter JavaScript code..." style="height:200px; width:300px;"></textarea>
<br>
<button onclick="document.querySelector('.activeWebview').executeJavaScript(this.parentElement.querySelector('textarea').value)">Run</button>

<br>

<p>Multi-line CSS inserter: (Runs on active webview)</p>
<textarea placeholder="Enter CSS code..." style="height:200px; width:300px;"></textarea>
<br>
<button onclick="document.querySelector('.activeWebview').executeJavaScript('if (!newStyle){ let newStyle = document.createElement(\`style\`); } else { newStyle = document.createElement(\`style\`); }  newStyle.textContent=\`'+this.parentElement.querySelectorAll('textarea')[1].value+'\`; document.body.appendChild(newStyle);')">Insert</button>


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
<button onclick="document.querySelector('.activeWebview').setUserAgent('Mozilla/4.79 (Win98; I)'); document.querySelector('.activeWebview').reload(); notify('Please note: This User Agent is of a Very old version of Netscape most websites will not work', 1000, false, null)">Set User Agent to Netscape 4.79</button>
<br>
<p>Custom User Agent:</p>
<textarea onchange="document.querySelector('.activeWebview').setUserAgent(this.value); document.querySelector('.activeWebview').reload()" placeholder="Enter User Agent"></textarea>



</div>



<div class="miniContent">
<br><br>


<h1>Developer Tools</h1>

<br>


<p>${getLanguageContent("Website Security Status")}: <span id="httpStatusDevToolParagraph"></span></p>




</div>


</div>





</div>



<div class="sidebarApp hidden" id="history">

<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">History</div>
<div class="miniTab">Bookmarks</div>
<div class="miniTab">Notes</div>
<div class="miniTab">Tabs</div>
<div class="miniTab">AutoID</div>
</div>



<div class="miniContent">
<br>
<h1>Records</h1>


<h2>History:</h2>
<input type="checkbox" onchange="incognito = this.checked; notify('Incognito Status updated'+': '+incognito, 500, false, false, true); save('data'); setTimeout(() => { window.electronAPI.relaunch(); }, 1200);"><span>Incognito</span>
<p>(When toggling Incognito save any unsaved data because it relaunchs AutoBrowser)</p><br>
<button onclick="browsingHistory = ''; save('data'); document.getElementById('historyText').innerHTML=browsingHistory">Clear History</button>
<p id="historyText"></p>


</div>


<div class="miniContent">
<br>
<h1>Records</h1>


<h3>Bookmarks:</h3>


<button onclick="bookmarks = ''; localStorage.setItem('bookmarks', bookmarks); document.getElementById('bookmarks').innerHTML = bookmarks;">Clear Bookmarks</button>
<button onclick="bookmarks = defaultBookmarks; localStorage.setItem('bookmarks', defaultBookmarks); document.getElementById('bookmarks').innerHTML = bookmarks;">Reset</button>
<p id="bookmarks"></p>


</div>





<div class="miniContent">
<br>

<h1>Records</h1>

<h3>Notes:</h3>
<button onclick="document.execCommand('formatBlock', false, 'h1')">H1</button>
<button onclick="document.execCommand('formatBlock', false, 'h2')">H2</button>
<button onclick="document.execCommand('formatBlock', false, 'h3')">H3</button>
<button onclick="document.execCommand('formatBlock', false, 'p')">P</button>
<button onclick="document.execCommand('bold')"><i class="fa-solid fa-bold"></i></button>
<button onclick="document.execCommand('italic')"><i class="fa-solid fa-italic"></i></button>
<button onclick="document.execCommand('strikethrough')"><i class="fa-solid fa-strikethrough"></i></button>
<button onclick="document.execCommand('underline')"><i class="fa-solid fa-underline"></i></button>
<button onclick="document.execCommand('superscript')"><i class="fa-solid fa-superscript"></i></button>
<button onclick="document.execCommand('subscript')"><i class="fa-solid fa-subscript"></i></button>
<button onclick="document.execCommand('createLink', false, window.getSelection().toString())"><i class="fa-solid fa-link"></i></button>
<button onclick="document.execCommand('unlink')"><i class="fa-solid fa-link-slash"></i></button>
<button onclick="document.execCommand('removeFormat')"><i class="fa-solid fa-text-slash"></i></button>
<div contenteditable="true" oninput="localStorage.setItem('noteData', this.innerHTML)" style="resize:vertical;" id="noteDiv">${localStorage.getItem("noteData")}</div>
<button onclick="snapSiteToNotes()">Paste Site content to Notes</button>
<button onclick="newTab(searchURL+window.getSelection().toString())">Search for current Selection</button>


</div>










<div class="miniContent">
<br>

<h1>Records</h1>

<h3>Tabs:</h3>
<input placeholder="Search Tabs..." style="width:80%;" oninput="searchTabs(this.value)">
<div id="searchTabs"></div>


</div>


<div class="miniContent">
<br>

<div style="display:flex; align-items:center; justify-content:space-around;">
<img src="https://cdn.pixabay.com/photo/2015/12/22/04/00/photo-1103597_1280.png" alt="Profile" height="50">
<h1>AutoID</h1>
</div>

${formCode}
<div class='loggedInOnlyDisplay' style='display:flex; align-items:center; justify-content:space-around;'>
<img src="${localStorage.getItem("profilepicture")}" alt="Profile Picture" height="50" id="profilePictureMain">
<p>${localStorage.getItem("username")}</p>
</div>
<div class='loggedInOnlyDisplay'>
<br>
<fieldset>
<legend>Customize Profile Picture</legend>
<img src="https://cdn.pixabay.com/photo/2017/07/18/23/23/user-2517433_1280.png" alt="Blue-Green Profile Picture" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2016/03/31/17/33/avatar-1293744_1280.png" alt="Profile Picture" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973461_1280.png" alt="Profile Picture" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2012/04/26/19/43/profile-42914_1280.png" alt="Profile Picture" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2015/12/22/04/00/photo-1103596_1280.png" alt="Profile Picture" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2023/08/13/16/06/linux-8187943_1280.png" alt="Ubuntu Loo" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2022/08/18/17/43/ship-7395378_1280.png" alt="Ship" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2020/11/29/05/11/console-5786491_1280.png" alt="Code" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<img src="https://cdn.pixabay.com/photo/2018/10/23/22/11/domino-3769153_1280.png" alt="Domino" height="50" onclick="localStorage.setItem('profilepicture', this.src); this.parentElement.parentElement.parentElement.querySelector('#profilePictureMain').src=this.src">
<br>
<img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118928_1280.png" alt="Upload" height="50" onclick="uploadProfilePicture()">
</fieldset>
<br>
<button onclick="newTab('https://ioposts.farleyengineeredsolutions.com/auto/data/uu.php?username='+localStorage.getItem('username'))">View Public Profile listing</button>
</div>
<br>


<button onclick="signup(localStorage.getItem('username'), localStorage.getItem('pw'))" class='loggedInOnlyDisplay'> ${getLanguageContent("Upload Data to")} ${localStorage.getItem("username")}</button>
<button onclick="login(localStorage.getItem('username'), localStorage.getItem('pw'))" class='loggedInOnlyDisplay'>${getLanguageContent("Download Data from")} ${localStorage.getItem("username")}</button>
<br>
<button onclick="logout()" class="loggedInOnlyDisplay">Log Out</button>

</div>


</div>






</div>






<div class="sidebarApp hidden" id="newTabGroup">


<div class="miniTabContentContainer">
<div class="miniTabContainer">
<div class="miniTab">New Tab in Group</div>
<div class="miniTab">Find in Page</div>
<div class="miniTab">Control</div>
<div class="miniTab">LangTools</div>
</div>


<div class="miniContent">

<h3>New Tab in Tab Group:</h3>
<input placeholder="Enter Tab Group name">
<button onclick=" let gName = safenClassName(this.parentElement.querySelector('input').value); if (gName === ''){ gName = 'Untitled'; }  newTab(homepage, gName); this.parentElement.querySelector('pre').innerHTML+='<br>'+gName; toggleNewTabGroup()">Add</button>
<p>Recently used Tab Group Names:</p>
<pre id="recentlyUsedNames"></pre>

</div>


<div class="miniContent">

<div>

<h3>Find in Page:</h3>

<input placeholder="Search in page" style="width:70%;">
<button onclick="findInPage(this.parentElement.querySelector('input').value, this.parentElement.querySelector('input[type=checkbox]').checked)">Find</button>
<button onclick="document.querySelector('.activeWebview').stopFindInPage('clearSelection')">Stop</button>
<br>
<input type="checkbox">
${getLanguageContent("Match Case")}
</div>

</div>



<div class="miniContent">



<h3>Control:</h3>



<p>Volume Control:</p>
<input type="range" oninput="setVolume(this.value)" min="0" max="10" value="10" style="width:80%;"><br>
<button onclick="this.parentElement.querySelector('input[type=range]').value = 10; setVolume(10)">Reset</button>
<br>
<hr>

<p>Zoom Control:</p>
<input type="range" oninput="document.querySelector('.activeWebview').setZoomLevel(this.value / 100)" min="-300" max="300" value="10" style="width:80%;"><br>
<button onclick="this.parentElement.querySelectorAll('input[type=range]')[1].value = 0; document.querySelector('.activeWebview').setZoomLevel(0)">Reset</button>
<br>
<hr>

<p>Audio Speed Control:</p>
<input type="range" oninput="setAudioSpeed(this.value)" min="1" max="16" value="1" style="width:80%;">
<br>
<button onclick="setAudioSpeed(1); this.parentElement.querySelectorAll('input[type=range]')[2].value = 1;">Reset</button>
<br>






</div>




<div class="miniContent">

<h3>LangTools:</h3>


<fieldset>

<legend>Swadesh List Finder</legend>

<input placeholder="Enter Language name..." style="width:60%;">

<button onclick="newTab('https://en.wiktionary.org/w/index.php?search=Appendix%3A'+this.parentElement.querySelector('input').value+'+Swadesh+list&title=Special:Search&ns0=1', 'LangTools')">Search</button>

</fieldset>

<br><br>

<fieldset>

<legend>Wikitionary Search</legend>

<input placeholder="Enter Search terms..." style="width:60%;">

<button onclick="newTab('https://en.wiktionary.org/w/index.php?search=%20'+this.parentElement.querySelector('input').value+'+&title=Special:Search&ns0=1', 'LangTools')">Search</button>

</fieldset>

<br><br>

<fieldset>

<legend>Sound Change(s) Applier:</legend>
<input placeholder="Enter word"><br>
<textarea placeholder="Enter Sound Changes (e.g. r > u or for r at the beginning it is *r > u or only the end: r* > u)" style="height:300px;" id="soundChangeProcess" oninput="localStorage.setItem('soundChangeProcess', this.value)"></textarea>
<br>
<button onclick="this.parentElement.querySelector('pre').innerHTML+=soundChangeProcess(this.parentElement.querySelector('input').value, this.parentElement.querySelector('textarea').value)+'\\n'">Apply</button>
<br>
<pre></pre>
<button onclick="this.parentElement.querySelector('pre').innerHTML=''">Clear</button>

</fieldset>

<br><br>

<fieldset>

<legend>Google Translate redirect:</legend>
<select>
<option value="en">English</option>
<option value="vi">Vietnamese</option>
<option value="ka">Georgian</option>
<option value="de">German</option>
<option value="nl">Dutch</option>
<option value="sr">Serbian</option>
<option value="fr">French</option>
<option value="hy">Armenian</option>
<option value="el">Greek</option>
<option value="sk">Slovak</option>
<option value="ja">Japanese</option>
<option value="ne">Nepali</option>
<option value="cnh">Hakha Chin</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="zh-CN">Chinese (Simple)</option>
<option value="hi">Hindi</option>
<option value="hu">Hungarian</option>
<option value="ru">Russian</option>
<option value="es">Spanish</option>
<option value="bn">Bengali</option>
<option value="mn">Mongolian</option>
<option value="ar">Arabic</option>
<option value="crh-Latn">Crimean Tatar (Latin)</option>
</select>
 -> 
<select>
<option value="vi">Vietnamese</option>
<option value="ka">Georgian</option>
<option value="de">German</option>
<option value="nl">Dutch</option>
<option value="en">English</option>
<option value="sr">Serbian</option>
<option value="fr">French</option>
<option value="hy">Armenian</option>
<option value="el">Greek</option>
<option value="sk">Slovak</option>
<option value="ja">Japanese</option>
<option value="ne">Nepali</option>
<option value="cnh">Hakha Chin</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="zh-CN">Chinese (Simple)</option>
<option value="hi">Hindi</option>
<option value="hu">Hungarian</option>
<option value="ru">Russian</option>
<option value="es">Spanish</option>
<option value="bn">Bengali</option>
<option value="mn">Mongolian</option>
<option value="ar">Arabic</option>
<option value="crh-Latn">Crimean Tatar (Latin)</option>
</select>
<br>
<button onclick="newTab('https://translate.google.com/?sl='+this.parentElement.querySelector('select').value+'&tl='+this.parentElement.querySelectorAll('select')[1].value+'&op=translate', 'LangTools')">Go!</button>

</fieldset>


<br><br>
<fieldset>
<legend>Choose Language for AutoBrowser:</legend>
<select onchange="localStorage.setItem('currentLanguage', this.value); window.location.reload()" id="languageSelector">
<option value="0">English</option>
<option value="1">Tiếng Việt</option>
<option value="2">Кродо Бахмут</option>
</select>
</fieldset>

<br><br>
<fieldset>
<legend>Random Swadesh List Word:</legend>
<div>
<button onclick='this.parentElement.querySelector("p").innerText=randomSwadeshListWordGenerator(this.parentElement.querySelector("select").value)'>Randomize swadesh word</button>
<select>
<option value="100">100</option>
<option value="207">207</option>
</select>
<p></p>
</div>
</fieldset>


<br><br>



<fieldset class='disableIfNoAutoId'>

<legend>Page Translation:</legend>
<span>From:</span>
<select>
<option value="en">English</option>
<option value="vi">Vietnamese</option>
<option value="ka">Georgian</option>
<option value="de">German</option>
<option value="nl">Dutch</option>
<option value="sr">Serbian</option>
<option value="fr">French</option>
<option value="hy">Armenian</option>
<option value="el">Greek</option>
<option value="sk">Slovak</option>
<option value="ja">Japanese</option>
<option value="ne">Nepali</option>
<option value="cnh">Hakha Chin</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="zh-CN">Chinese (Simple)</option>
<option value="hi">Hindi</option>
<option value="hu">Hungarian</option>
<option value="ru">Russian</option>
<option value="es">Spanish</option>
<option value="bn">Bengali</option>
<option value="mn">Mongolian</option>
<option value="ar">Arabic</option>
<option value="crh-Latn">Crimean Tatar (Latin)</option>
</select>
<span> to </span>
<select>
<option value="vi">Vietnamese</option>
<option value="ka">Georgian</option>
<option value="de">German</option>
<option value="nl">Dutch</option>
<option value="en">English</option>
<option value="sr">Serbian</option>
<option value="fr">French</option>
<option value="hy">Armenian</option>
<option value="el">Greek</option>
<option value="sk">Slovak</option>
<option value="ja">Japanese</option>
<option value="ne">Nepali</option>
<option value="cnh">Hakha Chin</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="zh-CN">Chinese (Simple)</option>
<option value="hi">Hindi</option>
<option value="hu">Hungarian</option>
<option value="ru">Russian</option>
<option value="es">Spanish</option>
<option value="bn">Bengali</option>
<option value="mn">Mongolian</option>
<option value="ar">Arabic</option>
<option value="crh-Latn">Crimean Tatar (Latin)</option>
</select>
<br>
<button onclick="pageTranslation(this.parentElement.querySelector('select').value, this.parentElement.querySelectorAll('select')[1].value)">Translate</button>

</fieldset>




</div>

</div>






</div>



<div style="display:flex; align-items:center; justify-content:center;" id="tabbarAndBar">


<div style="display:flex; align-items:center; justify-content:left; width:100%;">

<img src="${localStorage.getItem("profilepicture")}" alt="${localStorage.getItem("username")}" height="50" width="50" draggable="false" class="loggedInOnlyDisplay" style="-webkit-app-region: no-drag !important;" onclick="openAutoID();">

<div id="tabbar">
<div id="tabContainer"></div>
<div class="tab" style="font-size:1.4rem; width:30px; height:30px; margin-left:5px;" id="newTabBtn" onclick="newTab(homepage)"><p><i class="fa-regular fa-square-plus"></i></p></div>

<!-- <div style="width:24%;" id="extraTabMargin"></div> -->
</div>

<button onclick="window.electronAPI.restore(); this.classList.add('hidden'); document.getElementById('maximizeBtn').classList.remove('hidden')" class="actionBtn hidden" id="restoreBtn"><i class="fa-solid fa-window-restore"></i></button>
<button onclick="window.electronAPI.maximize(); this.classList.add('hidden'); document.getElementById('restoreBtn').classList.remove('hidden')" class="actionBtn" id="maximizeBtn"><i class="fa-regular fa-window-maximize"></i></button>
<button onclick="window.close()" class="actionBtn" id="closeBtn"><i class="fa-solid fa-xmark"></i></button>
</div>
<div style="display:flex; align-items:center; justify-content:center; width:100%; overflow:hidden;">
<input id="bar" placeholder="">
<button onclick="toggleMenu()" class="barBtn" id="toggleMenuBtn"><i class="fa-solid fa-bars"></i></button>
<button onclick="document.querySelector('#sidebar').classList.toggle('sidebarHidden'); if (document.querySelector('#sidebar').classList.contains('sidebarHidden')){ document.documentElement.style.setProperty('--sidebarWidth', '0px'); clearSidebars(null) } else { document.documentElement.style.setProperty('--sidebarWidth', '45px'); }" class="barBtn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-layout-sidebar-inset" viewBox="0 0 16 16">
  <path d="M14 2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2z"/>
  <path d="M3 4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>
</svg></button>
</div>

</div>
`;

if (currentLanguage > 0){
for (let i = 0; i < languages[currentLanguage].split("\n").length; i++){
	let element = languages[currentLanguage].split("\n")[i];
	if (!element.split("=")[1]){ continue; }
	newContainerEl.innerHTML = newContainerEl.innerHTML.replaceAll(">"+element.split("=")[0]+"<", ">"+element.split("=")[1].split(";")[0]+"<").replaceAll("'"+element.split("=")[0]+"'", "'"+element.split("=")[1].split(";")[0]+"'").replaceAll("\""+element.split("=")[0]+"\"", "\""+element.split("=")[1].split(";")[0]+"\"");
}
}

newContainerEl.id = "root_container";
document.body.appendChild(newContainerEl);
// newSidebarPage("https://wikipedia.org/");

updateAddressBarPlaceholder();







if (!localStorage.getItem("data")){
    localStorage.setItem("data", `${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}%%%${homepage}%%%${searchURL}%%%${lastClosedTab}%%%${browsingHistory}%%%${incognito}%%%${showBottomTitle}`);
    // notify("Welcome to AutoBrowser!", 2000, "100vh", "0", false);

    // setTimeout(() => {
    // notify("AutoBrowser is a fast, open source, private, secure and forkable Web Browser.", 8000, "100vh", "0", false);
    // }, 2000);

    // setTimeout(() => {
    // notify("Settings will be opened so you can customize AutoBrowser.<br><br> (This Introduction only appears on the first ever startup of AutoBrowser)", 5000, "100vh", "0", false);
    // toggleSettings();
    // }, 10000);
    setTimeout(() => {
		newDivTab("about:id", "Optional Step", "<div><img src='https://cdn.pixabay.com/photo/2020/04/04/03/42/space-5000696_1280.png' alt='Computer Space rocket' height='120'><br><h1>Get started with your AutoID Account:</h1><br></div>"+formCode.replaceAll('below', 'on the right'), "Welcome", "https://cdn.pixabay.com/photo/2015/12/22/04/00/photo-1103597_1280.png");
        newTab(`data:text/html;base64,${btoa(welcomePageCode)}`, "Welcome");
    }, 1000);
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
	updateAddressBarPlaceholder();
    document.querySelector("select").value = sCookie[2];
    if (document.querySelector("select").value == ''){
    document.querySelector("#customSearchEngineInput").value = sCookie[2];
    }
}

document.querySelector("#history input[type=checkbox]").checked = incognito;

if (!localStorage.getItem("sidebarPages")){
    localStorage.setItem("sidebarPages", "");
} else {
    let urls = localStorage.getItem("sidebarPages").split("%%%");
    for (let i = 0; i < urls.length; i++) {
        let element = urls[i];
		setTimeout(() => {
        newSidebarPage(element);
		}, 500);
    }
}

if (localStorage.getItem('openLastOpenTabs')){
openLastOpenTabs = eval(localStorage.getItem('openLastOpenTabs'));
}





}



function runMiniLoop(elementToCheck){
for (let i = 0; i < elementToCheck.querySelectorAll(".miniTabContentContainer").length; i++) {
    let element = elementToCheck.querySelectorAll(".miniTabContentContainer")[i];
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
}




function postStartup(){

document.getElementById("languageSelector").value = currentLanguage;

// if (user.un && user.pw){
//     closeAllTabs(true);
//     login(user.un, user.pw);

// }


if (openLastOpenTabs){
    document.getElementById("openLastOpenTabsCheckBox").checked = true;
}

if (localStorage.getItem("readOpenBtn") == "true"){
    document.getElementById("readOpenBtn").classList.remove("hidden");
}


      const picker = document.querySelector('hex-color-picker');
  picker.addEventListener('color-changed', (event) => {
    // get updated color value
    const newColor = event.detail.value;
    document.documentElement.style.setProperty('--theme', newColor);
	save('data');
  });

  

runMiniLoop(document);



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

}


if (localStorage.getItem("soundChangeProcess")){
    document.getElementById("soundChangeProcess").value = localStorage.getItem("soundChangeProcess");
}

if (localStorage.getItem("homeBtn") === "true"){
	document.getElementById("homeBtn").classList.remove("hidden");
}
if (localStorage.getItem("disableConsole")){
	document.querySelector("#disableConsole").checked = eval(localStorage.getItem("disableConsole"));
}

if (!localStorage.getItem("username")){
for (let i = 0; i < document.querySelectorAll(".loggedInOnlyDisplay").length; i++){
	document.querySelectorAll(".loggedInOnlyDisplay")[i].style.display="none";
}
for (let i = 0; i < document.querySelectorAll(".disableIfNoAutoId").length; i++){
	document.querySelectorAll(".disableIfNoAutoId")[i].disabled="true";
	document.querySelectorAll(".disableIfNoAutoId")[i].style.filter="grayscale(100%)";
	document.querySelectorAll(".disableIfNoAutoId")[i].innerHTML += "<br>"+getLanguageContent(" - Requires to be Logged In with AutoID - ");
}
}



document.getElementById("bookmarks").innerHTML = bookmarks;

}


startup();
postStartup();


