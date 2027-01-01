
/*
// Update and often functions:

function update(){ // Around 28 lines of code ONLY!!

}

let updateTime = 200;

if (navigator.deviceMemory < 8){
updateTime = 800;
}

setInterval(update, updateTime);

*/

function updateBookmarks(){
    let bookmarksToText = bookmarks;
    if (bookmarksToText == ""){
        bookmarksToText = "No Bookmarks...";
    }
    if (document.getElementById("bookmarks").innerHTML !== bookmarksToText){
    document.getElementById("bookmarks").innerHTML = bookmarksToText;
    }
}





// End of Update and Often functions



setTimeout(() => {
    if (!localStorage.getItem("tabs")){
    newTab(homepage);
    }
}, 100);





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
    newWebviewEl.setAttribute("lastId", lastId);
    newWebviewEl.style.overflow="hidden";
    newWebviewEl.innerHTML=`
    <button onclick="this.parentElement.querySelector('webview').reload()" style="width:5%;"><i class="fa-solid fa-rotate-right"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goBack()" style="width:5%;"><i class="fa-solid fa-chevron-left"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goForward()" style="width:5%;"><i class="fa-solid fa-chevron-right"></i></button>
    <input placeholder="Enter URL..." style="width:58%; height:15px;">
    <button onclick="document.querySelectorAll('.newSidebarPages')[Number(this.parentElement.getAttribute('lastId'))-1].click()" style="width:5%;"><i class="fa-solid fa-backward"></i></button>
    <button onclick="document.querySelectorAll('.newSidebarPages')[Number(this.parentElement.getAttribute('lastId'))+1].click()" style="width:5%;"><i class="fa-solid fa-forward"></i></button>
    <button onclick="clearSidebars(); newTab(this.parentElement.querySelector('webview').getURL()); this.parentElement.classList.add('hidden')" style="width:5%;"><i class="fa-solid fa-file-export"></i></button>
    <webview src="${url}" installAddonId="${url}" style="height:calc(100% - 17px); width:100%; display:flex;" useragent="${useragent}"></webview>`;
    newSidebarPageEl.addEventListener("click", () => {
        clearSidebars(newWebviewEl, newSidebarPageEl);
        newWebviewEl.classList.toggle("hidden");
        newSidebarPageEl.classList.toggle("active"); // newSidebarPageEl
        for (let i = 0; i < document.querySelectorAll(".newSidebarPages").length; i++) {
            let element = document.querySelectorAll(".newSidebarPages")[i];
            if (element == newSidebarPageEl){
                lastId = i;
                newWebviewEl.setAttribute("lastId", i);
            }
        }
    });
    newWebviewEl.querySelector("webview").addEventListener("page-favicon-updated", (event) => {
        newSidebarPageEl.querySelector("img").src = event.favicons[0];
        newSidebarPageEl.querySelector("img").addEventListener("error", () => {
            newSidebarPageEl.querySelector("img").src='https://cdn.pixabay.com/photo/2013/04/01/08/26/browser-98386_1280.png'
        });
		save('miniSidebarBrowsers');
    });
	

	
	
    newWebviewEl.querySelector("webview").addEventListener("did-navigate", (event) => {
        if (newWebviewEl.querySelector("input") !== document.activeElement){
        newWebviewEl.querySelector("input").value = event.url;
		save('miniSidebarBrowsers');
        }
    });
    newWebviewEl.querySelector("webview").addEventListener("dom-ready", (event) => {
        if (newWebviewEl.querySelector("webview").getURL().includes("https://isaacio33.github.io/auto-start-page/")){
        runHomePageJS(newWebviewEl.querySelector("webview"));
		save('miniSidebarBrowsers');
        }
    });
    newWebviewEl.querySelector("input").addEventListener("keydown", (event) => {
        if (event.key == "Enter"){
            newWebviewEl.querySelector("webview").loadURL(newWebviewEl.querySelector("input").value);
			save('miniSidebarBrowsers');
        }
    });
    newSidebarPageEl.addEventListener("contextmenu", () => {
        newSidebarPageEl.outerHTML = '';
        newWebviewEl.outerHTML = '';
		save('miniSidebarBrowsers');
    });
    document.getElementById("miniSidebarBrowserBtnContainer").appendChild(newSidebarPageEl);
    document.getElementById("root_container").prepend(newWebviewEl);
	save('miniSidebarBrowsers');
}




// Notify function for "whats new popup" etc.

