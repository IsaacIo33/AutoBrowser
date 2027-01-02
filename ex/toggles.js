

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
	setTimeout(() => {
    document.querySelector(".activeWebview").executeJavaScript(`document.reading`).then(result => {
		console.log(result);
    if (result){
        document.getElementById("readOpenBtn").classList.add("active");
    } else {
        document.getElementById("readOpenBtn").classList.remove("active");
    }
    }).catch(err => console.error(err));		
	}, 200);

	
}

    function closeThisTab(id){
        deselectTabs();
        let newWebview = document.querySelectorAll(".webview")[id];
        lastClosedTab = newWebview.getURL();
    newWebview.outerHTML="";
	let thisIndex = id;
	tabs.splice(id, 1);
	setTimeout(() => {
	deselectTabs();
	if (tabs[thisIndex - 1]){
    tabs[thisIndex - 1].active = true;
	} else if (tabs[0]) {
    tabs[0].active = true;
	}
	setTimeout(() => {
		updateTabs();
		if (tabs.length == 0){
			setTimeout(() => {
				window.close();
			}, 250);
		}
	}, 80);
	}, 20);
    }


	function setHiddenTabsForGroup(theRoot, targetState){
				for (let k = 0; k < tabs.length; k++){
						if (tabs[k].root === theRoot){
							tabs[k].tabIsHidden = targetState;
						}
				}
	}

// To update tabs: 


