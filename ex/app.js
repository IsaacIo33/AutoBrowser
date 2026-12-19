let homepage = "https://isaacio33.github.io/auto-start-page";
let searchURL = "https://search.brave.com/search?q=";
let version = "1.3.12.14.6";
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


let whatsnew = `

 -- Fixed a bug where the Update button didn't work. (IsaacIo33)
 -- You can now open localhost URLs via the Address Bar. (IsaacIo33)
 -- Redesigned the window bar to be on the same row as tabs. (IsaacIo33)
 -- Moved and redesigned the Toggle Sidebar Browser. (IsaacIo33)
 -- Redesigned Sidebar Pages. (IsaacIo33)
 -- Now AutoBrowser doesn't display a blank page when starting up. (IsaacIo33)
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


let languages = [
`

`,
`
Customize=Tùy chỉnh;
Config=cấu hình;
Data=Dữ liệu;
Startup=Bắt đầu;
Tabs/Sidebar=bật/tắt;
Help=giúp đỡ;
Theme Color:=Màu chủ đề;
Website Customize Settings:=Tùy chỉnh cài đặt trang web;
Reset=sắp chữ lại;
Grayscale=thang độ xám;
Mobile Mode=Chế độ di động;
Search Engine:=Công cụ tìm kiếm;
Homepage: (Include https://)=Trang chủ (bao gồm https://);
Custom Search Engine: (Include https://)=Công cụ tìm kiếm tùy chỉnh: (Bao gồm https://);
Select the options to reset:=Chọn các tùy chọn để đặt lại;
Select All=Chọn tất cả;
Deselect All=Đặt tất cả thành chưa chọn;
Settings and History=Cài đặt và Lịch sử;
Mini Sidebar Browser=Trình duyệt thanh bên thu nhỏ;
Tab Data=Dữ liệu tab;
Note Data=ghi chú Dữ liệu;
Bookmarks=Dấu trang;
On Startup=Khi Khởi động;
Tabs and Sidebar:=Các Tab và Thanh bên:;
Restore last closed tab=Khôi phục tab đã đóng gần nhất;
Toggle Home Button=Bật/Tắt nút Trang chủ;
Toggle Title Previews=Bật/Tắt xem trước tiêu đề;
Toggle Records Button=Bật/Tắt nút Bản ghi;
Toggle Print Button=Bật/Tắt nút In;
Toggle Developer Tools Button=Bật/Tắt nút Công cụ dành cho nhà phát triển;
Toggle Reading Mode Button=Nút chuyển đổi chế độ đọc;
Print current tab=In tab hiện tại;
Change current Tab to be Protected=Thay đổi tab hiện tại thành tab được bảo vệ;
Change all Tabs to be Protected=Thay đổi tất cả các tab thành tab được bảo vệ;
Pin current Tab=Ghim tab hiện tại;
Unpin current Tab=Bỏ ghim tab hiện tại;
Close all Tabs=Đóng tất cả các tab;
Print current Page=In trang hiện tại;
About:=Về;
Releases=Phát hành;
Website=Trang web;
Whats New=Có gì mới?;
Credits=Lời cảm ơn;
Repo=Mã nguồn;
Addons=các tính năng bổ sung;
Check for Updates=Kiểm tra cập nhật;
Support:=Ủng hộ:;
Wiki=Wiki;
Announcements=Thông báo;
Developer Tools=Công cụ dành cho nhà phát triển;
Standard=Tiêu chuẩn;
Console=Bảng điều khiển;
Code=Mã;
Security=Bảo mật;
Full Browser Session Console log:=Nhật ký phiên duyệt web đầy đủ:;
Clear=Xóa;
Standard Chrome Developer tools=Công cụ dành cho nhà phát triển Chrome tiêu chuẩn;
View Page Source Code=Xem mã nguồn trang;
Reload ignoring Cache=Tải lại bỏ qua bộ nhớ cache;
Multi-line JavaScript runner: (Runs on active webview)=Trình chạy JavaScript nhiều dòng: (Chạy trên webview đang hoạt động);
Multi-line CSS inserter: (Runs on active webview)=Trình chèn CSS nhiều dòng: (Chạy trên webview đang hoạt động);
Run=Chạy;
Insert=Chèn;
Set User Agent to Default=Đặt User Agent về Mặc định;
Set User Agent to Rendering Engine version=Đặt User Agent thành phiên bản Render Engine;
Set User Agent to Firefox=Đặt User Agent thành Firefox;
Set User Agent to IE=Đặt User Agent thành IE;
Set User Agent to Netscape=Đặt User Agent thành Netscape;
Set User Agent to Netscape 4.79=Đặt User Agent thành Netscape 4.79;
Custom User Agent:=User Agent tùy chỉnh:;
Set User Agent to Default=Đặt User Agent về Mặc định;
Website Security Status=Trạng thái bảo mật trang web;
Secure=Chắc chắn;
Data Reset=Khôi phục dữ liệu;
Records=Bản ghi;
History:=Lịch sử:;
Clear History=Xóa lịch sử;
Bookmarks:=Dấu trang:;
Clear Bookmarks=Xóa dấu trang;
Notes:=Ghi chú:;
Tabs:=Tab:;
New Tab in Tab Group:=Mở tab mới trong nhóm tab:;
Recently used Tab Group Names:=Tên nhóm tab đã dùng gần đây:;
Find in Page:=Tìm trong trang:;
Add=Thêm;
Find=Tìm;
Stop=Dừng;
Control:=Điều khiển:;
Volume Control:=Điều khiển âm lượng:;
Zoom Control:=Điều khiển thu phóng:;
Swadesh List Finder=Công cụ tìm kiếm danh sách Swadesh;
Search=Tìm kiếm;
Wikitionary Search=Tìm kiếm Wikitionary;
Apply=Áp dụng;
Sound Change(s) Applier:=Bộ áp dụng thay đổi âm thanh;
Google Translate redirect:=Chuyển hướng Google Translate:;
Go!=Đi!;
New Tab in Group=Tab mới trong nhóm;
Find in Page=Tìm trong Trang;
Control=Điều khiển;
Enter JavaScript code...=Nhập mã JavaScript...;
Enter CSS code...=Nhập mã CSS...;
Enter User Agent=Nhập thông tin tác nhân người dùng (User Agent);
Website Security Status=Trạng thái bảo mật trang web;
Insecure=Không an toàn;
Unknown Security=Bảo mật không xác định;
Incognito=Chế độ ẩn danh;
Search Tabs...=Tìm kiếm trên các tab...;
Enter Tab Group name=Nhập tên nhóm tab;
Search in page=Tìm kiếm trên trang;
Enter Language name...=Nhập tên ngôn ngữ...;
Enter Search terms...=Nhập từ khóa tìm kiếm...;
Enter word=Nhập từ;
Incognito Status updated=Trạng thái ẩn danh đã được cập nhật;
History=Lịch sử;
Notes=Ghi chú;
Tabs=Tab;
Open last opened Tabs=Mở các tab đã mở gần đây nhất;
Tab Startup Data=Dữ liệu khởi động tab;
Reading Mode Button Data=Dữ liệu nút Chế độ đọc;
Sound Changes Data=Dữ liệu thay đổi âm thanh;
Custom RGB/HEX Color=Màu RGB/HEX tùy chỉnh;
Match Case=Hộp diêm;
Choose Language for AutoBrowser:=Chọn ngôn ngữ cho AutoBrowser:;
Paste Site content to Notes=Dán nội dung trang web vào Ghi chú;
Language Data=Dữ liệu ngôn ngữ;
The current webview was added to Bookmarks=Trang web hiện tại đã được thêm vào mục Dấu trang.;
New Tab=Mở tab mới;
Reopen closed tab=Mở lại tab đã đóng;
History=Lịch sử;
Bookmarks=Dấu trang;
Bookmark this page=Đánh dấu trang này;
Print this page=In trang này;
Toggle Reading Mode=Bật/Tắt chế độ đọc;
Settings=Cài đặt;
View Page Source=Xem mã nguồn trang;
Inspect=Kiểm tra;
`,
`

Customize=Kustomizi;
Config=Kankar;
Data=Iakars;
Startup=Èks zin;
Tabs/Sidebar=Tabèn/Ilibar;
Help=Dani;
Theme Color:=Fåb Melks;
Website Customize Settings:=Kanksen Kustomizi Vebsit;
Reset=Qazins;
Grayscale=Megek-Šacni;
Mobile Mode=Zèks Mobil;
Search Engine:=Verkek Fìntie Meta;
Homepage: (Include https://)=Vebsit Makax: (Maks https://);
Custom Search Engine: (Include https://)=Verkek Fìntie Meta: (Maks https://);
Select the options to reset:=Zèlk rakalanèn ko qazins o;
Select All=Zèlk Atse;
Deselect All=Ku Zèlk Atse;
Settings and History=Kanksen ma Hakug;
Mini Sidebar Browser=Ilibaron Šviešika;
Tab Data=Tabènon Iakars;
Note Data=Derkènon Iakars;
Bookmarks=Datkono Tabèn;
On Startup=Èks Zin;
Tabs and Sidebar:=Tabèn ma Ilibar:;
Restore last closed tab=Qazarit et farsi kniès o tab;
Toggle Home Button=Soklo Makano Sfer;
Toggle Title Previews=Soklo Xainjano Pgiviunja;
Toggle Records Button=Soklo Sfer Keponèn;
Toggle Print Button=Soklo Sfer Rå Tiksi;
Toggle Developer Tools Button=Soklo Sfer Ruson Qaritie Meta Kulonja;
Toggle Reading Mode Button=Soklo Sfer Zèks Busk;
Print current tab=Rå tiksi tab min;
Change current Tab to be Protected=Kanks Spuluq Tab Min;
Change all Tabs to be Protected=Kanks Spuluq Attab;
Pin current Tab=Kepo Tab Min;
Unpin current Tab=Ku Kepo Tab Min;
Close all Tabs=Farsi Attab;
Print current Page=Prints Feiz Meta Min;
About:=Nos O;
Releases=Et Sever Senja;
Website=Vebsit;
Whats New=Ra Navi;
Credits=Dakèn;
Repo=Reposoteri;
Addons=Amsienja;
Check for Updates=Fork Senja Navi;
Support:=Kevsvi:;
Wiki=Viki;
Announcements=Skålăianja;
Developer Tools=Kulonja Rus Qaritie Meta;
Standard=Simaluqo;
Console=Keponoba;
Code=Hatmi;
Security=D̦eftina;
Full Browser Session Console log:=Keponoba Als Šviešeno Rakis:;
Clear=Fiut;
Standard Chrome Developer tools=Šviešeno Chrome Ruson Qaritie Meta Kulonja Simaluqo;
View Page Source Code=Ceg Feizon Meta Hatmi Oki;
Reload ignoring Cache=Qazins ka Eklisi Keaš;
Multi-line JavaScript runner: (Runs on active webview)=Se Anisie JavaScript i ams ala zin Mil: (Ek Anis s̑ŏ Vebviu Min);
Multi-line CSS inserter: (Runs on active webview)=Se Platie mi CSS i ams ala zin Mil: (Ek Anis s̑ŏ Vebviu Min);
Run=Anis;
Insert=Plat ko mi;
Set User Agent to Default=Syf Simaluqo Ruson Zènie Useragent;
Set User Agent to Rendering Engine version=Đặt User Agent thành phiên bản Render Engine;
Set User Agent to Firefox=Syf Verkekon Skri Meta Ruson Zènie Useragent;
Set User Agent to IE=Syf IE Ruson Zènie Useragent;
Set User Agent to Netscape=Syf Netscape Ruson Zènie Useragent;
Set User Agent to Netscape 4.79=Syf Netscape 4.79 Ruson Zènie Useragent;
Custom User Agent:=Useragent Miu:;
Set User Agent to Default=Syf Simaluqo Ruson Zènie Useragent;
Website Security Status=Vebsiton Zekis D̦eftina;
Secure=Spuluq;
Data Reset=Qazins Iakars;
Records=Keponèn;
History:=Hakug:;
Clear History=Fiut Hakug;
Bookmarks:=Datkono Tabèn:;
Clear Bookmarks=Fiut Datkono Tabèn;
Notes:=Keponèn:;
Tabs:=Tabèn:;
New Tab in Tab Group:=Tab Navi ko mi Tabon Xaxvi:;
Recently used Tab Group Names:=Tabènon Xaxvinjano Èksxè Xainja:;
Find in Page:=Zux mi Feiz Meta:;
Add=Amsit;
Find=Zux;
Stop=Ton;
Control:=Kau:;
Volume Control:=Musinano Kauia:;
Zoom Control:=Zuminano Kauia:;
Swadesh List Finder=Se Zuxie Corvo Swadesh;
Search=Fìnt;
Wikitionary Search=Fìnt s̑ŏ Wiktionary.;
Apply=Plots;
Sound Change(s) Applier:=Se Plotsie Kanki Musina:;
Google Translate redirect:=Sas ko verkek Transletie Google Meta:;
Go!=Kè!;
New Tab in Group=Tab Navi ko mi Xaxvi;
Find in Page=Zux mi Feiz Meta;
Control=Kau;
Enter JavaScript code...=Kèb Hatmi JavaScript...;
Enter CSS code...=Kèb Hatmi CSS...;
Enter User Agent=Kèb Useragent;
Website Security Status=Vebsiton Zekis D̦eftina;
Insecure=Spuluq kai;
Unknown Security=Mìntu D̦eftina;
Incognito=Fins;
Search Tabs...=Fìnt tabèn...;
Enter Tab Group name=Kèb Tabènon Xaxvino Xai;
Search in page=Fìnt s̑ŏ Feiz Meta;
Enter Language name...=Kèb Krod̦ono Xai...;
Enter Search terms...=Kèn Zuxaiano Sovèn...;
Enter word=Kèb sov;
Incognito Status updated=Et Amsit Naviienja ko Finsinano Zekis;
History=Hakug;
Notes=Keponèn;
Tabs=Tabèn;
Open last opened Tabs=Fona et Fona Kniès Tabèn;
Tab Startup Data=Tabon Iakars Èks Zin;
Reading Mode Button Data=Sferon Zèks Busk Iakars;
Sound Changes Data=Musinjano Kankinjano Iakars;
Custom RGB/HEX Color=Fåb TNA/HEX miu;
Match Case=Maksi Vinja;
Choose Language for AutoBrowser:=Zèlk Krod̦o ko Švieše Auto:;
Paste Site content to Notes=Saksa Feizon Meta Myse ko Keponèn;
Language Data=Krod̦ono Iakars;
The current webview was added to Bookmarks=Et amsit vebviu min ko Datkono feizèn.;
New Tab=Tab Navi;
Reopen closed tab=Qafona et Farsi Tab;
History=Hakug;
Bookmarks=Datkono Feizèn;
Bookmark this page=Amsit Kafeiz ko Datkono Feizèn;
Print this page=Prints Feiz Meta Min;
Toggle Reading Mode=Soklo Zèks Busk;
Settings=Kanksen;
View Page Source=Ceg Feizon Meta Hatmi;
Inspect=Fints;
`,
];

let currentLanguage = 0;





if (localStorage.getItem("currentLanguage")){
	if (localStorage.getItem("currentLanguage") !== "0"){
	currentLanguage = Number(localStorage.getItem("currentLanguage"));
	} else {
	currentLanguage = 0;
	}
}

function getLanguageContent(text){
if (currentLanguage == 0){ return text; }
if (languages[currentLanguage].split("\n"+text+"=") && languages[currentLanguage].split("\n"+text+"=")[1]){
	return languages[currentLanguage].split("\n"+text+"=")[1].split(";")[0];
}
}





// This function is executed on startup:



function startup(){
	
if (currentLanguage > 0){
for (let i = 0; i < languages[currentLanguage].split("\n").length; i++){
	let element = languages[currentLanguage].split("\n")[i];
	if (!element.split("=")[1]){ continue; }
	menuHTML = menuHTML.replaceAll(">"+element.split("=")[0]+"<", ">"+element.split("=")[1].split(";")[0]+"<").replaceAll("'"+element.split("=")[0]+"'", "'"+element.split("=")[1].split(";")[0]+"'").replaceAll("\""+element.split("=")[0]+"\"", "\""+element.split("=")[1].split(";")[0]+"\"");
}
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


let newScript = document.createElement("script");
newScript.type="module";
newScript.src="https://cdn.skypack.dev/vanilla-colorful";
document.head.appendChild(newScript);


// <script type="module" src="https://cdn.skypack.dev/vanilla-colorful"></script>


let newContainerEl = document.createElement("div");
newContainerEl.innerHTML=`




<div id="sidebar">
<div style="max-height:calc(100% - 50px); overflow:auto;">
<h1 onclick="document.querySelector('.activeWebview').reload()" id="reloadBtn"><i class="fa-solid fa-rotate-right"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').loadURL(homepage)" class="hidden" id="homeBtn"><i class="fa-regular fa-house"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goBack()" id="goBack" class="hidden"><i class="fa-solid fa-angle-left"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').goForward()" id="goForward" class="hidden"><i class="fa-solid fa-angle-right"></i></h1>
<h1 onclick="document.querySelector('.activeWebview').print()" id="printOpenBtn" class="hidden"><i class="fa-solid fa-print"></i></h1>
<h1 onclick="readingMode()" id="readOpenBtn" class="hidden"><i class="fa-solid fa-book-open"></i></h1>
<h1 onclick="toggleDevTools()" id="devToolsOpenBtn"><i class="fa-solid fa-code"></i></h1>
<h1 onclick="toggleHistory()" id="historyOpenBtn"><i class="fa-solid fa-database"></i></h1>
<h1 onclick="toggleNewTabGroup()" id="newTabGroupBtn"><i class="fa-solid fa-screwdriver-wrench"></i></h1>
<div id="miniSidebarBrowserBtnContainer"></div>
<h1 onclick="newSidebarPage(document.querySelector('.activeWebview').getURL())"><i class="fa-regular fa-square-plus"></i></h1>
</div>
<div>
<h1 onclick="notify('Re-open AutoBrowser (It will close) for the Updated version'); setTimeout(() => { window.close() }, 1800)" id="updateBtn" class="hidden"><i class="fa-solid fa-cloud-arrow-down"></i></h1>
<h1 onclick="toggleSettings();" id="settingsBtn"><i class="fa-solid fa-gear"></i></h1>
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
<select onchange="searchURL = this.value; save('data')">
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
<span><input type="checkbox" name="readOpenBtn">Reading Mode Button Data</span><br>
<span><input type="checkbox" name="soundChangeProcess">Sound Changes Data</span><br>
<span><input type="checkbox" name="currentLanguage">Language Data</span><br>
</div>
<button onclick="save('data-reset')">Reset</button>
</div>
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
<button onclick="document.getElementById('homeBtn').classList.toggle('hidden')">Toggle Home Button</button><br>
<!-- <button onclick="showBottomTitle = !showBottomTitle">Toggle Title Previews</button><br> -->
<hr>
<button onclick="document.getElementById('historyOpenBtn').classList.toggle('hidden')">Toggle Records Button</button><br>
<button onclick="document.getElementById('printOpenBtn').classList.toggle('hidden')">Toggle Print Button</button><br>
<button onclick="document.getElementById('devToolsOpenBtn').classList.toggle('hidden')">Toggle Developer Tools Button</button><br>
<button onclick="document.getElementById('readOpenBtn').classList.toggle('hidden'); localStorage.setItem('readOpenBtn', !document.getElementById('readOpenBtn').classList.contains('hidden')); save('data')">Toggle Reading Mode Button</button><br>
<hr>
<button onclick="document.querySelector('.activeWebview').print()">Print current Page</button><br>
<button onclick="setCurrentTabAsProtected()">Change current Tab to be Protected</button><br>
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
<button onclick="notify(whatsnew, 3000, null, null)">Whats New</button>
<button onclick="notify(credits, 5000, null, null)">Credits</button>
<button onclick="newTab('https://github.com/IsaacIo33/AutoBrowser/')">Repo</button>
<button onclick="newTab('https://isaacio33.github.io/auto-start-page/addons.html')">Addons</button>
<button onclick="checkForUpdates()">Check for Updates</button>

<br>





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
<br>
<p>Open Local File:</p>
<input type="file" onchange="  let fileInput = this;
  const file = fileInput.files[0];
  const path = window.electronAPI.getFilePath(file);
  if (file){
  newTab(path);
  }">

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
</div>



<div class="miniContent">
<br>
<h1>Records</h1>


<h2>History:</h2>
<input type="checkbox" onchange="incognito = this.checked; notify(getLanguageContent('Incognito Status updated')+': '+incognito, 500, false, false, true); save('data')"><span>Incognito</span><br>
<button onclick="browsingHistory = ''; save('data')">Clear History</button>
<p id="historyText"></p>


</div>


<div class="miniContent">
<br>
<h1>Records</h1>


<h3>Bookmarks:</h3>


<button onclick="bookmarks = ''; localStorage.setItem('bookmarks', bookmarks)">Clear Bookmarks</button>
<button onclick="bookmarks = defaultBookmarks; localStorage.setItem('bookmarks', defaultBookmarks)">Reset</button>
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
<div class="miniTab">LangTools</div>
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
<button onclick="findInPage(this.parentElement.querySelector('input').value, this.parentElement.querySelector('input[type=checkbox]').checked)">Find</button>
<button onclick="document.querySelector('.activeWebview').stopFindInPage('clearSelection')">Stop</button>
<br>
<input type="checkbox">
${getLanguageContent("Match Case")}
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
<input type="range" oninput="document.querySelector('.activeWebview').setZoomLevel(this.value / 100)" min="-300" max="300" value="10" style="width:80%;"><br>
<button onclick="this.parentElement.querySelectorAll('input[type=range]')[1].value = 0; document.querySelector('.activeWebview').setZoomLevel(0)">Reset</button>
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

</div>

</div>






</div>



<div style="display:flex; align-items:center; justify-content:center;" id="tabbarAndBar">


<div style="display:flex; align-items:center; justify-content:left; width:100%;">
<!--
<img src="https://isaacio33.github.io/icon.png" id="toggleSidebarBtn" alt="Menu" height="50" width="45" draggable="false" onclick="document.querySelector('#sidebar').classList.toggle('sidebarHidden'); if (document.querySelector('#sidebar').classList.contains('sidebarHidden')){ document.documentElement.style.setProperty('--sidebarWidth', '0px'); clearSidebars(null) } else { document.documentElement.style.setProperty('--sidebarWidth', '45px'); }" style="-webkit-app-region: no-drag !important;">
-->
<div id="tabbar">
<div id="tabContainer"></div>
<div class="tab" style="font-size:1.4rem; width:40px; height:35px; margin-top:15px; margin-left:5px;" id="newTabBtn" onclick="newTab(homepage)"><p><i class="fa-regular fa-square-plus"></i></p></div>

<!-- <div style="width:24%;" id="extraTabMargin"></div> -->
</div>
<button onclick="window.close()" class="actionBtn"><i class="fa-regular fa-square-minus"></i></button>
</div>
<div style="display:flex; align-items:center; justify-content:center; width:100%;">
<input id="bar" placeholder="Search the Web or Enter URL">
<button onclick="toggleMenu()" class="barBtn" id="toggleMenuBtn"><i class="fa-solid fa-square-caret-down"></i></button>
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

startup();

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


if (localStorage.getItem("soundChangeProcess")){
    document.getElementById("soundChangeProcess").value = localStorage.getItem("soundChangeProcess");
}

}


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



let tabbarEl = document.getElementById("tabbar");

let newContainerEl = document.getElementById("root_container");
let addressBarEl = document.getElementById("bar");



postStartup();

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
                    document.redirectAutoHome = url;
                    }

                    let newStyle = document.createElement("style");
                    newStyle.textContent = \`


                    body {
                    user-select:none;
                    background-image: radial-gradient(${window.getComputedStyle(document.documentElement).getPropertyValue('--theme').trim()}, white);
                    background-size:100vw 100vh;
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
                    document.body.appendChild(newHistory);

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

let newNewStyle = document.createElement("style");
newNewStyle.textContent = \`

*::-webkit-scrollbar {
    width: 10px;
    border-radius: 0;
    background-color: gray;
    cursor: default;
}

*::-webkit-scrollbar-thumb {
    background-color: lightgray;
    border-radius: 5px;
    cursor: default;
}

*::-webkit-scrollbar-thumb:hover {
    cursor: grab;
}

*::-webkit-scrollbar-thumb:active {
    cursor: grabbing;
}

*::-webkit-scrollbar-button {
    background-color: lightgray;
    color: gray;
}

\`;
document.body.appendChild(newNewStyle);


        
            `);
            if (newWebview.getURL().toLowerCase().trim() == "https://isaacio33.github.io/auto-start-page/"){
               runHomePageJS(newWebview);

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
    if (document.querySelector('.activeWebview') && toUpdate){


    // document.querySelector(".active span").innerHTML = document.querySelector(".activeWebview").getTitle().replaceAll(" ", "&nbsp;");
    // document.title = `${document.querySelector(".activeWebview").getTitle()} - AutoBrowser`;



    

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


    
    document.querySelector(".activeWebview").executeJavaScript(`document.redirectAutoHome`).then(result => {
    if (result){
        document.querySelector(".activeWebview").loadURL(result);
    }
    }).catch(err => console.error(err));

    if (document.querySelector(".activeWebview").getURL().startsWith("http:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Insecure HTTP";
    } else if (document.querySelector(".activeWebview").getURL().startsWith("https:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Secure HTTPS";
    } else if (document.querySelector(".activeWebview").getURL().startsWith("file:")){
        document.getElementById("httpStatusDevToolParagraph").innerText = "Local File";
    } else {
        document.getElementById("httpStatusDevToolParagraph").innerText = "Unknown Security";
    }

	


        if (toUpdate && document.querySelectorAll(".webview").length > 0 && document.querySelector(".activeWebview").getURL().startsWith("https://isaacio33.github.io/auto-start-page/addons.html?downloadUrl")){
        let result = document.querySelector(".activeWebview").getURL().split("?downloadUrl=")[1];
        document.querySelector(".activeWebview").loadURL(document.querySelector(".activeWebview").getURL().split("?downloadUrl=")[0]);
        newSidebarPage(result);
        }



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


    if (document.getElementById("bookmarks").innerHTML !== bookmarksToText && updateBookmarks){
    document.getElementById("bookmarks").innerHTML = bookmarksToText;
    }




}

let updateTime = 200;

if (navigator.deviceMemory < 8){
updateTime = 800;
}

setInterval(update, updateTime);







// End of Update and Often functions



setTimeout(() => {
    if (!localStorage.getItem("tabs")){
    newTab(homepage);
    }
}, 100);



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
    newWebviewEl.setAttribute("lastId", lastId);
    newWebviewEl.style.overflow="hidden";
    newWebviewEl.innerHTML=`
    <button onclick="this.parentElement.querySelector('webview').reload()" style="width:5%;"><i class="fa-solid fa-rotate-right"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goBack()" style="width:5%;"><i class="fa-solid fa-chevron-left"></i></button>
    <button onclick="this.parentElement.querySelector('webview').goForward()" style="width:5%;"><i class="fa-solid fa-chevron-right"></i></button>
    <input placeholder="Enter URL..." style="width:58%; height:15px;">
    <button onclick="document.querySelectorAll('.newSidebarPages')[Number(this.parentElement.getAttribute('lastId'))-1].click()" style="width:5%;"><i class="fa-solid fa-backward"></i></button>
    <button onclick="document.querySelectorAll('.newSidebarPages')[Number(this.parentElement.getAttribute('lastId'))+1].click()" style="width:5%;"><i class="fa-solid fa-forward"></i></button>
    <button onclick="newTab(this.parentElement.querySelector('webview').getURL()); this.parentElement.classList.add('hidden')" style="width:5%;"><i class="fa-solid fa-file-export"></i></button>
    <webview src="${url}" style="height:calc(100% - 17px); width:100%; display:flex;" useragent="${useragent}"></webview>`;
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
        if (newWebviewEl.querySelector("webview").getURL() == "https://isaacio33.github.io/auto-start-page/"){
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
    newPopup.innerHTML=`<pre style="font-family:system-ui, -apple-system, sans-serif;">${getLanguageContent(content)}<br><br><button onclick="this.parentElement.parentElement.outerHTML=''" style='padding:15px; width:200px; border:none; background-color:var(--theme); border-radius:20px; color:white;'>OK</button></pre>`;
    document.body.prepend(newPopup);
}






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
    let alertMessage;
let versionOnline = data.split('version = "')[1].split('"')[0];
let localVersion = Number(version.replaceAll(".", ""));
let parsedOnlineVersion = Number(versionOnline.replaceAll(".", ""));;
if (localVersion < parsedOnlineVersion){
document.getElementById("updateBtn").classList.remove("hidden");

alertMessage = "Your version is out of date click the cloud arrow down button to update!";
} else if (localVersion > parsedOnlineVersion){
document.getElementById("updateBtn").classList.remove("hidden");
alertMessage = "Your version is unreleased or modified click the cloud arrow down button to refresh!";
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
	}, 10);
	}, 20);
    }

