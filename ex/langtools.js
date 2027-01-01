let swadesh207 = [
"I",
"you (singular)",
"he",
"we",
"you (plural)",
"they",
"this",
"that",
"here",
"there",
"who",
"what",
"where",
"when",
"how",
"not",
"all",
"many",
"some",
"few",
"other",
"one",
"two",
"three",
"four",
"five",
"big",
"long",
"wide",
"thick",
"heavy",
"small",
"short",
"narrow",
"thin",
"woman",
"man (adult male)",
"man (human being)",
"child",
"wife",
"husband",
"mother",
"father",
"animal",
"fish",
"bird",
"dog",
"louse",
"snake",
"worm",
"tree",
"forest",
"stick",
"fruit",
"seed",
"leaf",
"root",
"bark (of a tree)",
"flower",
"grass",
"rope",
"skin",
"meat",
"blood",
"bone",
"fat (noun)",
"egg",
"horn",
"tail",
"feather",
"hair",
"head",
"ear",
"eye",
"nose",
"mouth",
"tooth",
"tongue (organ)",
"fingernail",
"foot",
"leg",
"knee",
"hand",
"wing",
"belly",
"guts",
"neck",
"back",
"breast",
"heart",
"liver",
"to drink",
"to eat",
"to bite",
"to suck",
"to spit",
"to vomit",
"to blow",
"to breathe",
"to laugh",
"to see",
"to hear",
"to know",
"to think",
"to smell",
"to fear",
"to sleep",
"to live",
"to die",
"to kill",
"to fight",
"to hunt",
"to hit",
"to cut",
"to split",
"to stab",
"to scratch",
"to dig",
"to swim",
"to fly",
"to walk",
"to come",
"to lie (as in a bed)",
"to sit",
"to stand",
"to turn (intransitive)",
"to fall",
"to give",
"to hold",
"to squeeze",
"to rub",
"to wash",
"to wipe",
"to pull",
"to push",
"to throw",
"to tie",
"to sew",
"to count",
"to say",
"to sing",
"to play",
"to float",
"to flow",
"to freeze",
"to swell",
"sun",
"moon",
"star",
"water",
"rain",
"river",
"lake",
"sea",
"salt",
"stone",
"sand",
"dust",
"earth",
"cloud",
"fog",
"sky",
"wind",
"snow",
"ice",
"smoke",
"fire",
"ash",
"to burn",
"road",
"mountain",
"red",
"green",
"yellow",
"white",
"black",
"night",
"day",
"year",
"warm",
"cold",
"full",
"new",
"old",
"good",
"bad",
"rotten",
"dirty",
"straight",
"round",
"sharp (as a knife)",
"dull (as a knife)",
"smooth",
"wet",
"dry",
"correct",
"near",
"far",
"right",
"left",
"at",
"in",
"with",
"and",
"if",
"because",
"name"
];

let swadesh100 = ["I", "you", "we", "this", "that", "who", "what", "not", "all", "many",
"one", "two", "big", "long", "small", "woman", "man", "person", "fish", "bird",
"dog", "louse", "tree", "seed", "leaf", "root", "bark", "skin", "flesh", "blood",
"bone", "grease", "egg", "horn", "tail", "feather", "hair", "head", "ear", "eye",
"nose", "mouth", "tooth", "tongue", "claw", "foot", "knee", "hand", "belly", "neck",
"breasts", "heart", "liver", "drink", "eat", "bite", "see", "hear", "know", "sleep",
"die", "kill", "swim", "fly", "walk", "come", "lie", "sit", "stand", "give",
"say", "sun", "moon", "star", "water", "rain", "stone", "sand", "earth", "cloud",
"smoke", "fire", "ash", "burn", "path", "mountain", "red", "green", "yellow", "white",
"black", "night", "hot", "cold", "full", "new", "good", "round", "dry", "name"];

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
Toggle Protect current Tab=Bật/tắt Bảo vệ cho thẻ hiện tại;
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
Open Local File:=Mở tập tin cục bộ:;
AutoBrowser will relaunch to update=AutoBrowser sẽ khởi chạy lại để cập nhật sau 1,8 giây;
(When toggling Incognito save any unsaved data because it relaunchs AutoBrowser)=(Khi bật/tắt chế độ ẩn danh, hãy lưu lại mọi dữ liệu chưa được lưu vì nó sẽ khởi chạy lại AutoBrowser);
OK=ĐƯỢC RỒI;
Random Swadesh List Word:=Từ danh sách Swadesh ngẫu nhiên:;
Randomize 100 swadesh word=Chọn ngẫu nhiên 100 từ swadesh;
Randomize 207 swadesh word=Chọn ngẫu nhiên 207 từ swadesh;
Home Button Status=Trạng thái nút Trang chủ;
Source Code=Mã nguồn;
Enter Username...=Nhập tên người dùng...;
Enter Password=Nhập mật khẩu;
Don't have an Account yet? Sign up below=Chưa có tài khoản? Đăng ký bên dưới;
Sign up:=Đăng ký;
Sign up=Đăng ký;
Sign In:=Đăng nhập:;
Sign In=Đăng nhập;
Enter Password...=Nhập mật khẩu...;
All data =Mọi dữ liệu ;
besides your username=ngoại trừ tên người dùng của bạn;
 is encrypted!=đều được mã hóa!;
Search the Web or Enter URL=Tìm kiếm trên web hoặc nhập URL;
Page Translation:=Dịch trang:;
From:=Từ:;
 to = đến ;
Translate=Dịch;
 - Requires to be Logged In with AutoID - =- Yêu cầu đăng nhập bằng AutoID -;