function updateTabs(){
// zuzu2



for (let i = 0; i < tabs.length; i++){
let ce = tabs[i];
tabs[i].id = i;
if (toUpdate && document.querySelectorAll(".webview")[i].getURL().startsWith("view-source:")){
    tabs[i].title = getLanguageContent("Source Code");
} else if (toUpdate && document.querySelectorAll(".webview")[i].getURL().startsWith("file:") && tabs[i].title.split(" ")[0] == "Tab" && (tabs[i].title.split(" ")[1] == "0" || Number(tabs[i].title.split(" ")[1]))){
    tabs[i].title = document.querySelectorAll(".webview")[i].getURL();
}
}


function updateAddressBarValue(){

    if (toUpdate && document.activeElement !== addressBarEl && updateAddress && document.querySelector(".activeWebview")){
        if (document.querySelector(".activeWebview").getURL() !== "https://isaacio33.github.io/auto-start-page/" && document.querySelector(".activeWebview").getURL() !== `data:text/html;base64,${btoa(welcomePageCode)}` && addressBarEl.value !== document.querySelector(".activeWebview").getURL()){
             addressBarEl.value = document.querySelector(".activeWebview").getURL();
        }  else if (document.querySelector(".activeWebview").getURL() == "https://isaacio33.github.io/auto-start-page/") {
            addressBarEl.value = "";
        } else if (document.querySelector(".activeWebview").getURL() == `data:text/html;base64,${btoa(welcomePageCode)}`) {
            addressBarEl.value = "about:welcome";
        }
    }
	
	
}

updateAddressBarValue();

	if (document.querySelector(".activeWebview")){
		// Code taken from update function:
    if (document.querySelector(".activeWebview").getURL().startsWith("http:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Insecure HTTP";
    } else if (document.querySelector(".activeWebview").getURL().startsWith("https:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Secure HTTPS";
    } else if (document.querySelector(".activeWebview").getURL().startsWith("file:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Local File";
    } else {
        document.getElementById("httpStatusDevToolParagraph").innerText = "Unknown Security";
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
	// New Written Code:
	
	
	}





document.getElementById("tabContainer").innerHTML='';
for (let i = 0; i < tabs.length; i++){
let ce = tabs[i];

let toAppendTo = document.getElementById("tabContainer");

if (ce.root){
if (!document.querySelector(`.group_${ce.root}`)){
let newGroup = document.createElement("div");
let newLabel = document.createElement("p");
newLabel.textContent = ce.root;
newLabel.style.padding="3px";
newLabel.style.backgroundColor="white";
newLabel.style.margin="3px";
newLabel.style.margin="3px";
newLabel.addEventListener("mousedown", () => {
	let targetState = !ce.tabIsHidden;
	setHiddenTabsForGroup(ce.root, targetState);
			updateTabs();
			return;
});
newGroup.prepend(newLabel);
let newButton = document.createElement("button");
newButton.innerHTML=`<i class="fa-regular fa-square-plus"></i>`;
newButton.classList.add("newGroupTabBtn");
newButton.addEventListener("click", () => {
	newTab(homepage, ce.root);
});
newGroup.appendChild(newButton);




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
    newTabEl.title = newWebview.getTitle();
    let newTabAlignmentContainerEl = document.createElement("div");
    newTabAlignmentContainerEl.style.width = "fit-content";
    newTabAlignmentContainerEl.style.height = "100%";
    newTabAlignmentContainerEl.style.display = "flex";
    newTabAlignmentContainerEl.style.alignItems = "center";
    newTabAlignmentContainerEl.style.justifyContent = "space-evenly";
    newTabEl.appendChild(newTabAlignmentContainerEl);
	if (newWebview.getAttribute("partition") == "guest"){
		newTabEl.classList.add("incognitoTab");
	}
    if (!ce.pinned){
    newTabAlignmentContainerEl.innerHTML=`<span>${ce.title}</span>`;
    if (newWebview == document.querySelector(".activeWebview")){
    document.getElementById("pinCurrentTabButton").innerText = getLanguageContent("Pin current Tab");
    }
    } else {
        newTabEl.style.width="40px";
    if (newWebview == document.querySelector(".activeWebview")){
    document.getElementById("pinCurrentTabButton").innerText = getLanguageContent("Unpin current Tab");
    }
    newTabEl.classList.add("pinned");
    }
    newTabEl.classList.add("tab");
    newTabEl.classList.add("websiteTab");
	// newTabEl.style.backgroundImage = ce.favicon;

        
          if (ce.favicon !== null) {
            let newIconEl = document.createElement("img");
            if (!unWorkingFaviconUrls.includes(ce.favicon)){
            newIconEl.src = ce.favicon;
            if (!workingFaviconUrls.includes(ce.favicon)){
            newIconEl.style.display = "none";
            }
            newTabAlignmentContainerEl.prepend(newIconEl);
            }
  
            newIconEl.addEventListener("load", () => {
                newIconEl.style.display = "inline";
                workingFaviconUrls.push(ce.favicon);
            });


            newIconEl.addEventListener("error", () => {
              newIconEl.outerHTML = "";
            unWorkingFaviconUrls.push(ce.favicon);
            });
          }
        

	if (ce.active){
    newTabEl.classList.add("active");
	newWebview.classList.remove("hidden");
	newWebview.classList.add("activeWebview");
	newWebview.style.display = "flex";
	}
	
	
	
	
	// Appending tab:
	if (!ce.tabIsHidden){
    if (ce.pinned){
    toAppendTo.prepend(newTabEl);
    } else {
    toAppendTo.appendChild(newTabEl);
    }
	} else if (toAppendTo.classList.contains("group")){
		toAppendTo.querySelector("button").style.display="none";
	}
	
	
    newTabEl.addEventListener("mousedown", (event) => {
        if (event.button === 1){
            closeThisTab(ce.id);
        } else if (event.button === 2){
			tabs[i].pinned = !tabs[i].pinned;
			updateTabs();
		}
    deselectTabs();
    newWebview.classList.add("activeWebview");
    newWebview.style.display='flex';
    newTabEl.classList.add("active");
    if (!tabs[i]){
        updateTabs();
        return;
    }
	tabs[i].active = true;
	setTimeout(() => {
		updateTabs();
	}, 10);
    });
	
	
    let newCloseBtn = document.createElement("button");
    newCloseBtn.innerHTML='<i class="fa-solid fa-xmark"></i>';
    if (!ce.protected && !ce.pinned){
    newTabEl.appendChild(newCloseBtn);
    }



	    newCloseBtn.addEventListener("mousedown", () => {
closeThisTab(ce.id);
    });






updateAddressBarValue();
	
}

save('tabs');

}


// Protected Tab functions:

function setAllAsProtected(){
    for (let i = 0; i < tabs.length; i++) {
        let element = tabs[i];
        tabs[i].protected = true;
    }
    updateTabs();
}

function toggleCurrentTabAsProtected(){
    let currentTabIndex;
    for (let i = 0; i < document.querySelectorAll(".tab").length; i++) {
        let element = document.querySelectorAll(".tab")[i];
        if (element == document.querySelector(".active.tab")){
             currentTabIndex = i;
        }
    }
    tabs[currentTabIndex].protected = !tabs[currentTabIndex].protected;
    updateTabs();
}

function snapSiteToNotes(){
    document.querySelector(".activeWebview").executeJavaScript(`document.body.innerHTML`).then(result => {
        if (result){
			document.getElementById("noteDiv").innerHTML+=`${result}`;
			localStorage.setItem("noteData", document.getElementById("noteDiv").innerHTML);
        }
    }).catch(err => console.error(err));
}

function toggleMenu(){
    if (!menuInTransition){
    if (!document.getElementById("menu")){
    let newMenu = document.createElement("div");
    newMenu.id="menu";
    newMenu.innerHTML = menuHTML;
    setTimeout(() => {
        menuInTransition = true;
        newMenu.style.height="calc(100% - 160px)";
        newMenu.style.width="40%";
        newMenu.style.marginLeft="59%";
        setTimeout(() => {
            menuInTransition = false;
        }, 500);
    }, 1);
    document.body.prepend(newMenu);
    } else {
        setTimeout(() => {
        menuInTransition = true;
        document.getElementById("menu").style.height="0px";
        document.getElementById("menu").style.width="0%";
        document.getElementById("menu").style.marginLeft="100%";
        setTimeout(() => {
        document.getElementById("menu").outerHTML = '';
        menuInTransition = false;
        }, 500);
        }, 1);
    }
    }
}


function togglePinCurrentTab(){
    for (let i = 0; i < tabs.length; i++) {
        let element = tabs[i];
        if (document.querySelectorAll(".webview")[i] == document.querySelector(".activeWebview")){
            tabs[i].pinned = !tabs[i].pinned;
            updateTabs();
        }
        
    }
}