// To update tabs: 

function updateTabs(){
// zuzu2


for (let i = 0; i < tabs.length; i++){
let ce = tabs[i];
tabs[i].id = i;
if (toUpdate && document.querySelectorAll(".webview")[i].getURL().startsWith("view-source:")){
    tabs[i].title = "Source code";
}
}



if (updateTabsAlreadyRunning){
	return;
}

updateTabsAlreadyRunning = true;


document.getElementById("tabContainer").innerHTML='';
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
    if (ce.pinned){
    toAppendTo.prepend(newTabEl);
    } else {
    toAppendTo.appendChild(newTabEl);
    }
	
    newTabEl.addEventListener("mousedown", (event) => {
        if (event.button === 1){
            closeThisTab(ce.id);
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








	
}

save('tabs');


// signup(null, user.un, user.pw, false);

    if (toUpdate && document.activeElement !== addressBarEl && updateAddress && document.querySelector(".activeWebview")){
        if (document.querySelector(".activeWebview").getURL() !== "https://isaacio33.github.io/auto-start-page/" && document.querySelector(".activeWebview").getURL() !== `data:text/html;base64,${btoa(welcomePageCode)}` && addressBarEl.value !== document.querySelector(".activeWebview").getURL()){
             addressBarEl.value = document.querySelector(".activeWebview").getURL();
        }  else if (document.querySelector(".activeWebview").getURL() == "https://isaacio33.github.io/auto-start-page/") {
            addressBarEl.value = "";
        } else if (document.querySelector(".activeWebview").getURL() == `data:text/html;base64,${btoa(welcomePageCode)}`) {
            addressBarEl.value = "about:welcome";
        }
    }
	
	updateTabsAlreadyRunning = false;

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
        if (element == document.querySelector(".active.tab")){
             currentTabIndex = i;
        }
    }
    tabs[currentTabIndex].protected = true;
    updateTabs();
}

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

}





