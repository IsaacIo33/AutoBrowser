


document.getElementById("bookmarks").addEventListener("contextmenu", (event) => {
    if (event.target.tagName.toLowerCase() == "a"){
        let brAbove = event.target.previousElementSibling;
        let brAboveAbove = event.target.previousElementSibling.previousElementSibling;
        brAbove.remove();
        brAboveAbove.remove();
    console.log(event.target);
    updateBookmarks = false;
    let link = event.target;
    link.outerHTML='';
    localStorage.setItem("bookmarks", document.getElementById("bookmarks").innerHTML);
    bookmarks = document.getElementById("bookmarks").innerHTML;
    updateBookmarks = true;
    }
});



// Address bar event listener(s):

addressBarEl.addEventListener("keydown", (event) => {
if (event.key.toLowerCase() == "enter"){
    if (!addressBarEl.value.includes("://localhost") && !addressBarEl.value.startsWith("file:") && (addressBarEl.value.includes(" ") || !addressBarEl.value.split(".")[1] || addressBarEl.value.split(".")[1] == '')){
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
        addNewUrlToHistory(addressBarEl.value);
    }
}
});


// Function to close all Tabs

function closeAllTabs(doNotOpen){
    tabs = [];
    let webviews = document.querySelectorAll('.webview');
    for (let i = 0; i < webviews.length; i++) {
        let element = webviews[i];
        element.outerHTML='';
    }
    if (!doNotOpen){
    newTab(homepage, null);
    }
}


// Handle links that open in a new Window to make them open in a new tab instead:

window.electronAPI.onOpenNewTab((url) => {
  if (!incognito){
  addNewUrlToHistory(url);
  }
  newTab(url);
});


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
        if (event.target.innerText.startsWith("http") || event.target.innerText.startsWith("file://") || event.target.innerText.startsWith("data:")){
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
    for (let i = 0; i < document.querySelectorAll(".webview").length; i++) {
        let element = document.querySelectorAll(".webview")[i];
        if (element == document.querySelector(".activeWebview")){
             currentTabIndex = i;
        }
    }
    closeThisTab(currentTabIndex);

    updateTabs();
    } else if (event.key == "f" && event.ctrlKey){
        event.preventDefault();
        toggleNewTabGroup();
        document.querySelector("#newTabGroup").querySelectorAll(".miniTab")[1].click();
    } else if (event.key == "," && event.ctrlKey){
        event.preventDefault();
        toggleSettings();
    } else if (event.key == "p" && event.ctrlKey){
        event.preventDefault();
        document.querySelector(".activeWebview").print();
    }


});



document.addEventListener("dragstart", (event) => {
    if (event.target.tagName.toLowerCase() == "img"){
        event.preventDefault();
    }
});