Enter Search URL with query at end=Nhập URL tìm kiếm với truy vấn ở cuối;
Forum=Diễn đàn;
Welcome back,=Chào mừng trở lại,;
Customize Profile Picture=Tùy chỉnh ảnh đại diện;
Log Out=Đăng xuất;
Upload Data to=Tải dữ liệu lên tài khoản có tên người dùng nằm sau đây:;
Download Data from=Tải dữ liệu từ tài khoản có tên người dùng nằm sau đây:;
View Public Profile listing=Xem danh sách hồ sơ công khai;
Account Settings=Cài đặt tài khoản;
Upload Data to AutoID=Tải dữ liệu lên AutoID;
Download Data from AutoID=Tải dữ liệu từ AutoID;
Audio Speed Control:=Điều khiển tốc độ âm thanh:;
Search for current Selection=Tìm kiếm cho vùng chọn hiện tại;
Re-open=Mở lại;
Username Cache Data=Dữ liệu bộ nhớ đệm tên người dùng;
Password Cache Data=Dữ liệu bộ nhớ đệm mật khẩu;
Profile Picture Cache=Bộ nhớ đệm ảnh đại diện;
Disable Browser Console log.=Tắt nhật ký của Bảng điều khiển trình duyệt.;
Randomize swadesh word=Từ ngẫu nhiên hóa trong danh sách Swadesh;
Quick Reload AutoBrowser=Tải lại nhanh "AutoBrowser";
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
Toggle Protect current Tab= Soklo D̦eft Tab Min;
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
The current webview was added to Bookmarks=Et amsit vebviu min ko Datkono tabèn.;
New Tab=Tab Navi;
Reopen closed tab=Qafona et Farsi Tab;
History=Hakug;
Bookmarks=Datkono tabèn;
Bookmark this page=Amsit Kafeiz ko Datkono tabèn;
Print this page=Prints Feiz Meta Min;
Toggle Reading Mode=Soklo Zèks Busk;
Settings=Kanksen;
View Page Source=Ceg Feizon Meta Hatmi;
Inspect=Fints;
Open Local File:=Fona Vilă Šètxè;
AutoBrowser will relaunch to update=Švieše Auto el Qazins ko sak Naviienja;
(When toggling Incognito save any unsaved data because it relaunchs AutoBrowser)=(Èks soklo zèks fins, kepo atiakars ka el keponul o to ze ek qazins šviese Auto);
OK=Ke;
Random Swadesh List Word:=Corvono Swadesh Sov D̦umar;
Randomize 100 swadesh word=D̦umars Sov Corvo Swadesh 100;
Randomize 207 swadesh word=D̦umars Sov Corvo Swadesh 207;
Home Button Status=Makano Sferon Zekvi;
Source Code=Okyno Hatmi;
Enter Username...=Kèb Ruson Zènie Xai;
Enter Password=Kèb Kèpkèvgèt;
Don't have an Account yet? Sign up below=Èks ša qait lušik e? Zèlkìs lal ze;
Sign up:=Zèlkìs;
Sign up=Zèlkìs;
Sign In:=Qazèlkìs;
Sign In=Qazèlkìs;
Enter Password...=Kèb Kèpkèvgèt...;
All data =Atiakars;
besides your username=odu aki ruson zènie xai;
 is encrypted!=et enkripsul o;
Search the Web or Enter URL=Fìnt mi Vèb lès Kèb URL;
Page Translation:=Feizon Meta Translataia:;
From:=Ok:;
 to =ko;
Translate=Translat;
 - Requires to be Logged In with AutoID - =Flènt Zèlkìs i AutoID - ;
Enter Search URL with query at end=Kèb URL Fìntèx i akar limi;
Forum=Forum;
Welcome back,=Qaablaŏ Za;
Customize Profile Picture=Kustomizi Paš Meta;
Log Out=Ku Zèlkìs;
Upload Data to=Alplat Iakars ko;
Download Data from=Lasak Iakars ok;
View Public Profile listing=Ceg Pašei Šeher;
Audio Speed Control:=Se Kauie Musino Maraia;
Search for current Selection=Fìnt Zèlkaia Min;
Re-open=UNTRANSLATED;
Username Cache Data=UNTRANSLATED;
Password Cache Data=UNTRANSLATED;
Profile Picture Cache=UNTRANSLATED;
Disable Browser Console log.=UNTRANSLATED;
Randomize swadesh word=UNTRANSLATED;
Quick Reload AutoBrowser=UNTRANSLATED;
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




function randomSwadeshListWordGenerator(amount){
	if (amount == 207){
	return swadesh207[Math.floor(Math.random()*swadesh207.length)];
	} else {
	return swadesh100[Math.floor(Math.random()*swadesh100.length)];
	}
}

function pageTranslation(from, to){
	document.querySelector(".activeWebview").executeJavaScript(`
	let newDiv = document.createElement("div");
	newDiv.id="google_translate_element";
	newDiv.style.height="1px";
	newDiv.style.overflow="auto";
	newDiv.style.width="0px";
	document.body.prepend(newDiv);

	let newScript = document.createElement("script");
	newScript.src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
	document.body.appendChild(newScript);
  window.location.hash = '#googtrans(${from}|${to})';

function googleTranslateElementInit() {
  new google.translate.TranslateElement({pageLanguage: '${from}', layout: google.translate.TranslateElement.InlineLayout.SIMPLE}, 'google_translate_element');



}
	`);
	
	/*
	
	
<div id="google_translate_element"></div>

<script type="text/javascript">
function googleTranslateElementInit() {
  new google.translate.TranslateElement({pageLanguage: 'en'}, 'google_translate_element');
}
</script>
	
	*/
}
