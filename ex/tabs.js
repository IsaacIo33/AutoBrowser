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


// runHomePageJS

function runHomePageJS(webview){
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

                webview.executeJavaScript(`

                    function newTab(url){
						document.title = "ITISTIMETOREDIRECTAUTOHOME"+url;
						document.title = "New Tab";
                    }

                    let newStyle = document.createElement("style");
                    newStyle.textContent = \`


                    body {
                    user-select:none;
                    background-image: radial-gradient(${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}, white);
                    background-size:100vw 100vh;
                    }
					
					* {
						font-family: system-ui, -apple-system, sans-serif;
					}

                    
                    
                    #bookmarks {
                    display:grid;
                    grid-template-columns:minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
                    width:100%;
                    height:fit-content;
                    }


                    div a {
                    background-color:#ffffff88;
                    font-family:system-ui, sans-serif;
                    display:block;
                    cursor:pointer;
                    width:98%;
                    height:120px;
                    margin:5px;
                    display:flex;
                    align-items:center;
                    transition:0.2s;
                    justify-content:space-around;
                    border-radius:25px;
                    flex-direction:column;
                    }

                    div a img {
                    height:50px;
                    }

                    div a:hover {
                    transform: translateY(-4px);
                    }
                    

                form input {
                    border-radius:50px;
                    box-shadow:2px 2px 3px lightgray;
                    transition:0.2s;
                    border:none;
                }

                form input:hover {
                    transform: translateY(-2px);
                }



                    
                    \`;
                    document.body.appendChild(newStyle);


                    document.body.querySelector('img').style.display='none';

                    document.body.innerHTML+='<br><br>';
					
                    let newHistory = document.createElement("div");
                    newHistory.id="bookmarks";
                    newHistory.innerHTML += \`${bookmarks.replaceAll('`', '\\`').replaceAll("<br>", "")}\`;
					if (${!webview.parentElement.classList.contains('sidebarApp')}){
                    document.body.appendChild(newHistory);
					}

                    document.querySelector("form").action="${searchURL.split("?")[0]}";
                    document.querySelector("form").querySelectorAll("input")[1].placeholder="Search with ${sName}";
                    if (!document.querySelector("form").querySelectorAll("input")[1].placeholder.endsWith("UDM14")){
                    document.querySelector("form").querySelector("input").remove();
                    }

    document.addEventListener("dragstart", (event) => {
    if (event.target.tagName.toLowerCase() == "img"){
        event.preventDefault();
    }
});

                `);
}

// newTab function:

function newTab(url, tabParent){
    deselectTabs();
    let inOrder = tabs.length + 1;
	let nid = inOrder - 1;
	
	let newTabObj = { // zuzu1
	id: nid,
	favicon: null,
	title: `Tab ${inOrder}`,
	active: true,
	root: tabParent
	};
	
	tabs.push(newTabObj);

    if (url !== homepage){
        addNewUrlToHistory(url);
    }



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
            newInput.style.zIndex="10";
            newInput.classList.add("urlPreview");
            document.getElementById("root_container").prepend(newInput);
            }
        } else if (document.querySelector(".urlPreview")) {
            // updateAddress = true;
            // addressBarEl.removeAttribute("style");
            document.querySelector(".urlPreview").outerHTML='';
        }
    });

    newWebview.addEventListener("console-message", (event) => {
        browserConsoleLog += `\n [Level ${event.level} on Line ${event.line}] ${event.message}`;
		document.getElementById("browserConsoleLog").innerText = browserConsoleLog;
    });

    newWebview.addEventListener("will-navigate", (event) => {
        let url = event.url;
          if (!incognito){
            addNewUrlToHistory(url);
        }
    });

    newWebview.addEventListener("page-favicon-updated", (event) => {
        newTabObj.favicon=`${event.favicons[0]}`;
        updateTabs();
    });

    toUpdate = false;

    newWebview.addEventListener("dom-ready", () => {
        toUpdate = true;
        if (toUpdate && newWebview.getURL().startsWith("https://isaacio33.github.io/auto-start-page/addons.html?downloadUrl")){
        let result = newWebview.getURL().split("?downloadUrl=")[1];
       newWebview.loadURL(newWebview.getURL().split("?downloadUrl=")[0]);
        newSidebarPage(result);
        }
    });
	
	newWebview.addEventListener("did-finish-load", () => {
		setTimeout(() => {
		updateTabs();
		}, 50);
	});



    newWebview.addEventListener("page-title-updated", (event) => {
		let openNewTabWhenDone = false;
		let titleToUse = event.title;
		if (event.title.includes("ITISTIMETOREDIRECTAUTOHOME") && newWebview.getURL().includes("isaacio33.github.io")){ openNewTabWhenDone = true; }
        event.title = event.title.slice(0, 14);
		if (!openNewTabWhenDone){
        newTabObj.title=event.title.replaceAll(" ", "&nbsp;");
		}
        updateTabs();
		if (openNewTabWhenDone){
			newTab(titleToUse.split("ITISTIMETOREDIRECTAUTOHOME")[1]);
		}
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
		
		

let newNewStyle = document.createElement("style");
newNewStyle.textContent = \`

*::-webkit-scrollbar {
    width: 5px;
    border-radius: 0;
    background-color: lightgray;
    cursor: default;
}

*::-webkit-scrollbar:active {
    width: 10px;
}

*::-webkit-scrollbar-thumb {
    background-color: gray;
    cursor: default;
}

*::-webkit-scrollbar-thumb:hover {
    cursor: grab;
}

*::-webkit-scrollbar-thumb:active {
    cursor: grabbing;
}

*::-webkit-scrollbar-button {
    background-color: transparent;
}

\`;
document.body.appendChild(newNewStyle);



        
            `);
            if (newWebview.getURL().toLowerCase().trim().includes("https://isaacio33.github.io/auto-start-page/") && !newWebview.getURL().toLowerCase().trim().includes("addons.html")){
               runHomePageJS(newWebview);

            } else if (newWebview.getURL().toLowerCase().trim().startsWith("https://isaacio33.github.io/auto-start-page/addons")){
				newWebview.insertCSS(`
				     body {
                    user-select:none;
                    background-image: radial-gradient(${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}, white);
                    background-size:100vw 100vh;
                    }
					
					* {
						font-family: system-ui, -apple-system, sans-serif;
					}

                    
                    
 


                    .addon {
                    background-color:#ffffff88 !important;
                    font-family:system-ui, sans-serif;
                    display:block;
                    cursor:pointer;
                    width:400px !important;
                    height:180px !important;
                    margin:5px;
                    display:flex;
                    align-items:center;
                    transition:0.2s;
                    justify-content:space-around;
                    border-radius:25px;
                    flex-direction:column;
                    }
					
					.addon img {
						width:50px !important;
					}

        
                     .addon:hover {
                    transform: translateY(-4px);
                    padding:2px !important;
                    }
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

function newDivTab(url, title, content, tabParent, favicon){
    deselectTabs();
    let inOrder = tabs.length + 1;
	let nid = inOrder - 1;
	
	let newTabObj = { // zuzu1
	id: nid,
	favicon: favicon,
	title: title,
	active: true,
	root: tabParent
	};
	
	tabs.push(newTabObj);

    if (url !== homepage){
        addNewUrlToHistory(url);
    }



    let newWebview = document.createElement("div");
	newWebview.innerHTML=content;
	newWebview.classList.add("divWebview");
    newWebview.classList.add("webview");
    newWebview.classList.add("activeWebview");
    newContainerEl.appendChild(newWebview);
	
	newWebview.getURL = function (){
		return url;
	}
	

	newWebview.getTitle = function (){
		return title;
	}
	
	newWebview.canGoBack = function (){
		return false;
	}
	
	newWebview.canGoForward = function (){
		return false;
	}

	newWebview.isLoading = function (){
		return false;
	}


setTimeout(() => {
updateTabs();
}, 20);

}

function searchTabs(query, openTabIndex){

    if (openTabIndex || openTabIndex == 0){
        deselectTabs();
        tabs[openTabIndex].active = true;
        document.querySelectorAll(".webview")[openTabIndex].style.display="flex";
        document.querySelectorAll(".webview")[openTabIndex].classList.add("activeWebview");
        updateTabs();
        return;
    }

    let htmlContent = "";
    for (let i = 0; i < tabs.length; i++) {
        let element = tabs[i].title.toLowerCase(); // zuzu18ProMax
        query = query.toLowerCase();
        if (element.replaceAll("&nbsp;", " ").includes(query)){
        htmlContent += `<br><p onclick="searchTabs(null, ${i})" class="tabInSearch">${tabs[i].title}</p>`;
        }
    }
    if (query == ""){
        htmlContent = "";
    }
    document.getElementById("searchTabs").innerHTML = htmlContent;
}