checkForUpdates(true);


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

function findInPage(query, caseSen){
    document.querySelector(".activeWebview").findInPage(query, {
  forward: true,
  matchCase: caseSen
})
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


// Accounts:

// function updateData(){
//     if (user.un && user.pw){

//     }
// }

function addNewUrlToHistory(url){
browsingHistory += "<p>"+url+"</p>";
save('data');
}

function toggleMenu(){
    if (!menuInTransition){
    if (!document.getElementById("menu")){
    let newMenu = document.createElement("div");
    newMenu.id="menu";
    newMenu.innerHTML = menuHTML;
    setTimeout(() => {
        menuInTransition = true;
        newMenu.style.height="calc(100% - 300px)";
        setTimeout(() => {
            menuInTransition = false;
        }, 500);
    }, 1);
    document.body.prepend(newMenu);
    document.getElementById("toggleMenuBtn").innerHTML='<i class="fa-solid fa-square-caret-up"></i>';
    } else {
        setTimeout(() => {
        menuInTransition = true;
        document.getElementById("menu").style.height="0px";
        document.getElementById("toggleMenuBtn").innerHTML='<i class="fa-solid fa-square-caret-down"></i>';
        setTimeout(() => {
        document.getElementById("menu").outerHTML = '';
        menuInTransition = false;
        }, 500);
        }, 1);
    }
    }
}

document.addEventListener("dragstart", (event) => {
    if (event.target.tagName.toLowerCase() == "img"){
        event.preventDefault();
    }
});

function soundChangeProcess(word, systemOfChanges){
    systemOfChanges = systemOfChanges.replaceAll(" ", "");
    word = `*${word}*`;
    let lines = systemOfChanges.split("\n");
    for (let i = 0; i < lines.length; i++) {
        let element = lines[i];
        if (element == ""){ continue; }
            word = word.replaceAll(element.split(">")[0], element.split(">")[1]);

    }
    // word = newWord.join("");
    word = word.replaceAll("*", "");
    return word;
}


function snapSiteToNotes(){
    document.querySelector(".activeWebview").executeJavaScript(`document.body.innerHTML`).then(result => {
        if (result){
			document.getElementById("noteDiv").innerHTML+=`${result}`;
			localStorage.setItem("noteData", document.getElementById("noteDiv").innerHTML);
        }
    }).catch(err => console.error(err));
}