function notify(content, end, height, margintop){
    let newPopup = document.createElement("div");
    newPopup.style.position="fixed";
    newPopup.style.width="77%";
    if (!height){ 
    newPopup.style.height="70%";
    } else {
    newPopup.style.height=height;
    }
    if (margintop){
    newPopup.style.marginTop=margintop;
    } else {
    newPopup.style.marginTop="13%";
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
    newPopup.style.borderRadius="10px";
    newPopup.style.zIndex="12";
    newPopup.innerHTML=`<pre style="font-family:system-ui, -apple-system, sans-serif;">${content}<br><br><button onclick="this.parentElement.parentElement.outerHTML=''" style='padding:15px; width:200px; border:none; background-color:var(--theme); border-radius:20px; color:white;'>OK</button></pre>`;
    document.body.prepend(newPopup);
}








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

function setAudioSpeed(value){
    document.querySelector(".activeWebview").executeJavaScript(`
        for (let i = 0; i < document.querySelectorAll("audio, video").length; i++) {
        let element = document.querySelectorAll("audio, video")[i];
        element.playbackRate = ${value};
    }
        `);
}




// Check for updates: 

function checkForUpdates(doNotShow){

let url = versionFetchURL;
// 1. Create the request object
const xhr = new XMLHttpRequest();

// 2. Configure it: GET-request for the URL
xhr.open('GET', url, true);

// 3. Set up a listener for when the request loads
xhr.onload = function() {
  if (xhr.status >= 200 && xhr.status < 300) {
    // Parse the string response into JSON
    const data = xhr.responseText;
    let alertMessage;
let versionOnline = data.split('version = "')[1].split('"')[0];
let localVersion = Number(version.replaceAll(".", ""));
let parsedOnlineVersion = Number(versionOnline.replaceAll(".", ""));;
if (localVersion < parsedOnlineVersion){
document.getElementById("updateBtn").classList.remove("hidden");

alertMessage = "Your version is out of date click the cloud arrow down button to update!";
} else {

alertMessage = "The version you are using is the latest version.";

}

if (!doNotShow){
notify(alertMessage);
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

checkForUpdates(true);




// Bookmarks function:

function addNewBookmark(){
    let faviconCode = "";
    let index = 0;


    for (let i = 0; i < document.querySelectorAll(".webview").length; i++) {
        const element = document.querySelectorAll(".webview")[i];
        if (element == document.querySelector(".activeWebview")){
            index = i;
        }
    }

    if (!unWorkingFaviconUrls.includes(tabs[index].favicon) && tabs[index].favicon !== null){

        faviconCode = `<img src="${tabs[index].favicon}" alt="">`;

    }


    bookmarks += `<br><br><a class="bookmark" onclick="newTab(\`${document.querySelector(".activeWebview").getURL()}\`)">${faviconCode} ${document.querySelector(".activeWebview").getTitle()}</a>`;
    notify("The current webview was added to Bookmarks", 1100);
    localStorage.setItem("bookmarks", bookmarks);

updateBookmarks();

}









function findInPage(query, caseSen){
    document.querySelector(".activeWebview").findInPage(query, {
  forward: true,
  matchCase: caseSen
})
}



// Accounts:

// function updateData(){
//     if (user.un && user.pw){

//     }
// }

function addNewUrlToHistory(url){
browsingHistory = `<p>${url}</p>${browsingHistory}`;
save('data');
    if (updateHistory && lastUpdatedHistory !== browsingHistory){
        lastUpdatedHistory = browsingHistory;
    document.getElementById("historyText").innerHTML = browsingHistory;
    }
}


function login(username, pw){


async function sendPostData() {
  const url = 'https://ioposts.farleyengineeredsolutions.com/auto/data/testgg.php';

  // Prepare the data to send
  const formData = new URLSearchParams();
  formData.append('file', username);
  formData.append('pw', pw);
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      body: formData 
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const resultString = await response.text();
	if (resultString.split("%%%MASTERSEPERATE%%%")[0] === pw){
		if (resultString.split("%%%MASTERSEPERATE%%%")[1]){
		localStorage.setItem("data", resultString.split("%%%MASTERSEPERATE%%%")[1]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[2]){
		localStorage.setItem("bookmarks", resultString.split("%%%MASTERSEPERATE%%%")[2]);
		}
		
		if (resultString.split("%%%MASTERSEPERATE%%%")[3]){
		localStorage.setItem("homeBtn", resultString.split("%%%MASTERSEPERATE%%%")[3]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[3]){
		localStorage.setItem("homeBtn", resultString.split("%%%MASTERSEPERATE%%%")[3]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[4]){
		localStorage.setItem("noteData", resultString.split("%%%MASTERSEPERATE%%%")[4]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[5]){
		localStorage.setItem("sidebarPages", resultString.split("%%%MASTERSEPERATE%%%")[5]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[6]){
		localStorage.setItem("tabs", resultString.split("%%%MASTERSEPERATE%%%")[6]);
		}
		if (resultString.split("%%%MASTERSEPERATE%%%")[7]){
		localStorage.setItem("profilepicture", resultString.split("%%%MASTERSEPERATE%%%")[7]);
		}
localStorage.setItem('username', username);
localStorage.setItem('pw', pw);
		window.electronAPI.relaunch();
	}

  } catch (error) {
    console.error('Fetch failed:', error);
  }
}

sendPostData();


}



async function signup(username, pw, ifNotAlreadyExists){

if (username.replaceAll(" ", "").endsWith(".php")){
	notify("You can't end your username with .php!");
	return;
}

if (ifNotAlreadyExists){
	
  // Prepare the data to send
 //const formData = new URLSearchParams();
  //formData.append('file', username);
 // formData.append('pw', pw);
  
  let url2 = "https://ioposts.farleyengineeredsolutions.com/auto/data/list.php";
  
  
  try {
    const response = await fetch(url2);
	

let resultString = await response.text();
if (resultString.includes(`>${username}<br>`)){
	alert("User with Username already exists!");
	window.electronAPI.relaunch();
	return;
}

  } catch (error) {
	  console.error("Error");
  }

	

  
}

async function run(){
	  const url = 'https://ioposts.farleyengineeredsolutions.com/auto/data/post.php';

    let dataToSave = [pw, localStorage.getItem('data'), localStorage.getItem('bookmarks'), localStorage.getItem('homeBtn'), localStorage.getItem('noteData'), localStorage.getItem('sidebarPages'), localStorage.getItem('tabs'), localStorage.getItem('profilepicture')];


  // Prepare the data to send
  const formData = new URLSearchParams();
  formData.append('filename', username);
  formData.append('wData', dataToSave.join("%%%MASTERSEPERATE%%%"));
  console.log(formData);
  
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      body: formData 
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

let resultString = await response.text();
console.log(resultString);

localStorage.setItem('username', username);
localStorage.setItem('pw', pw);

setTimeout(() => {
	window.electronAPI.relaunch();
}, 500);

  } catch (error) {
    console.error('Fetch failed:', error);
  }

}
run();

}


function logout(){
	if (confirm('Are you sure to log out?')){
		localStorage.removeItem('username');
		localStorage.removeItem('pw');
		window.electronAPI.relaunch(); 
	}
}

function openAutoID(){
	toggleHistory();
	document.getElementById('history').querySelectorAll('.miniTab')[4].click();
}

function search(query){

let webviewIsDiv = document.querySelector(".activeWebview").tagName.toLowerCase() == "div";
let redirectURL;
    if (!addressBarEl.value.includes("://localhost") && !query.startsWith("file:") && (query.includes(" ") || !query.split(".")[1] || query.split(".")[1] == '')){
    redirectURL = searchURL+query
    document.querySelector(".activeWebview").focus();
    } else if (query.startsWith("file:")){
    redirectURL = addressBarEl.value;
    document.querySelector(".activeWebview").focus();
    } else if (!query.startsWith("http")){
    redirectURL = "http://"+query;
    document.querySelector(".activeWebview").focus();
    } else {
    redirectURL = query;
    document.querySelector(".activeWebview").focus();
    }
    if (!incognito){
        addNewUrlToHistory(query);
    }
if (webviewIsDiv){
	newTab(redirectURL);
} else {
	document.querySelector(".activeWebview").loadURL(redirectURL);
}
	
}

async function uploadProfilePicture(){
  try {

    const [fileHandle] = await window.showOpenFilePicker({
      multiple: false,
      types: [
        {
          description: 'Documents & Images',
          accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif']
          }
        }
      ]
    });

    const file = await fileHandle.getFile();


    // 3. Convert the File to a Data URL using FileReader
    const blobUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });


	localStorage.setItem("profilepicture", blobUrl);
	window.electronAPI.relaunch();

  } catch (err) {
    if (err.name !== 'AbortError') {
      console.error('Error:', err);
    }
  }
}