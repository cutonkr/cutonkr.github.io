// 버전: index.html, style.css, script.js 세 파일을 바꿀 때마다 같은 숫자로 올려요.
const APP_VERSION = "2026.12.20-7";
// ===== 이메일 알림 (EmailJS) =====
// EmailJS에서 받은 값 세 개를 넣으면, 문의·신고가 들어올 때 cutonkr@gmail.com으로 메일이 와요.
// 비어 있으면 메일은 보내지 않고 사이트는 그대로 동작해요.
const EMAILJS = { publicKey: "", serviceId: "", templateId: "" };
// ===== 대표 캐릭터 "컷온이" (그림 파일 없이 코드 안에 들어 있어요) =====
const MASCOT = {"mascot": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g transform=\"translate(25.6 44) scale(0.9)\"><ellipse cx=\"190\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><ellipse cx=\"322\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M408 318 q56 -20 58 -92\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M408 318 q56 -20 58 -92\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"#4F46E5\" stroke=\"#16213E\" stroke-width=\"14\"/><clipPath id=\"bodyclip\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\"/></clipPath><g clip-path=\"url(#bodyclip)\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"44\" fill=\"#fff\"/><g fill=\"#16213E\"><polygon points=\"150,176 190,176 170,220 130,220\"/><polygon points=\"230,176 270,176 250,220 210,220\"/><polygon points=\"310,176 350,176 330,220 290,220\"/><polygon points=\"390,176 430,176 410,220 370,220\"/></g><rect x=\"98\" y=\"218\" width=\"316\" height=\"7\" fill=\"#16213E\"/></g><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/><path d=\"M128 248 q-12 34 -4 76\" fill=\"none\" stroke=\"#7C74F0\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"392\" width=\"84\" height=\"40\" rx=\"10\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"6\"/><text x=\"256\" y=\"421\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"28\" fill=\"#fff\">ON</text><g transform=\"rotate(-14 112 178)\"><clipPath id=\"cb14\"><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\"/></clipPath><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"#fff\"/><g clip-path=\"url(#cb14)\" fill=\"#16213E\"><polygon points=\"120,112 160,112 130,174 90,174\"/><polygon points=\"200,112 240,112 210,174 170,174\"/><polygon points=\"280,112 320,112 290,174 250,174\"/><polygon points=\"360,112 400,112 370,174 330,174\"/><polygon points=\"440,112 480,112 450,174 410,174\"/></g><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/></g><circle cx=\"112\" cy=\"178\" r=\"13\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"7\"/><ellipse cx=\"200\" cy=\"292\" rx=\"34\" ry=\"40\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><ellipse cx=\"312\" cy=\"292\" rx=\"34\" ry=\"40\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><circle cx=\"206\" cy=\"298\" r=\"18\" fill=\"#16213E\"/><circle cx=\"306\" cy=\"298\" r=\"18\" fill=\"#16213E\"/><circle cx=\"212\" cy=\"290\" r=\"6\" fill=\"#fff\"/><circle cx=\"312\" cy=\"290\" r=\"6\" fill=\"#fff\"/><ellipse cx=\"158\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"354\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><path d=\"M222 338 q34 52 68 0 z\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"9\" stroke-linejoin=\"round\"/></g><path d=\"M60 94 Q60 120 86 120 Q60 120 60 146 Q60 120 34 120 Q60 120 60 94 Z\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M456 400 Q456 420 476 420 Q456 420 456 440 Q456 420 436 420 Q456 420 456 400 Z\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"5\" stroke-linejoin=\"round\"/></svg>", "hi": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g transform=\"translate(25.6 44) scale(0.9)\"><ellipse cx=\"190\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><ellipse cx=\"322\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M408 318 q56 -20 58 -92\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M408 318 q56 -20 58 -92\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"#4F46E5\" stroke=\"#16213E\" stroke-width=\"14\"/><clipPath id=\"bodyclip\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\"/></clipPath><g clip-path=\"url(#bodyclip)\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"44\" fill=\"#fff\"/><g fill=\"#16213E\"><polygon points=\"150,176 190,176 170,220 130,220\"/><polygon points=\"230,176 270,176 250,220 210,220\"/><polygon points=\"310,176 350,176 330,220 290,220\"/><polygon points=\"390,176 430,176 410,220 370,220\"/></g><rect x=\"98\" y=\"218\" width=\"316\" height=\"7\" fill=\"#16213E\"/></g><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/><path d=\"M128 248 q-12 34 -4 76\" fill=\"none\" stroke=\"#7C74F0\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"392\" width=\"84\" height=\"40\" rx=\"10\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"6\"/><text x=\"256\" y=\"421\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"28\" fill=\"#fff\">ON</text><g transform=\"rotate(-14 112 178)\"><clipPath id=\"cb14\"><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\"/></clipPath><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"#fff\"/><g clip-path=\"url(#cb14)\" fill=\"#16213E\"><polygon points=\"120,112 160,112 130,174 90,174\"/><polygon points=\"200,112 240,112 210,174 170,174\"/><polygon points=\"280,112 320,112 290,174 250,174\"/><polygon points=\"360,112 400,112 370,174 330,174\"/><polygon points=\"440,112 480,112 450,174 410,174\"/></g><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/></g><circle cx=\"112\" cy=\"178\" r=\"13\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"7\"/><ellipse cx=\"200\" cy=\"292\" rx=\"34\" ry=\"40\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><ellipse cx=\"312\" cy=\"292\" rx=\"34\" ry=\"40\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><circle cx=\"206\" cy=\"298\" r=\"18\" fill=\"#16213E\"/><circle cx=\"306\" cy=\"298\" r=\"18\" fill=\"#16213E\"/><circle cx=\"212\" cy=\"290\" r=\"6\" fill=\"#fff\"/><circle cx=\"312\" cy=\"290\" r=\"6\" fill=\"#fff\"/><ellipse cx=\"158\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"354\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><path d=\"M222 338 q34 52 68 0 z\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"9\" stroke-linejoin=\"round\"/></g></svg>", "love": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g transform=\"translate(25.6 44) scale(0.9)\"><ellipse cx=\"190\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><ellipse cx=\"322\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"#4F46E5\" stroke=\"#16213E\" stroke-width=\"14\"/><clipPath id=\"bodyclip\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\"/></clipPath><g clip-path=\"url(#bodyclip)\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"44\" fill=\"#fff\"/><g fill=\"#16213E\"><polygon points=\"150,176 190,176 170,220 130,220\"/><polygon points=\"230,176 270,176 250,220 210,220\"/><polygon points=\"310,176 350,176 330,220 290,220\"/><polygon points=\"390,176 430,176 410,220 370,220\"/></g><rect x=\"98\" y=\"218\" width=\"316\" height=\"7\" fill=\"#16213E\"/></g><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/><path d=\"M128 248 q-12 34 -4 76\" fill=\"none\" stroke=\"#7C74F0\" stroke-width=\"14\" stroke-linecap=\"round\"/><g transform=\"rotate(-8 112 178)\"><clipPath id=\"cb8\"><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\"/></clipPath><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"#fff\"/><g clip-path=\"url(#cb8)\" fill=\"#16213E\"><polygon points=\"120,112 160,112 130,174 90,174\"/><polygon points=\"200,112 240,112 210,174 170,174\"/><polygon points=\"280,112 320,112 290,174 250,174\"/><polygon points=\"360,112 400,112 370,174 330,174\"/><polygon points=\"440,112 480,112 450,174 410,174\"/></g><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/></g><circle cx=\"112\" cy=\"178\" r=\"13\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"7\"/><path d=\"M172 300 q28 -40 56 0\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M284 300 q28 -40 56 0\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\"/><ellipse cx=\"158\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"354\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><path d=\"M226 344 q30 30 60 0\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"10\" stroke-linecap=\"round\"/></g><path d=\"M256 470 C150 400 160 330 210 330 C236 330 250 348 256 360 C262 348 276 330 302 330 C352 330 362 400 256 470 Z\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linejoin=\"round\"/><path d=\"M212 352 q-14 6 -12 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\" stroke-linecap=\"round\"/></svg>", "lol": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g transform=\"translate(25.6 44) scale(0.9)\"><ellipse cx=\"190\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><ellipse cx=\"322\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"#4F46E5\" stroke=\"#16213E\" stroke-width=\"14\"/><clipPath id=\"bodyclip\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\"/></clipPath><g clip-path=\"url(#bodyclip)\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"44\" fill=\"#fff\"/><g fill=\"#16213E\"><polygon points=\"150,176 190,176 170,220 130,220\"/><polygon points=\"230,176 270,176 250,220 210,220\"/><polygon points=\"310,176 350,176 330,220 290,220\"/><polygon points=\"390,176 430,176 410,220 370,220\"/></g><rect x=\"98\" y=\"218\" width=\"316\" height=\"7\" fill=\"#16213E\"/></g><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/><path d=\"M128 248 q-12 34 -4 76\" fill=\"none\" stroke=\"#7C74F0\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"392\" width=\"84\" height=\"40\" rx=\"10\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"6\"/><text x=\"256\" y=\"421\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"28\" fill=\"#fff\">ON</text><g transform=\"rotate(-24 112 178)\"><clipPath id=\"cb24\"><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\"/></clipPath><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"#fff\"/><g clip-path=\"url(#cb24)\" fill=\"#16213E\"><polygon points=\"120,112 160,112 130,174 90,174\"/><polygon points=\"200,112 240,112 210,174 170,174\"/><polygon points=\"280,112 320,112 290,174 250,174\"/><polygon points=\"360,112 400,112 370,174 330,174\"/><polygon points=\"440,112 480,112 450,174 410,174\"/></g><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/></g><circle cx=\"112\" cy=\"178\" r=\"13\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"7\"/><path d=\"M176 274 l40 22 l-40 22\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M336 274 l-40 22 l40 22\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"158\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"354\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><path d=\"M212 332 q44 70 88 0 z\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"9\" stroke-linejoin=\"round\"/><path d=\"M234 356 q22 14 44 0\" fill=\"none\" stroke=\"#FFB3BF\" stroke-width=\"8\" stroke-linecap=\"round\"/></g><text x=\"96\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"74\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"8\" paint-order=\"stroke\" transform=\"rotate(-12 96 80)\">ㅋㅋ</text></svg>", "cut": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><g transform=\"translate(25.6 44) scale(0.9)\"><ellipse cx=\"190\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><ellipse cx=\"322\" cy=\"470\" rx=\"42\" ry=\"18\" fill=\"#16213E\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M104 330 q-46 6 -50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"30\" stroke-linecap=\"round\"/><path d=\"M408 330 q46 6 50 52\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"16\" stroke-linecap=\"round\"/><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"#4F46E5\" stroke=\"#16213E\" stroke-width=\"14\"/><clipPath id=\"bodyclip\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\"/></clipPath><g clip-path=\"url(#bodyclip)\"><rect x=\"98\" y=\"176\" width=\"316\" height=\"44\" fill=\"#fff\"/><g fill=\"#16213E\"><polygon points=\"150,176 190,176 170,220 130,220\"/><polygon points=\"230,176 270,176 250,220 210,220\"/><polygon points=\"310,176 350,176 330,220 290,220\"/><polygon points=\"390,176 430,176 410,220 370,220\"/></g><rect x=\"98\" y=\"218\" width=\"316\" height=\"7\" fill=\"#16213E\"/></g><rect x=\"98\" y=\"176\" width=\"316\" height=\"282\" rx=\"70\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/><path d=\"M128 248 q-12 34 -4 76\" fill=\"none\" stroke=\"#7C74F0\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"214\" y=\"392\" width=\"84\" height=\"40\" rx=\"10\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"6\"/><text x=\"256\" y=\"421\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"28\" fill=\"#fff\">ON</text><g transform=\"rotate(-30 112 178)\"><clipPath id=\"cb30\"><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\"/></clipPath><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"#fff\"/><g clip-path=\"url(#cb30)\" fill=\"#16213E\"><polygon points=\"120,112 160,112 130,174 90,174\"/><polygon points=\"200,112 240,112 210,174 170,174\"/><polygon points=\"280,112 320,112 290,174 250,174\"/><polygon points=\"360,112 400,112 370,174 330,174\"/><polygon points=\"440,112 480,112 450,174 410,174\"/></g><rect x=\"98\" y=\"112\" width=\"316\" height=\"62\" rx=\"16\" fill=\"none\" stroke=\"#16213E\" stroke-width=\"14\"/></g><circle cx=\"112\" cy=\"178\" r=\"13\" fill=\"#FFD166\" stroke=\"#16213E\" stroke-width=\"7\"/><ellipse cx=\"200\" cy=\"298\" rx=\"30\" ry=\"34\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><ellipse cx=\"312\" cy=\"298\" rx=\"30\" ry=\"34\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"8\"/><circle cx=\"204\" cy=\"304\" r=\"16\" fill=\"#16213E\"/><circle cx=\"308\" cy=\"304\" r=\"16\" fill=\"#16213E\"/><path d=\"M166 254 l60 16\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M346 254 l-60 16\" stroke=\"#16213E\" stroke-width=\"12\" stroke-linecap=\"round\"/><ellipse cx=\"158\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"354\" cy=\"346\" rx=\"22\" ry=\"13\" fill=\"#FF9EB5\"/><ellipse cx=\"256\" cy=\"356\" rx=\"22\" ry=\"20\" fill=\"#F0364B\" stroke=\"#16213E\" stroke-width=\"9\"/></g><g transform=\"rotate(-8 110 66)\"><rect x=\"14\" y=\"20\" width=\"196\" height=\"88\" rx=\"22\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"10\"/><path d=\"M150 104 l26 40 l-2 -42\" fill=\"#fff\" stroke=\"#16213E\" stroke-width=\"10\" stroke-linejoin=\"round\"/><rect x=\"146\" y=\"98\" width=\"34\" height=\"12\" fill=\"#fff\"/><text x=\"112\" y=\"84\" text-anchor=\"middle\" font-family=\"Arial Black, Arial, sans-serif\" font-weight=\"900\" font-size=\"50\" fill=\"#F0364B\">CUT!</text></g></svg>"};
const mascotSrc = k => "data:image/svg+xml," + encodeURIComponent(MASCOT[k] || MASCOT.hi);
const emptyBox = (text, k = "hi") => `<div class="empty-box"><img src="${mascotSrc(k)}" alt="" width="84" height="84"><p>${text}</p></div>`;
document.querySelectorAll("img[data-mascot]").forEach(im => { im.src = mascotSrc(im.dataset.mascot); });
// CUT:ON — Firebase(Google 로그인 + Firestore)로 프로필과 연락을 저장합니다.
// 예시 프로필은 사이트가 비어 보이지 않도록 넣어 둔 것이고, 실제 회원이 가입하면 앞쪽에 나옵니다.
const PLATFORMS = ["치지직", "SOOP", "트위치", "유튜브", "기타"];
const PLATFORM_URL = { "치지직": "https://chzzk.naver.com/", "SOOP": "https://www.sooplive.co.kr/", "트위치": "https://www.twitch.tv/", "유튜브": "https://www.youtube.com/", "기타": "" };
// 주소가 플랫폼 첫 화면(기본값)인지 = 아직 내 채널 주소를 안 넣은 상태
const isDefaultUrl = u => !u || Object.values(PLATFORM_URL).filter(Boolean).includes(u);
// 채널 주소로 어느 플랫폼인지 알아내기
const platformOfUrl = u => /chzzk\.naver\.com/i.test(u) ? "치지직" : /(sooplive|afreecatv)\./i.test(u) ? "SOOP"
  : /(youtube\.com|youtu\.be)/i.test(u) ? "유튜브" : /twitch\.tv/i.test(u) ? "트위치" : "";
// 화면에 보여 줄 채널 링크: 내 채널 주소가 없으면 지금 고른 플랫폼 첫 화면으로
const chanUrl = p => isDefaultUrl(p.url) ? (PLATFORM_URL[p.platform] || "") : p.url;
const SAMPLE_CREATORS = [
  { name: "별빛온", platform: "치지직", cat: "게임", game: "리그 오브 레전드", viewers: 850, regular: true, need: ["하이라이트", "쇼츠"],
    url: "https://chzzk.naver.com/", one: "매일 저녁 롤 솔랭 방송",
    intro: "다이아 구간 솔랭과 시청자 참여 내전을 주로 합니다.\n유튜브 하이라이트 채널을 새로 키우려고 편집자를 찾고 있어요.",
    traits: ["롤", "시청자 내전", "저녁 방송"], pros: ["주 5회 이상 꾸준히 방송", "재밌는 장면이 많아 소스가 풍부함"],
    schedule: "매일 오후 8시~새벽 1시", videos: [{ title: "지난주 하이라이트 (예시)", url: "" }] },
  { name: "모카냥", platform: "SOOP", cat: "토크", game: "저스트 채팅", viewers: 320, regular: true, need: ["예능 자막", "썸네일"],
    url: "https://chzzk.naver.com/", one: "고민 상담과 수다 방송",
    intro: "시청자 사연을 읽고 이야기 나누는 토크 방송입니다.", traits: ["토크", "사연", "힐링"],
    pros: ["대화가 길게 이어져 편집 포인트가 많음"], schedule: "주 4회 오후 10시", videos: [] },
  { name: "도레미", platform: "유튜브", cat: "음악", game: "노래·커버", viewers: 540, regular: false, need: ["클립", "방송 꾸미기"],
    url: "https://chzzk.naver.com/", one: "신청곡 받는 노래 방송",
    intro: "발라드와 애니송 커버를 주로 부릅니다.", traits: ["노래", "커버", "신청곡"],
    pros: ["음질 좋은 방송 세팅"], schedule: "주말 오후 9시", videos: [] },
  { name: "한솔TV", platform: "SOOP", cat: "스포츠", game: "야구 중계", viewers: 1200, regular: true, need: ["하이라이트"],
    url: "https://chzzk.naver.com/", one: "같이 보는 야구 응원 방송",
    intro: "프로야구 시즌에 경기를 같이 보며 응원합니다.", traits: ["야구", "같이보기"],
    pros: ["시즌 중 거의 매일 방송"], schedule: "경기 있는 날 오후 6시 30분", videos: [] },
  { name: "쿡덕", platform: "트위치", cat: "먹방·요리", game: "요리 방송", viewers: 210, regular: false, need: ["쇼츠", "썸네일"],
    url: "https://chzzk.naver.com/", one: "자취 요리 방송",
    intro: "냉장고 재료로 만드는 간단 요리 방송입니다.", traits: ["요리", "자취"],
    pros: ["쇼츠로 자르기 좋은 짧은 레시피"], schedule: "주 2회", videos: [] },
  { name: "루나빛", platform: "치지직", vtuber: true, cat: "게임", game: "공포 게임·노래", viewers: 430, regular: true, need: ["클립", "쇼츠", "방송 꾸미기"],
    url: "https://chzzk.naver.com/", one: "공포 게임 하는 달토끼 버튜버",
    intro: "Live2D 모델로 방송하는 버튜버예요. 공포 게임 리액션과 노래 클립을 함께 만들 편집자를 찾아요.", traits: ["버튜버", "공포 게임", "노래"],
    pros: ["리액션이 커서 클립 소스가 많음"], schedule: "주 4회 오후 9시", videos: [] },
  { name: "밤하늘", platform: "치지직", cat: "게임", game: "FPS·배틀로얄", viewers: 670, regular: true, need: ["쇼츠", "하이라이트"],
    url: "https://chzzk.naver.com/", one: "새벽 배그·발로란트",
    intro: "새벽 시간대 FPS 게임 방송입니다.", traits: ["FPS", "새벽 방송"],
    pros: ["킬 장면 위주라 쇼츠 만들기 쉬움"], schedule: "매일 새벽 1시~5시", videos: [] }
];
const SAMPLE_EDITORS = [
  { name: "하늘", type: "영상 편집", cats: ["게임", "스포츠"], note: "방송 하이라이트·예능 컷편집", price: 80000, regular: true,
    one: "방송 하이라이트 전문 편집자", intro: "게임·스포츠 방송 VOD에서 재밌는 장면을 찾아 10~15분 하이라이트로 만듭니다.",
    traits: ["하이라이트", "예능 자막", "빠른 피드백"], pros: ["3시간 VOD를 이틀 안에 편집", "수정 2회 무료"],
    tools: "프리미어 프로, 애프터 이펙트", days: "건당 2일", videos: [{ title: "게임 방송 하이라이트 (예시)", url: "" }] },
  { name: "민재", type: "영상 편집", cats: ["게임"], note: "쇼츠·클립 빠른 편집", price: 50000, regular: true,
    one: "쇼츠 전문", intro: "방송 클립을 세로 쇼츠로 빠르게 만듭니다.", traits: ["쇼츠", "세로 영상"],
    pros: ["하루 5개까지 가능"], tools: "캡컷, 프리미어 프로", days: "당일~1일", videos: [] },
  { name: "서연", type: "썸네일·디자인", cats: ["게임", "토크"], note: "클릭을 부르는 썸네일", price: 30000, regular: false,
    one: "썸네일 디자이너", intro: "채널 분위기에 맞는 썸네일을 만듭니다.", traits: ["썸네일", "채널 아트"],
    pros: ["시안 2개 제공"], tools: "포토샵", days: "1일", videos: [] },
  { name: "도윤", type: "자막", cats: ["토크", "먹방·요리"], note: "예능 자막, 오탈자 검수", price: 40000, regular: true,
    one: "자막 전문", intro: "말자막과 예능 자막을 정확하게 넣습니다.", traits: ["말자막", "예능 자막"],
    pros: ["오탈자 검수 포함"], tools: "브루, 프리미어 프로", days: "1~2일", videos: [] },
  { name: "모모", type: "버튜버 모델·리깅", vtuberOk: true, cats: ["게임", "음악"], note: "Live2D 모델 제작·리깅", price: 300000, regular: false,
    one: "버튜버 Live2D 모델 작가", intro: "캐릭터 원화부터 Live2D 리깅까지 한 번에 작업해요.", traits: ["Live2D", "리깅", "캐릭터 원화"],
    pros: ["표정 20종 이상 기본 제공"], tools: "Live2D Cubism, 클립 스튜디오", days: "3~4주", videos: [] },
  { name: "지우", type: "방송 꾸미기", vtuberOk: true, cats: ["음악", "게임"], note: "오버레이·알림창·이모티콘", price: 100000, regular: false,
    one: "방송 화면 디자이너", intro: "오버레이, 후원 알림창, 이모티콘을 만듭니다.", traits: ["오버레이", "알림창", "이모티콘"],
    pros: ["OBS 적용까지 도와드림"], tools: "포토샵, 애프터 이펙트", days: "3~5일", videos: [] },
  { name: "예린", type: "영상 편집", cats: ["토크", "음악"], note: "토크·노래 방송 하이라이트", price: 70000, regular: true,
    one: "토크·노래 방송 편집", intro: "토크와 노래 방송의 분위기를 살려 편집합니다.", traits: ["토크", "노래 클립"],
    pros: ["음향 보정 포함"], tools: "프리미어 프로", days: "2일", videos: [] }
];


// ===== Firebase 설정 =====
const firebaseConfig = {
  apiKey: "AIzaSyC4sobLvUydYd6_sSUPF3XTeVORkQ7UPpo",
  authDomain: "cuton-f0dff.firebaseapp.com",
  projectId: "cuton-f0dff",
  storageBucket: "cuton-f0dff.firebasestorage.app",
  messagingSenderId: "704747197249",
  appId: "1:704747197249:web:dd471771bc2adc706107c0"
};
const FB = "https://www.gstatic.com/firebasejs/13.5.1/";

// 예전 연습용 로그인 기록 정리
["cutmate-profiles", "cuton-accounts", "cuton-session"].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });

// ===== 욕설·부적절한 말 막기 =====
// 띄어쓰기, 숫자, 기호를 빼고 검사해서 "시 1 발", "씨.발" 같은 변형도 잡습니다.
// 막을 단어는 이 목록에 더하거나 빼면 됩니다.
const BAD_WORDS = [
  "시발", "씨발", "씨바", "씨빨", "씨팔", "시팔", "ㅅㅂ", "ㅆㅂ", "ㅆㅃ", "병신", "븅신", "빙신", "ㅂㅅ", "좆", "존나", "졸라", "ㅈㄴ",
  "개새끼", "개새기", "개색기", "개색히", "개쉐", "개세끼", "새끼야", "지랄", "ㅈㄹ", "썅", "쌍년", "쌍놈", "미친놈", "미친년", "미친새",
  "니애미", "니미럴", "느금", "엠창", "애미뒤", "애비뒤", "씹새", "씹년", "씹놈", "씹창", "씹할", "씹팔", "염병", "옘병", "닥쳐", "호로새", "호로자식", "후장",
  "섹스", "야동", "포르노", "fuck", "fuk", "shit", "bitch", "asshole", "motherf", "dick", "pussy", "porn"
];
const squash = t => String(t || "").toLowerCase().replace(/[\s\d.,_\-*~!?@#$%^&+=/\\|'"`:;()\[\]{}<>·…♡♥☆★ㆍ]/g, "");
function findBadWord(...texts) {
  const flat = squash(texts.flat(Infinity).join(" "));
  const hit = BAD_WORDS.find(w => flat.includes(w));
  return hit ? hit[0] + "*".repeat(Math.max(1, hit.length - 1)) : "";
}
const badMsg = w => `부적절한 표현("${w}")이 들어 있어요. 고친 뒤 다시 시도해 주세요.`;

// ===== 데이터 =====
// 예시 프로필(sample) + Firestore에 저장된 실제 프로필
SAMPLE_CREATORS.forEach(c => Object.assign(c, { id: "sample-c-" + c.name, kind: "creator", sample: true, url: PLATFORM_URL[c.platform] || c.url }));
SAMPLE_EDITORS.forEach(e => Object.assign(e, { id: "sample-e-" + e.name, kind: "editor", sample: true }));
const creators = [], editors = [];
let hiddenSamples = new Set(); // 관리자가 숨긴 예시 프로필 (Firestore settings/site)
let dbProfiles = {}; // { uid: 프로필 }
function rebuild() {
  const real = Object.entries(dbProfiles).filter(([, p]) => !p.banned).map(([id, p]) => ({ ...p, id }))
    .sort((a, b) => (b.updatedAt?.toMillis?.() || Date.now()) - (a.updatedAt?.toMillis?.() || Date.now()));
  creators.length = 0; editors.length = 0;
  // 실제 회원이 3명 이상 생기면 예시 프로필은 자동으로 숨겨요
  const rc = real.filter(p => p.kind === "creator"), re = real.filter(p => p.kind === "editor");
  const shown = arr => arr.filter(x => !hiddenSamples.has(x.id));
  creators.push(...rc, ...(rc.length < 3 ? shown(SAMPLE_CREATORS) : []));
  editors.push(...re, ...(re.length < 3 ? shown(SAMPLE_EDITORS) : []));
}
rebuild();
const listOf = kind => (kind === "creator" ? creators : editors);
const findP = (kind, id) => listOf(kind).find(p => p.id === id)
  || (user && id === user.uid && dbProfiles[id]?.kind === kind ? { ...dbProfiles[id], id } : undefined);

// ===== 로그인 상태 =====
let fb = null;          // Firebase 함수들 (불러오면 채워짐)
let user = null;        // 로그인한 Google 계정
let inbox = [];         // 받은 연락
let stopInbox = null;
const me = () => (user && dbProfiles[user.uid]) ? { uid: user.uid, kind: dbProfiles[user.uid].kind } : null;
const isBanned = () => !!(user && dbProfiles[user.uid]?.banned);
const BAN_TEXT = "이용 규칙 위반으로 이용이 정지된 계정이에요. 연락 보내기와 프로필 수정을 할 수 없어요. 이의가 있으면 고객센터로 문의해 주세요.";
const isMine = (kind, id) => { const m = me(); return !!m && m.kind === kind && id === m.uid; };

// ===== 화면 조각 =====
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tagHtml = arr => `<p class="tags">${(arr || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</p>`;
const platBadge = p => `<span class="plat" data-p="${esc(p || "기타")}">${esc(p || "기타")}</span>`;
const AV = ["#A5D8FF", "#FFD166", "#FF9EB5", "#9BE7C4", "#C9B8FF", "#FFC09F"];
const avColor = n => AV[[...String(n)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % AV.length];
const avHtml = (p, id = "") => p.photo
  ? `<div class="av has-photo"${id ? ` id="${id}"` : ""}><img src="${esc(p.photo)}" alt="${esc(p.name)} 프로필 사진"></div>`
  : `<div class="av"${id ? ` id="${id}"` : ""} style="background:${avColor(p.name)}">${esc(String(p.name || "?")[0])}</div>`;
const vtBadge = (kind, p) => kind === "creator" ? (p.vtuber ? ' <span class="vt">버튜버</span>' : "") : (p.vtuberOk ? ' <span class="vt">버튜버 OK</span>' : "");
const marks = (kind, p) => `${vtBadge(kind, p)}${p.verified ? ' <span class="verified" title="운영자가 방송 채널 주인임을 확인했어요">✓ 채널 인증</span>' : ""}${isMine(kind, p.id) ? ' <span class="mine">내 프로필</span>' : ""}${p.sample ? ' <span class="sample">예시</span>' : ""}${starHtml(p.id)}`;
let reviews = [];
const reviewsOf = id => reviews.filter(r => r.to === id);
function starHtml(id) {
  const rs = reviewsOf(id); if (!rs.length) return "";
  const avg = rs.reduce((a, r) => a + r.rating, 0) / rs.length;
  return ` <span class="stars" title="후기 ${rs.length}개">★ ${avg.toFixed(1)} <small>(${rs.length})</small></span>`;
}

// 올린 사진을 작은 정사각형으로 줄여서 저장 (DB 공간 아끼기)
function shrinkPhoto(file, size = 240) {
  return new Promise((ok, bad) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const c = document.createElement("canvas"), side = Math.min(img.width, img.height);
      c.width = c.height = size;
      c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      ok(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); bad(); };
    img.src = url;
  });
}

// 목록 카드
const creatorCard = c => `
  <article class="ed" data-open="creator" data-id="${esc(c.id)}">
    ${avHtml(c)}
    <div class="body">
      <h3>${platBadge(c.platform)}<button class="name" data-open-btn>${esc(c.name)}</button>${marks("creator", c)}${c.regular ? ' <span class="badge">정기 편집자 구함</span>' : ""}</h3>
      <p>${esc(c.cat)} · ${esc(c.game || "방송 미정")} · 평균 시청자 ${(c.viewers || 0).toLocaleString()}명</p>
      ${tagHtml(c.need)}
      ${chanUrl(c) ? `<a href="${esc(chanUrl(c))}" target="_blank" rel="noopener">${esc(c.platform)} 채널 보기</a>` : ""}
    </div>
    ${isMine("creator", c.id) ? "" : `<button class="ghost" data-contact="creator" data-id="${esc(c.id)}">제안 보내기</button>`}
  </article>`;
const editorCard = e => `
  <article class="ed" data-open="editor" data-id="${esc(e.id)}">
    ${avHtml(e)}
    <div class="body">
      <h3><button class="name" data-open-btn>${esc(e.name)}</button><span class="role">${esc(e.type)}</span>${marks("editor", e)}${e.regular ? ' <span class="badge">정기 의뢰 가능</span>' : ""}</h3>
      <p>${esc(e.one || e.note || "")}</p>
      ${tagHtml(e.cats)}
      <p><b>${(e.price || 0).toLocaleString()}원</b>부터</p>
    </div>
    ${isMine("editor", e.id) ? "" : `<button class="ghost" data-contact="editor" data-id="${esc(e.id)}">의뢰 문의</button>`}
  </article>`;

// ===== 검색 + 카테고리 + 플랫폼 + 정기 필터 =====
const redraw = {}, setFilter = {};
function setupBrowse(id, data, catKey, card) {
  const st = { cat: "전체", q: "", reg: false, plat: "", vt: false };
  const vtBox = document.getElementById("v-" + id);
  if (vtBox) vtBox.addEventListener("change", e => { st.vt = e.target.checked; draw(); });
  const platSel = document.getElementById("p-" + id);
  if (platSel) { platSel.innerHTML += PLATFORMS.map(p => `<option>${p}</option>`).join(""); platSel.addEventListener("change", e => { st.plat = e.target.value; draw(); }); }
  const chips = document.getElementById("chips-" + id);
  const list = document.getElementById("list-" + id);
  const draw = () => {
    const cats = ["전체", ...new Set(data.map(d => d[catKey]).filter(Boolean))];
    chips.innerHTML = cats.map(c => `<button class="chip" aria-pressed="${c === st.cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    const q = st.q.trim().toLowerCase();
    const items = data.filter(d =>
      (st.cat === "전체" || d[catKey] === st.cat) &&
      (!st.reg || d.regular) &&
      (!st.vt || d.vtuber || d.vtuberOk) &&
      (!st.plat || d.platform === st.plat) &&
      (!q || [d.vtuber || d.vtuberOk ? "버튜버 vtuber" : "", d.name, d.platform, d.cat, d.game, d.type, d.note, d.one, d.intro, ...(d.cats || []), ...(d.need || []), ...(d.traits || [])]
        .join(" ").toLowerCase().includes(q)));
    list.innerHTML = items.length ? items.map(card).join("") : emptyBox("조건에 맞는 결과가 없어요. 검색어나 필터를 바꿔 보세요.", "lol");
  };
  chips.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (b) { st.cat = b.dataset.c; draw(); } });
  document.getElementById("q-" + id).addEventListener("input", e => { st.q = e.target.value; draw(); });
  document.getElementById("r-" + id).addEventListener("change", e => { st.reg = e.target.checked; draw(); });
  redraw[id] = draw;
  setFilter[id] = (cat, q, plat, vt) => {
    st.cat = cat || "전체"; st.q = q || ""; st.plat = plat || ""; st.vt = !!vt;
    if (vtBox) vtBox.checked = st.vt;
    if (platSel) platSel.value = st.plat;
    document.getElementById("q-" + id).value = st.q;
    draw();
  };
  draw();
}
setupBrowse("editors", editors, "type", editorCard);
setupBrowse("creators", creators, "cat", creatorCard);

// 영상 주소 → 화면에 넣을 영상
function videoHtml(v) {
  const url = (v.url || "").trim();
  let frame = "";
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) frame = `<iframe src="https://www.youtube.com/embed/${yt[1]}" title="${esc(v.title)}" allowfullscreen loading="lazy"></iframe>`;
  else if (/\.(mp4|webm)(\?|$)/i.test(url)) frame = `<video src="${esc(url)}" controls preload="metadata"></video>`;
  else if (url) frame = `<span>이 주소는 바로 재생할 수 없어요.<br>아래 링크로 보세요.</span>`;
  else frame = `<span>영상 주소가 아직 없어요.</span>`;
  const link = url && !yt ? `<a href="${esc(url)}" target="_blank" rel="noopener">보러 가기</a>` : "";
  return `<figure class="video"><div class="frame">${frame}</div><figcaption>${esc(v.title || "제목 없음")}${link}</figcaption></figure>`;
}

// ===== 상세 프로필 =====
const profile = document.getElementById("profile");
let cur = null;      // { kind, id, from }
let editing = false;

function showProfile() {
  editing = false;
  const p = findP(cur.kind, cur.id);
  if (!p) { profile.innerHTML = `<button class="back" data-back>← 목록으로</button><p class="empty">이 프로필을 찾을 수 없어요. 삭제되었을 수 있어요.</p>`; return; }
  const { kind } = cur, isC = kind === "creator", mine = isMine(kind, p.id);
  const facts = isC
    ? [["방송 플랫폼", p.platform], ["방송 카테고리", p.cat + (p.vtuber ? " · 버튜버" : "")], ["주로 하는 방송", p.game || "미정"], ["평균 시청자", (p.viewers || 0).toLocaleString() + "명"], ["방송 시간", p.schedule || "미정"]]
    : [["편집 분야", p.type + (p.vtuberOk ? " · 버튜버 OK" : "")], ["가격", (p.price || 0).toLocaleString() + "원부터"], ["작업 기간", p.days || "협의"], ["사용 프로그램", p.tools || "-"]];
  const sec = (title, body) => `<section class="pf-sec"><h3>${title}</h3>${body}</section>`;
  const empty = `<p class="pf-empty">아직 적지 않았어요.</p>`;
  profile.innerHTML = `
    <button class="back" data-back>← 목록으로</button>
    <div class="pf-head">
      ${avHtml(p)}
      <div>
        <h2>${isC ? platBadge(p.platform) : ""}${esc(p.name)}${isC ? "" : `<span class="role">${esc(p.type)}</span>`}${marks(kind, p)}${p.regular ? ` <span class="badge">${isC ? "정기 편집자 구함" : "정기 의뢰 가능"}</span>` : ""}</h2>
        <p class="one">${esc(p.one || "")}</p>
        <div class="pf-actions">
          ${isC && chanUrl(p) ? `<a class="ghost" href="${esc(chanUrl(p))}" target="_blank" rel="noopener">${esc(p.platform)} 채널 보기</a>` : ""}
          ${mine
            ? `<button class="cta" data-edit>프로필 수정</button><button class="ghost" data-copy-link>프로필 링크 복사</button>`
            : `<button class="cta" data-contact="${kind}" data-id="${esc(p.id)}">${isC ? "제안 보내기" : "의뢰 문의"}</button>${p.sample && isAdmin ? `<button class="danger-btn" data-hide-sample="${esc(p.id)}">이 예시 숨기기 (관리자)</button>` : ""}${p.sample ? "" : `<button class="danger-btn" data-report="profile" data-id="${esc(p.id)}" data-name="${esc(p.name)}">신고</button>`}`}
        </div>
      </div>
    </div>
    ${sec("한눈에 보기", `<div class="pf-facts">${facts.map(([k, v]) => `<div><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>`)}
    ${sec("소개", p.intro ? `<p>${esc(p.intro)}</p>` : empty)}
    ${sec("특징", p.traits?.length ? tagHtml(p.traits) : empty)}
    ${sec("장점", p.pros?.length ? `<ul class="pros">${p.pros.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : empty)}
    ${sec(isC ? "원하는 작업" : "작업 카테고리", (isC ? p.need : p.cats)?.length ? tagHtml(isC ? p.need : p.cats) : empty)}
    ${sec(isC ? "방송 영상" : "포트폴리오", p.videos?.length ? `<div class="videos">${p.videos.map(videoHtml).join("")}</div>` : empty)}
    ${p.sample ? "" : reviewsHtml(p)}
    ${mine && kind === "creator" ? verifyHtml(p) : ""}
    ${mine ? withdrawHtml() : ""}
  `;
}

const CATS = ["게임", "토크", "음악", "스포츠", "먹방·요리", "기타"];
const TYPES = ["영상 편집", "썸네일·디자인", "자막", "방송 꾸미기", "버튜버 모델·리깅"];
const opts = (arr, v) => arr.map(x => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("");
const blankProfile = (kind, name) => kind === "creator"
  ? { kind, name, platform: "치지직", cat: "게임", game: "", viewers: 0, regular: false, need: [], url: "", one: "", intro: "", traits: [], pros: [], schedule: "", videos: [], photo: "" }
  : { kind, name, type: "영상 편집", cats: [], note: "", price: 0, regular: false, one: "", intro: "", traits: [], pros: [], tools: "", days: "", videos: [], photo: "" };

function editProfile() {
  const p = findP(cur.kind, cur.id), { kind } = cur, isC = kind === "creator";
  if (!p || !isMine(kind, p.id)) return showProfile();
  if (isBanned()) { showBanner(BAN_TEXT); return showProfile(); }
  editing = true;
  const row = (v = {}) => `<div class="pf-row">
      <input name="vt" placeholder="영상 제목" value="${esc(v.title)}">
      <input name="vu" type="url" placeholder="영상 주소 (유튜브는 바로 재생)" value="${esc(v.url)}">
      <button type="button" data-del>삭제</button></div>`;
  profile.innerHTML = `
    <button class="back" data-cancel>← 수정 취소</button>
    <h2>프로필 수정</h2>
    <form class="pf-form" id="pf-form" novalidate>
      <div class="pf-photo">
        ${avHtml(p, "pf-av")}
        <div>
          <b>프로필 사진</b>
          <div class="pf-btns">
            <label class="ghost file-btn">사진 선택<input type="file" id="pf-file" accept="image/*"></label>
            <button type="button" class="ghost" data-photo-del ${p.photo ? "" : "hidden"}>사진 빼기</button>
          </div>
          <span class="hint">${isC ? "방송 화면이나 캐릭터 사진" : "작업물 대표 이미지나 내 로고"}을 넣으면 어떤 사람인지 한눈에 알 수 있어요. 가운데를 정사각형으로 잘라서 넣어요.</span>
        </div>
      </div>
      <label>이름<input name="name" value="${esc(p.name)}" required maxlength="30"></label>
      <label>한 줄 소개<input name="one" value="${esc(p.one)}" maxlength="60" placeholder="${isC ? "예: 매일 저녁 롤 솔랭 방송" : "예: 방송 하이라이트 전문 편집자"}"></label>
      ${isC ? `<label>방송 플랫폼<select name="platform">${opts(PLATFORMS, p.platform)}</select></label>
               <label>방송 카테고리<select name="cat">${opts(CATS, p.cat)}</select></label>
               <label>주로 하는 방송 <span class="hint">게임 이름 등</span><input name="game" value="${esc(p.game)}" placeholder="예: 리그 오브 레전드"></label>
               <label>평균 시청자 수<input name="viewers" type="number" min="0" value="${p.viewers || 0}"></label>
               <label>원하는 작업 <span class="hint">쉼표(,)로 구분</span><input name="need" value="${esc((p.need || []).join(", "))}" placeholder="예: 하이라이트, 쇼츠, 썸네일"></label>
               <label>방송 채널 주소 <span class="hint">내 채널 페이지 주소를 그대로 붙여넣어 주세요</span><input name="url" type="url" value="${esc(isDefaultUrl(p.url) ? "" : p.url)}" placeholder="예: https://www.youtube.com/@내채널"></label>
               <label>방송 시간<input name="schedule" value="${esc(p.schedule)}" placeholder="예: 매일 오후 8시~새벽 1시"></label>`
            : `<label>편집 분야<select name="type">${opts(TYPES, p.type)}</select></label>
               <label>작업 카테고리 <span class="hint">쉼표(,)로 구분</span><input name="cats" value="${esc((p.cats || []).join(", "))}" placeholder="예: 게임, 토크"></label>
               <label>시작 가격 (원)<input name="price" type="number" min="0" step="10000" value="${p.price || 0}"></label>
               <label>작업 기간<input name="days" value="${esc(p.days)}" placeholder="예: 건당 2일"></label>
               <label>사용 프로그램<input name="tools" value="${esc(p.tools)}" placeholder="예: 프리미어 프로, 애프터 이펙트"></label>`}
      <label>소개<textarea name="intro" rows="5" placeholder="${isC ? "어떤 방송을 하는지, 어떤 편집자를 찾는지 적어 주세요." : "어떤 편집을 잘하는지, 경력은 어떤지 적어 주세요."}">${esc(p.intro)}</textarea></label>
      <label>특징 <span class="hint">쉼표(,)로 구분</span><input name="traits" value="${esc((p.traits || []).join(", "))}"></label>
      <label>장점 <span class="hint">한 줄에 하나씩</span><textarea name="pros" rows="4">${esc((p.pros || []).join("\n"))}</textarea></label>
      <label class="chk"><input type="checkbox" name="regular" ${p.regular ? "checked" : ""}>${isC ? "정기 편집자 구함" : "정기 의뢰 가능"}</label>
      <label class="chk"><input type="checkbox" name="vt" ${(isC ? p.vtuber : p.vtuberOk) ? "checked" : ""}>${isC ? "버튜버로 방송해요 (가상 캐릭터·Live2D 등)" : "버튜버 방송도 작업할 수 있어요"}</label>
      <fieldset>
        <legend>${isC ? "방송 영상" : "포트폴리오 영상"}</legend>
        <div id="pf-videos" style="width:100%">${(p.videos || []).map(row).join("")}</div>
        <button type="button" class="ghost" data-add>영상 추가</button>
      </fieldset>
      <div class="pf-btns">
        <button class="cta" type="submit">저장하기</button>
        <button class="ghost" type="button" data-cancel>취소</button>
      </div>
      <p id="pf-msg" role="status"></p>
    </form>
    ${withdrawHtml()}`;
  const form = document.getElementById("pf-form"), box = document.getElementById("pf-videos"), msg = document.getElementById("pf-msg");
  let photo = p.photo || "";
  const showPhoto = () => {
    document.getElementById("pf-av").outerHTML = avHtml({ name: form.elements.name.value || p.name, photo }, "pf-av");
    form.querySelector("[data-photo-del]").hidden = !photo;
  };
  document.getElementById("pf-file").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { msg.className = "bad"; msg.textContent = "사진 파일만 올릴 수 있어요."; return; }
    try { photo = await shrinkPhoto(file); msg.textContent = ""; showPhoto(); }
    catch (err) { msg.className = "bad"; msg.textContent = "이 사진은 열 수 없어요. 다른 사진을 골라 주세요."; }
    e.target.value = "";
  });
  form.addEventListener("click", e => {
    if (e.target.closest("[data-add]")) box.insertAdjacentHTML("beforeend", row());
    const d = e.target.closest("[data-del]"); if (d) d.parentElement.remove();
    if (e.target.closest("[data-photo-del]")) { photo = ""; showPhoto(); }
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = form.elements;
    if (!f.name.value.trim()) { f.name.classList.add("err"); msg.className = "bad"; msg.textContent = "이름을 적어 주세요."; return; }
    const split = (s, by) => s.split(by).map(x => x.trim()).filter(Boolean);
    const data = {
      kind, name: f.name.value.trim(), photo, one: f.one.value.trim(), intro: f.intro.value.trim(),
      traits: split(f.traits.value, ","), pros: split(f.pros.value, "\n"), regular: f.regular.checked,
      [isC ? "vtuber" : "vtuberOk"]: f.vt.checked,
      videos: [...box.querySelectorAll(".pf-row")].map(r => ({ title: r.querySelector("[name=vt]").value.trim(), url: r.querySelector("[name=vu]").value.trim() }))
        .filter(v => v.title || v.url)
    };
    if (isC) Object.assign(data, { platform: f.platform.value, cat: f.cat.value, game: f.game.value.trim(), viewers: Number(f.viewers.value) || 0, need: split(f.need.value, ","),
      url: (f.url.value.trim() && !isDefaultUrl(f.url.value.trim())) ? f.url.value.trim() : (PLATFORM_URL[f.platform.value] || ""), schedule: f.schedule.value.trim() });
    else Object.assign(data, { type: f.type.value, cats: split(f.cats.value, ","), note: f.one.value.trim(),
      price: Number(f.price.value) || 0, days: f.days.value.trim(), tools: f.tools.value.trim() });
    if (isC) {
      const u = f.url.value.trim(), up = platformOfUrl(u);
      if (u && !/^https?:\/\//i.test(u)) { msg.className = "bad"; msg.textContent = "채널 주소는 https:// 로 시작해야 해요."; f.url.classList.add("err"); return; }
      if (up && up !== f.platform.value) { msg.className = "bad"; msg.textContent = `채널 주소는 ${up} 주소인데 방송 플랫폼은 ${f.platform.value}(으)로 되어 있어요. 둘 중 하나를 맞춰 주세요.`; f.platform.classList.add("err"); return; }
    }
    const bad = findBadWord(Object.entries(data).filter(([k]) => k !== "photo" && k !== "url").map(([, v]) => v), data.videos.map(v => v.title));
    if (bad) { msg.className = "bad"; msg.textContent = badMsg(bad); return; }
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true; msg.className = ""; msg.textContent = "저장하는 중…";
    try {
      await saveProfile(data);
      showProfile(); window.scrollTo(0, 0);
    } catch (err) {
      msg.className = "bad"; msg.textContent = errText(err, "저장하지 못했어요.");
      btn.disabled = false;
    }
  });
}

async function saveProfile(data) {
  if (!fb || !user) throw new Error("not-ready");
  const old = dbProfiles[user.uid];
  if (old?.verified && data.url !== undefined && data.url !== old.url) data.verified = false; // 채널이 바뀌면 다시 인증
  data.updatedAt = fb.serverTimestamp();
  await fb.setDoc(fb.doc(fb.db, "profiles", user.uid), data, { merge: true });
  dbProfiles[user.uid] = { ...(dbProfiles[user.uid] || {}), ...data, updatedAt: null };
  refreshAll();
}

const withdrawHtml = () => `
    <section class="danger" id="withdraw">
      <h3>회원 탈퇴</h3>
      <p>프로필, 주고받은 연락, 등록한 의뢰, 고객센터 문의, 로그인 계정이 모두 삭제되고 되돌릴 수 없어요.</p>
      <button type="button" class="danger-btn" id="delete-account">회원 탈퇴하기</button>
      <p id="del-msg" role="status"></p>
    </section>`;
async function deleteAccount() {
  const btn = document.getElementById("delete-account"), dm = document.getElementById("del-msg");
  if (btn.dataset.sure !== "1") { btn.dataset.sure = "1"; btn.textContent = "정말 탈퇴할게요 (한 번 더 누르기)"; return; }
  btn.disabled = true; dm.className = ""; dm.textContent = "삭제하는 중…";
  try {
    const uid = user.uid, del = async q => { const snap = await fb.getDocs(q); await Promise.all(snap.docs.map(d => fb.deleteDoc(d.ref))); };
    const col = n => fb.collection(fb.db, n);
    await del(fb.query(col("messages"), fb.where("from", "==", uid)));
    await del(fb.query(col("messages"), fb.where("to", "==", uid)));
    await del(fb.query(col("requests"), fb.where("owner", "==", uid)));
    await del(fb.query(col("inquiries"), fb.where("owner", "==", uid)));
    await del(fb.query(col("reviews"), fb.where("from", "==", uid)));
    await fb.deleteDoc(fb.doc(fb.db, "verifyRequests", uid)).catch(() => {});
    await fb.deleteDoc(fb.doc(fb.db, "profiles", uid));
    delete dbProfiles[uid];
    try { await fb.deleteUser(fb.auth.currentUser); }
    catch (err) {
      // 로그인한 지 오래되면 Google이 한 번 더 로그인을 요구해요
      if (!String(err.code).includes("requires-recent-login")) throw err;
      await fb.reauthenticateWithPopup(fb.auth.currentUser, new fb.GoogleAuthProvider());
      await fb.deleteUser(fb.auth.currentUser);
    }
    editing = false; cur = null;
    go("home"); showBanner("탈퇴가 완료됐어요. 그동안 이용해 주셔서 고마워요.");
    setTimeout(() => showBanner(""), 6000);
  } catch (err) {
    dm.className = "bad"; dm.textContent = errText(err, "탈퇴를 끝내지 못했어요.");
    btn.disabled = false; btn.dataset.sure = ""; btn.textContent = "회원 탈퇴하기";
  }
}

// ===== 화면 전환 =====
const views = document.querySelectorAll(".view");
const go = id => {
  views.forEach(v => (v.hidden = v.id !== id)); window.scrollTo(0, 0);
  const menuOf = { profile: cur?.from, request: "request" };
  document.querySelectorAll(".top-menu [data-go]").forEach(b => b.toggleAttribute("aria-current", b.dataset.go === (menuOf[id] || id)));
  if (id !== "profile") history.replaceState(null, "", id === "reqs" ? "#reqs" : location.pathname + location.search);
  if (id === "inbox") { box = "in"; renderInbox(); setTimeout(markRead, 800); }
  if (id === "admin") renderAdmin();
  if (id === "reqs") renderReqs();
  if (id === "request") prefillRequest();
};
function openProfile(kind, id) {
  cur = { kind, id, from: kind === "creator" ? "creators" : "editors" };
  showProfile();
  go("profile");
  history.replaceState(null, "", `#p/${kind}/${id}`);
}
function refreshAll() {
  rebuild();
  redraw.creators(); redraw.editors(); renderHome(); renderNav(); renderSide();
// 폰에서는 검색창 안내 문구를 짧게
{
  const qIn = document.querySelector("#home-search [name=q]"), longPh = qIn.placeholder, mq = matchMedia("(max-width:760px)");
  const setPh = () => { qIn.placeholder = mq.matches ? "검색 (예: 롤, 쇼츠)" : longPh; };
  setPh(); mq.addEventListener?.("change", setPh);
} renderReqs(); renderAdmin(); renderSide();
  if (cur && !profile.hidden && !editing) showProfile();
}

// ===== 연락 보내기 =====
const dlg = document.getElementById("dlg"), note = document.getElementById("dlg-note");
let target = null, mode = "contact", reportInfo = null;
const contactWrap = () => document.getElementById("dlg-contact").closest("label");
function openReport(info) {
  if (!user) return openLogin("신고하려면 먼저 로그인해 주세요.");
  if (info.type === "message") info.quote = (inbox.find(m => m.id === info.messageId)?.text || "").slice(0, 500);
  mode = "report"; reportInfo = info;
  document.getElementById("dlg-title").textContent = `${info.targetName}님 신고하기`;
  document.getElementById("dlg-msg").placeholder = "어떤 문제가 있는지 적어 주세요. (욕설, 사기 의심, 불법 촬영물 등)";
  contactWrap().hidden = true;
  note.textContent = ""; note.className = "";
  document.getElementById("dlg-send").disabled = false;
  document.getElementById("dlg-send").textContent = "신고하기";
  dlg.showModal();
}
function openContact(kind, id, prefill = "", title = "") {
  if (!user) return openLogin("연락하려면 먼저 로그인해 주세요.");
  if (!me()) return openLogin("연락하려면 먼저 프로필을 만들어 주세요.");
  if (isBanned()) { showBanner(BAN_TEXT); return window.scrollTo(0, 0); }
  target = findP(kind, id);
  if (!target) { showBanner("상대 프로필을 찾을 수 없어요. 탈퇴했거나 이용이 정지된 회원일 수 있어요."); return window.scrollTo(0, 0); }
  document.getElementById("dlg-msg").value = prefill;
  mode = "contact"; contactWrap().hidden = false;
  document.getElementById("dlg-msg").placeholder = "어떤 작업을 함께하고 싶은지 적어 주세요.";
  document.getElementById("dlg-send").textContent = "보내기";
  document.getElementById("dlg-title").textContent = title || (kind === "creator" ? `${target.name}님에게 제안 보내기` : `${target.name}님에게 의뢰 문의`);
  note.textContent = target.sample ? "예시 프로필이라 실제로 전달되지는 않아요." : "";
  note.className = "";
  document.getElementById("dlg-send").disabled = false;
  dlg.showModal();
}
document.getElementById("dlg-close").addEventListener("click", () => dlg.close());
dlg.addEventListener("close", () => { contactWrap().hidden = false; document.getElementById("dlg-send").textContent = "보내기"; });
document.getElementById("dlg-send").addEventListener("click", async () => {
  const m = document.getElementById("dlg-msg"), k = document.getElementById("dlg-contact"), btn = document.getElementById("dlg-send");
  if (mode === "report") {
    if (!m.value.trim()) { note.className = "bad"; note.textContent = "신고 이유를 적어 주세요."; return; }
    btn.disabled = true; note.className = ""; note.textContent = "신고하는 중…";
    try {
      await fb.addDoc(fb.collection(fb.db, "reports"), { from: user.uid, ...reportInfo, reason: m.value.trim().slice(0, 1000), createdAt: fb.serverTimestamp() });
      notifyAdmin("신고", `${reportInfo.type === "message" ? "연락" : "프로필"} 신고 · 대상: ${reportInfo.targetName}`, m.value.trim() + (reportInfo.quote ? `\n\n[신고된 메시지]\n${reportInfo.quote}` : ""));
      note.className = "ok"; note.textContent = "신고가 접수됐어요. 운영자가 확인할게요.";
      m.value = "";
    } catch (err) { note.className = "bad"; note.textContent = errText(err, "신고하지 못했어요."); btn.disabled = false; }
    return;
  }
  if (m.value.length > 1000) { note.className = "bad"; note.textContent = "메시지는 1000자까지 쓸 수 있어요."; return; }
  const badDm = findBadWord(m.value, k.value);
  if (badDm) { note.className = "bad"; note.textContent = badMsg(badDm); return; }
  if (!m.value.trim() || !k.value.trim()) { note.className = "bad"; note.textContent = "메시지와 연락 방법을 모두 적어 주세요."; return; }
  if (target.sample) { note.className = "ok"; note.textContent = "예시 프로필이라 보내지 않았어요. 실제 회원에게는 이렇게 전달돼요."; return; }
  btn.disabled = true; note.className = ""; note.textContent = "보내는 중…";
  try {
    const mine = dbProfiles[user.uid];
    await fb.addDoc(fb.collection(fb.db, "messages"), {
      from: user.uid, fromName: mine.name, fromKind: mine.kind,
      to: target.id, toName: target.name,
      text: m.value.trim(), contact: k.value.trim(), createdAt: fb.serverTimestamp()
    });
    note.className = "ok"; note.textContent = `보냈습니다. ${target.name}님의 "받은 연락"에 전달됐어요.`;
    m.value = ""; k.value = "";
  } catch (err) {
    note.className = "bad"; note.textContent = errText(err, "보내지 못했어요.");
  }
  btn.disabled = false;
});

// ===== 받은 연락 =====
let sent = [], stopSent = null, box = "in";
const timeText = t => t?.toDate ? t.toDate().toLocaleString("ko-KR") : "방금";
const byNew = (a, b) => (b.createdAt?.toMillis?.() || Date.now()) - (a.createdAt?.toMillis?.() || Date.now());
const unread = () => inbox.filter(m => !m.read).length;
// 연락을 한 번이라도 주고받은 상대에게만 후기를 남길 수 있어요
const talkedWith = id => inbox.some(m => m.from === id) || sent.some(m => m.to === id);
function renderInbox() {
  const el = document.getElementById("inbox-list");
  document.querySelectorAll("[data-box]").forEach(b => b.setAttribute("aria-pressed", b.dataset.box === box));
  document.querySelector('[data-box="in"]').textContent = `받은 연락${inbox.length ? ` ${inbox.length}` : ""}`;
  document.querySelector('[data-box="out"]').textContent = `보낸 연락${sent.length ? ` ${sent.length}` : ""}`;
  if (box === "out") {
    el.innerHTML = sent.length ? [...sent].sort(byNew).map(m => `
      <article class="msg-item">
        <header><b>${esc(m.toName)}님에게</b><time>${timeText(m.createdAt)}</time></header>
        <p>${esc(m.text)}</p>
        <p class="contact">내가 남긴 연락 방법: <b>${esc(m.contact)}</b> · ${m.read ? "읽음" : "아직 안 읽음"}</p>
      </article>`).join("") : emptyBox("아직 보낸 연락이 없어요.");
    return;
  }
  el.innerHTML = inbox.length ? [...inbox].sort(byNew).map(m => {
    const sender = dbProfiles[m.from];
    return `
    <article class="msg-item${m.read ? "" : " unread"}">
      <header>
        <b>${m.read ? "" : '<span class="new-dot">새 연락</span> '}${esc(m.fromName)} <span class="hint">${m.fromKind === "creator" ? "크리에이터" : "편집자"}</span></b>
        <time>${timeText(m.createdAt)}</time>
      </header>
      <p>${esc(m.text)}</p>
      <p class="contact">연락 방법: <b>${esc(m.contact)}</b></p>
      <div class="pf-btns">
        ${sender && !sender.banned ? `<button class="cta" data-reply="${esc(sender.kind)}" data-id="${esc(m.from)}">답장하기</button>
        <button class="ghost" data-mini="${esc(sender.kind)}" data-id="${esc(m.from)}">프로필 보기</button>` : '<span class="hint">탈퇴했거나 정지된 회원이에요</span>'}
        <button class="danger-btn" data-report="message" data-id="${esc(m.id)}" data-name="${esc(m.fromName)}" data-from="${esc(m.from)}">신고</button>
      </div>
    </article>`; }).join("") : emptyBox("아직 받은 연락이 없어요. 프로필을 자세히 채우면 연락을 받을 가능성이 높아져요.");
}
// 받은 연락 화면을 열면 읽음으로 표시
function markRead() {
  if (!fb || box !== "in" || document.getElementById("inbox").hidden) return;
  inbox.filter(m => !m.read).forEach(m => { m.read = true; fb.updateDoc(fb.doc(fb.db, "messages", m.id), { read: true }).catch(() => {}); });
  renderNav();
}
function watchInbox() {
  [stopInbox, stopSent].forEach(f => f && f());
  stopInbox = stopSent = null; inbox = []; sent = []; renderInbox();
  if (!user || !fb) return;
  const col = fb.collection(fb.db, "messages");
  stopInbox = fb.onSnapshot(fb.query(col, fb.where("to", "==", user.uid)),
    snap => { inbox = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderInbox(); renderNav(); setTimeout(markRead, 1500); },
    err => console.warn("받은 연락을 불러오지 못했어요", err));
  stopSent = fb.onSnapshot(fb.query(col, fb.where("from", "==", user.uid)),
    snap => { sent = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderInbox(); if (cur && !profile.hidden && !editing) showProfile(); },
    err => console.warn("보낸 연락을 불러오지 못했어요", err));
}
document.getElementById("inbox-tabs").addEventListener("click", e => {
  const b = e.target.closest("[data-box]"); if (!b) return;
  box = b.dataset.box; renderInbox(); setTimeout(markRead, 800);
});

// ===== 의뢰 찾기 =====
let reqs = [];
const rq = { q: "", plat: "", type: "", reg: false, closed: false };
const wonText = n => (Number(n) || 0).toLocaleString() + "원";
const reqCard = r => {
  const mine = user && r.owner === user.uid;
  return `
  <article class="req${r.open === false ? " closed" : ""}">
    <header>
      <div>
        ${platBadge(r.platform)} <b class="req-name">${esc(r.name)}</b>
        ${r.open === false ? '<span class="sample">마감</span>' : ""}${r.kind === "regular" ? `<span class="badge">정기 · ${esc(r.freq || "주기 협의")}</span>` : '<span class="tag">1회</span>'}
      </div>
      <time>${timeText(r.createdAt)}</time>
    </header>
    <dl class="req-facts">
      <div><dt>편집 종류</dt><dd>${esc(r.type)}</dd></div>
      <div><dt>방송 카테고리</dt><dd>${esc(r.cat)}</dd></div>
      <div><dt>건당 예산</dt><dd>${wonText(r.budget)}</dd></div>
      <div><dt>${r.kind === "regular" ? "첫 작업일" : "마감일"}</dt><dd>${esc(r.due)}</dd></div>
    </dl>
    ${r.memo ? `<p class="req-memo">${esc(r.memo)}</p>` : ""}
    <div class="pf-btns">
      ${mine
        ? `<button class="ghost" data-req-toggle="${esc(r.id)}">${r.open === false ? "다시 열기" : "마감하기"}</button><button class="danger-btn" data-req-del="${esc(r.id)}">삭제</button>`
        : `${r.open === false ? "" : `<button class="cta" data-apply="${esc(r.id)}">지원하기</button>`}
           ${dbProfiles[r.owner] ? `<button class="ghost" data-mini="creator" data-id="${esc(r.owner)}">스트리머 프로필</button>` : ""}
           ${r.url ? `<a class="ghost" href="${esc(r.url)}" target="_blank" rel="noopener">채널 보기</a>` : ""}`}
    </div>
  </article>`;
};
function visibleReqs() {
  // 정지되었거나 탈퇴한 회원의 의뢰는 숨겨요
  return reqs.filter(r => dbProfiles[r.owner] && !dbProfiles[r.owner].banned);
}
function renderReqs() {
  const q = rq.q.trim().toLowerCase();
  const items = visibleReqs().filter(r =>
    (rq.closed || r.open !== false) && (!rq.plat || r.platform === rq.plat) && (!rq.type || r.type === rq.type) &&
    (!rq.reg || r.kind === "regular") &&
    (!q || [r.name, r.platform, r.cat, r.type, r.memo, dbProfiles[r.owner]?.game].join(" ").toLowerCase().includes(q))).sort(byNew);
  document.getElementById("list-reqs").innerHTML = items.length ? items.map(reqCard).join("")
    : emptyBox(reqs.length ? "조건에 맞는 의뢰가 없어요. 필터를 바꿔 보세요." : "아직 올라온 의뢰가 없어요. 크리에이터라면 첫 의뢰를 올려 보세요!", reqs.length ? "lol" : "cut");
  const latest = visibleReqs().filter(r => r.open !== false).sort(byNew).slice(0, 4);
  document.getElementById("home-reqs").innerHTML = latest.length ? latest.map(r => `
    <button class="mini req-mini" data-go="reqs">
      <div class="av" style="background:${avColor(r.name)}">${esc(String(r.name)[0])}</div>
      <div><b>${esc(r.name)}</b><span>${platBadge(r.platform)} ${esc(r.type)} · ${esc(r.cat)}</span><span>건당 ${wonText(r.budget)}${r.kind === "regular" ? " · 정기" : ""}</span></div>
    </button>`).join("") : emptyBox("아직 올라온 의뢰가 없어요.", "cut");
}
{
  const ps = document.getElementById("p-reqs");
  ps.innerHTML += PLATFORMS.map(p => `<option>${p}</option>`).join("");
  ps.addEventListener("change", e => { rq.plat = e.target.value; renderReqs(); });
  document.getElementById("t-reqs").addEventListener("change", e => { rq.type = e.target.value; renderReqs(); });
  document.getElementById("q-reqs").addEventListener("input", e => { rq.q = e.target.value; renderReqs(); });
  document.getElementById("r-reqs").addEventListener("change", e => { rq.reg = e.target.checked; renderReqs(); });
  document.getElementById("c-reqs").addEventListener("change", e => { rq.closed = e.target.checked; renderReqs(); });
}
async function reqAction(e) {
  const ap = e.target.closest("[data-apply]"), tg = e.target.closest("[data-req-toggle]"), dl = e.target.closest("[data-req-del]");
  if (ap) {
    const r = reqs.find(x => x.id === ap.dataset.apply);
    if (me()?.kind === "creator") { showBanner("의뢰 지원은 편집자 회원만 할 수 있어요."); return window.scrollTo(0, 0); }
    return openContact("creator", r.owner, `[의뢰 지원] ${r.name} · ${r.type}\n\n`, `"${r.name}" 의뢰에 지원하기`);
  }
  try {
    if (tg) { const r = reqs.find(x => x.id === tg.dataset.reqToggle); await fb.updateDoc(fb.doc(fb.db, "requests", r.id), { open: r.open === false }); }
    if (dl) {
      if (dl.dataset.sure !== "1") { dl.dataset.sure = "1"; dl.textContent = "정말 삭제 (한 번 더)"; return; }
      await fb.deleteDoc(fb.doc(fb.db, "requests", dl.dataset.reqDel));
    }
  } catch (err) { showBanner(errText(err, "처리하지 못했어요.")); }
}

// ===== 후기 =====
const rvDlg = document.getElementById("rv-dlg"), rvNote = document.getElementById("rv-note");
let rvTarget = null;
const canReview = p => !!me() && !p.sample && p.id !== user.uid && talkedWith(p.id) && !isBanned();
function reviewsHtml(p) {
  const rs = reviewsOf(p.id).sort(byNew), mineRv = user && rs.find(r => r.from === user.uid);
  const avg = rs.length ? (rs.reduce((a, r) => a + r.rating, 0) / rs.length).toFixed(1) : "";
  return `<section class="pf-sec">
    <div class="sec-head"><h3>후기 ${rs.length ? `<span class="stars">★ ${avg}</span> <span class="hint">${rs.length}개</span>` : ""}</h3>
      ${canReview(p) ? `<button class="ghost" data-review="${esc(p.id)}">${mineRv ? "내 후기 고치기" : "후기 남기기"}</button>` : ""}</div>
    ${rs.length ? rs.map(r => `
      <article class="review">
        <header><b>${esc(r.fromName)}</b> <span class="stars">${"★".repeat(r.rating)}<span class="off">${"★".repeat(5 - r.rating)}</span></span><time>${timeText(r.createdAt)}</time></header>
        <p>${esc(r.text)}</p>
      </article>`).join("") : `<p class="pf-empty">아직 후기가 없어요.${p.sample ? "" : " 연락을 주고받은 회원만 후기를 남길 수 있어요."}</p>`}
  </section>`;
}
function openReview(id) {
  rvTarget = findP(dbProfiles[id]?.kind, id); if (!rvTarget) return;
  const old = reviews.find(r => r.from === user.uid && r.to === id);
  document.getElementById("rv-title").textContent = `${rvTarget.name}님 후기 남기기`;
  document.getElementById("rv-text").value = old?.text || "";
  document.querySelector(`[name=rv-star][value="${old?.rating || 5}"]`).checked = true;
  rvNote.textContent = ""; rvNote.className = "";
  rvDlg.showModal();
}
document.getElementById("rv-close").addEventListener("click", () => rvDlg.close());
document.getElementById("rv-send").addEventListener("click", async () => {
  const text = document.getElementById("rv-text").value.trim(), rating = Number(document.querySelector("[name=rv-star]:checked").value);
  if (!text) { rvNote.className = "bad"; rvNote.textContent = "후기 내용을 적어 주세요."; return; }
  const bad = findBadWord(text); if (bad) { rvNote.className = "bad"; rvNote.textContent = badMsg(bad); return; }
  try {
    await fb.setDoc(fb.doc(fb.db, "reviews", `${user.uid}_${rvTarget.id}`), {
      from: user.uid, fromName: dbProfiles[user.uid].name, to: rvTarget.id, rating, text: text.slice(0, 300), createdAt: fb.serverTimestamp()
    });
    rvDlg.close();
  } catch (err) { rvNote.className = "bad"; rvNote.textContent = errText(err, "후기를 저장하지 못했어요."); }
});

// ===== 채널 인증 =====
let verifyPending = false;
const verifyCode = uid => "CUTON-" + uid.slice(0, 6).toUpperCase();
function verifyHtml(p) {
  if (p.kind !== "creator") return "";
  if (p.verified) return `<section class="verify-box done"><b>✓ 채널 인증 완료</b><p>프로필에 "채널 인증" 표시가 붙어 있어요. 방송 채널 주소를 바꾸면 인증이 풀려요.</p></section>`;
  return `<section class="verify-box">
    <b>채널 인증 받기</b>
    <p>내가 이 방송 채널의 주인이라는 걸 확인받으면 프로필에 "✓ 채널 인증" 표시가 붙어요. 사칭으로 오해받지 않고 편집자에게 더 믿음을 줄 수 있어요.</p>
    <ol>
      <li>방송 채널의 소개(정보)란에 아래 코드를 적어 주세요.</li>
      <li>"인증 요청"을 누르면 운영자가 채널을 확인하고 승인해요. 승인된 뒤에는 코드를 지워도 돼요.</li>
    </ol>
    <p class="code-line"><code>${verifyCode(user.uid)}</code></p>
    <button type="button" class="ghost" id="verify-req">${verifyPending ? "다시 요청하기" : "인증 요청"}</button>
    <p id="verify-msg" role="status" class="${verifyPending ? "ok" : ""}">${verifyPending ? "인증을 요청했어요. 운영자가 채널을 확인하면 표시가 붙어요." : ""}</p>
  </section>`;
}
async function requestVerify() {
  const p = dbProfiles[user.uid], vm = document.getElementById("verify-msg");
  if (isDefaultUrl(p.url)) { vm.className = "bad"; vm.textContent = "먼저 프로필에 내 방송 채널 주소를 저장해 주세요."; return; }
  try {
    await fb.setDoc(fb.doc(fb.db, "verifyRequests", user.uid), { uid: user.uid, name: p.name, platform: p.platform, url: p.url, code: verifyCode(user.uid), createdAt: fb.serverTimestamp() });
    verifyPending = true;
    if (!profile.hidden && !editing) showProfile(); // 화면을 다시 그려서 요청 상태를 보여 줘요
  } catch (err) { vm.className = "bad"; vm.textContent = errText(err, "요청하지 못했어요."); }
}

// ===== 관리자 =====
let isAdmin = false, aTab = "visits", adm = { reports: [], asks: [], verify: [], stats: [] }, stopAdmin = [];
async function checkAdmin() {
  stopAdmin.forEach(f => f()); stopAdmin = []; isAdmin = false;
  if (!user || !fb) return renderNav();
  try { isAdmin = (await fb.getDoc(fb.doc(fb.db, "admins", user.uid))).exists(); } catch (e) { isAdmin = false; }
  // 관리자가 쓰는 브라우저는 방문자 수에서 빼요 (로그아웃해도 이 브라우저에서는 계속 빠짐)
  if (isAdmin) { try { localStorage.setItem("cuton-no-count", "1"); } catch (e) {} }
  try { verifyPending = (await fb.getDoc(fb.doc(fb.db, "verifyRequests", user.uid))).exists(); } catch (e) { verifyPending = false; }
  renderNav();
  if (!isAdmin) return;
  const watch = (name, key) => stopAdmin.push(fb.onSnapshot(fb.collection(fb.db, name),
    snap => { adm[key] = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderAdmin(); renderNav(); }, err => console.warn(name, err)));
  watch("reports", "reports"); watch("inquiries", "asks"); watch("verifyRequests", "verify"); watch("stats", "stats");
}
const pname = id => dbProfiles[id]?.name || "(탈퇴한 회원)";
const plink = id => dbProfiles[id] ? `<button class="linkish" data-mini="${esc(dbProfiles[id].kind)}" data-id="${esc(id)}">${esc(pname(id))}</button>` : esc(pname(id));
function renderAdmin() {
  const el = document.getElementById("admin-body");
  if (!el || document.getElementById("admin").hidden) return;
  document.querySelectorAll("[data-atab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.atab === aTab));
  const counts = { reports: adm.reports.length, asks: adm.asks.filter(a => !a.answer).length, verify: adm.verify.length };
  document.querySelectorAll("[data-atab]").forEach(b => {
    const base = { reports: "신고", asks: "문의", verify: "채널 인증", members: "회원", reqs: "의뢰", samples: "예시 프로필", visits: "방문자" }[b.dataset.atab];
    b.textContent = counts[b.dataset.atab] ? `${base} ${counts[b.dataset.atab]}` : base;
  });
  const empty = t => `<p class="empty">${t}</p>`;
  if (aTab === "reports") el.innerHTML = adm.reports.length ? [...adm.reports].sort(byNew).map(r => `
    <article class="msg-item">
      <header><b>${r.type === "message" ? "연락 신고" : "프로필 신고"} · 대상: ${plink(r.targetUid)}</b><time>${timeText(r.createdAt)}</time></header>
      <p><b>신고 이유</b> ${esc(r.reason)}</p>
      ${r.quote ? `<p class="quote">${esc(r.quote)}</p>` : ""}
      <p class="contact">신고한 사람: ${plink(r.from)}${dbProfiles[r.targetUid]?.banned ? ' · <b class="bad-txt">이미 정지됨</b>' : ""}</p>
      <div class="pf-btns">
        ${dbProfiles[r.targetUid] && !dbProfiles[r.targetUid].banned ? `<button class="danger-btn" data-ban="${esc(r.targetUid)}">대상 정지</button>` : ""}
        <button class="ghost" data-adel="reports" data-id="${esc(r.id)}">처리 완료 (신고 지우기)</button>
      </div>
    </article>`).join("") : empty("들어온 신고가 없어요.");
  if (aTab === "asks") el.innerHTML = adm.asks.length ? [...adm.asks].sort((a, b) => (!!a.answer - !!b.answer) || byNew(a, b)).map(a => `
    <article class="msg-item">
      <header><b><span class="ask-cat">${esc(a.cat)}</span> ${esc(a.title)}</b><span class="ask-state ${a.answer ? "done" : ""}">${a.answer ? "답변 완료" : "답변 대기"}</span></header>
      <p>${esc(a.body)}</p>
      <p class="contact">보낸 사람: ${plink(a.owner)} (${esc(a.name)}) · ${timeText(a.createdAt)}</p>
      <textarea class="answer-box" data-answer-for="${esc(a.id)}" rows="3" placeholder="답변을 적어 주세요">${esc(a.answer)}</textarea>
      <div class="pf-btns"><button class="cta" data-answer="${esc(a.id)}">답변 저장</button><button class="ghost" data-adel="inquiries" data-id="${esc(a.id)}">문의 지우기</button></div>
    </article>`).join("") : empty("들어온 문의가 없어요.");
  if (aTab === "verify") el.innerHTML = adm.verify.length ? adm.verify.map(v => `
    <article class="msg-item">
      <header><b>${platBadge(v.platform)} ${plink(v.uid)}</b><time>${timeText(v.createdAt)}</time></header>
      <p>채널 소개란에 <code>${esc(v.code)}</code> 가 있는지 확인하세요.</p>
      <p><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.url)}</a></p>
      <div class="pf-btns"><button class="cta" data-approve="${esc(v.uid)}">승인</button><button class="ghost" data-adel="verifyRequests" data-id="${esc(v.uid)}">거절</button></div>
    </article>`).join("") : empty("인증 요청이 없어요.");
  if (aTab === "members") {
    const ms = Object.entries(dbProfiles).sort((a, b) => (b[1].banned - a[1].banned));
    el.innerHTML = ms.length ? `<p class="hint">회원 ${ms.length}명 · 정지 ${ms.filter(([, p]) => p.banned).length}명</p>` + ms.map(([id, p]) => `
      <article class="msg-item member">
        <header><b>${plink(id)} <span class="hint">${p.kind === "creator" ? "크리에이터" : "편집자"}</span>${p.verified ? ' <span class="verified">✓ 인증</span>' : ""}${p.banned ? ' <b class="bad-txt">정지됨</b>' : ""}</b><span class="hint">${esc(id)}</span></header>
        <div class="pf-btns">
          ${p.banned ? `<button class="ghost" data-unban="${esc(id)}">정지 풀기</button>` : `<button class="danger-btn" data-ban="${esc(id)}">정지</button>`}
          ${p.verified ? `<button class="ghost" data-unverify="${esc(id)}">인증 해제</button>` : ""}
          <button class="danger-btn" data-adel="profiles" data-id="${esc(id)}">프로필 삭제</button>
        </div>
      </article>`).join("") : empty("아직 회원이 없어요.");
  }
  if (aTab === "visits") {
    const map = Object.fromEntries(adm.stats.map(d => [d.id, d.count || 0]));
    const day = n => kstDay(-n), sum = n => Array.from({ length: n }, (_, i) => map[day(i)] || 0).reduce((a, b) => a + b, 0);
    const total = adm.stats.reduce((a, d) => a + (d.count || 0), 0);
    const days = Array.from({ length: 14 }, (_, i) => day(13 - i)), max = Math.max(1, ...days.map(d => map[d] || 0));
    el.innerHTML = `
      <div class="visit-nums">
        <div><small>오늘</small><b>${(map[day(0)] || 0).toLocaleString()}</b></div>
        <div><small>어제</small><b>${(map[day(1)] || 0).toLocaleString()}</b></div>
        <div><small>최근 7일</small><b>${sum(7).toLocaleString()}</b></div>
        <div><small>최근 30일</small><b>${sum(30).toLocaleString()}</b></div>
        <div><small>전체</small><b>${total.toLocaleString()}</b></div>
      </div>
      <div class="visit-chart" role="img" aria-label="최근 14일 방문자 수">
        ${days.map(d => `<div class="vc-col" title="${d}: ${map[d] || 0}명"><span class="vc-n">${map[d] || ""}</span><i style="height:${Math.round((map[d] || 0) / max * 100)}%"></i><small>${Number(d.slice(8))}일</small></div>`).join("")}
      </div>
      <p class="hint">브라우저 창을 새로 열어 들어온 횟수를 세요. 새로고침은 다시 세지 않고, 관리자가 쓰는 브라우저는 빼고 셉니다. 날짜는 한국 시간 기준이에요.</p>`;
  }
  if (aTab === "samples") {
    const all = [...SAMPLE_CREATORS, ...SAMPLE_EDITORS], hid = all.filter(x => hiddenSamples.has(x.id)).length;
    el.innerHTML = `<p class="hint">사이트가 비어 보이지 않게 넣어 둔 예시예요. 숨기면 모든 방문자에게서 사라지고, 언제든 다시 보이게 할 수 있어요. 실제 회원이 3명 이상 생기면 예시는 자동으로도 숨겨져요. (숨김 ${hid}/${all.length})</p>
      <div class="pf-btns"><button class="danger-btn" data-samples-all="hide">예시 모두 숨기기</button><button class="ghost" data-samples-all="show">모두 다시 보이기</button></div>` +
      all.map(x => `
      <article class="msg-item member">
        <header><b>${esc(x.name)} <span class="hint">${x.kind === "creator" ? "크리에이터" : "편집자"} 예시</span>${hiddenSamples.has(x.id) ? ' <b class="bad-txt">숨김</b>' : ""}</b></header>
        <div class="pf-btns">${hiddenSamples.has(x.id)
          ? `<button class="ghost" data-sample-show="${esc(x.id)}">다시 보이기</button>`
          : `<button class="danger-btn" data-sample-hide="${esc(x.id)}">숨기기</button>`}</div>
      </article>`).join("");
  }
  if (aTab === "reqs") el.innerHTML = reqs.length ? [...reqs].sort(byNew).map(r => `
    <article class="msg-item">
      <header><b>${platBadge(r.platform)} ${esc(r.name)} ${r.open === false ? '<span class="sample">마감</span>' : ""}</b><time>${timeText(r.createdAt)}</time></header>
      <p>${esc(r.type)} · ${esc(r.cat)} · ${wonText(r.budget)} · 올린 사람: ${plink(r.owner)}</p>
      ${r.memo ? `<p>${esc(r.memo)}</p>` : ""}
      <div class="pf-btns"><button class="danger-btn" data-adel="requests" data-id="${esc(r.id)}">의뢰 삭제</button></div>
    </article>`).join("") : empty("올라온 의뢰가 없어요.");
}
document.getElementById("admin-tabs").addEventListener("click", e => { const b = e.target.closest("[data-atab]"); if (b) { aTab = b.dataset.atab; renderAdmin(); } });
document.getElementById("admin-body").addEventListener("click", async e => {
  const t = e.target.closest("button"); if (!t || !isAdmin) return;
  const d = t.dataset, upd = (id, v) => fb.updateDoc(fb.doc(fb.db, "profiles", id), v);
  try {
    if (d.ban) await upd(d.ban, { banned: true });
    else if (d.unban) await upd(d.unban, { banned: false });
    else if (d.unverify) await upd(d.unverify, { verified: false });
    else if (d.sampleHide || d.sampleShow || d.samplesAll) {
      const next = new Set(hiddenSamples), all = [...SAMPLE_CREATORS, ...SAMPLE_EDITORS].map(x => x.id);
      if (d.sampleHide) next.add(d.sampleHide);
      if (d.sampleShow) next.delete(d.sampleShow);
      if (d.samplesAll === "hide") all.forEach(id => next.add(id));
      if (d.samplesAll === "show") next.clear();
      await saveHiddenSamples(next);
    }
    else if (d.approve) { await upd(d.approve, { verified: true }); await fb.deleteDoc(fb.doc(fb.db, "verifyRequests", d.approve)); }
    else if (d.answer) {
      const text = document.querySelector(`[data-answer-for="${d.answer}"]`).value.trim();
      await fb.updateDoc(fb.doc(fb.db, "inquiries", d.answer), { answer: text, answeredAt: fb.serverTimestamp() });
      t.textContent = "저장됨"; setTimeout(() => (t.textContent = "답변 저장"), 1500);
    }
    else if (d.adel) {
      if (d.sure !== "1" && d.adel !== "reports") { d.sure = "1"; t.textContent = "정말? (한 번 더)"; return; }
      await fb.deleteDoc(fb.doc(fb.db, d.adel, d.id));
    }
  } catch (err) { showBanner(errText(err, "처리하지 못했어요.")); window.scrollTo(0, 0); }
});

async function saveHiddenSamples(set) {
  await fb.setDoc(fb.doc(fb.db, "settings", "site"), { hiddenSamples: [...set] }, { merge: true });
  hiddenSamples = new Set(set); refreshAll();
}

// ===== 방문자 수 세기 (숫자만 저장, 개인정보 없음) =====
const kstDay = (offset = 0) => new Date(Date.now() + 9 * 3600e3 + offset * 86400e3).toISOString().slice(0, 10);
let visitDone = false;
async function countVisit() {
  if (visitDone || !fb) return;
  visitDone = true;
  try {
    if (isAdmin || localStorage.getItem("cuton-no-count") === "1") return; // 관리자는 빼기
    if (sessionStorage.getItem("cuton-visited")) return;                  // 같은 창에서 새로고침은 한 번만
    sessionStorage.setItem("cuton-visited", "1");
    await fb.setDoc(fb.doc(fb.db, "stats", kstDay()), { count: fb.increment(1) }, { merge: true });
  } catch (e) { console.warn("방문자 수를 세지 못했어요", e); }
}

// ===== 프로필 공유 링크 =====
const profileUrl = (kind, id) => location.href.split("#")[0] + `#p/${kind}/${id}`;
async function copyLink(btn, url) {
  try { await navigator.clipboard.writeText(url); btn.textContent = "링크를 복사했어요!"; }
  catch (e) { prompt("아래 링크를 복사해 주세요", url); }
  setTimeout(() => (btn.textContent = "프로필 링크 복사"), 2000);
}
let hashDone = false;
function openFromHash() {
  if (hashDone) return; hashDone = true;
  const m = location.hash.match(/^#p\/(creator|editor)\/([\w-]+)$/);
  if (m && findP(m[1], m[2])) openProfile(m[1], m[2]);
  else if (location.hash === "#reqs") go("reqs");
}

// 문의·신고가 들어오면 운영자 메일로 알림 (실패해도 사이트 동작에는 영향 없음)
let ejsLoading = null;
function loadEmailJS() {
  if (window.emailjs) return Promise.resolve(window.emailjs);
  return ejsLoading ||= new Promise((ok, bad) => {
    const sc = document.createElement("script");
    sc.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    sc.onload = () => (window.emailjs ? ok(window.emailjs) : bad(new Error("emailjs")));
    sc.onerror = bad;
    document.head.appendChild(sc);
  });
}
async function notifyAdmin(kind, title, message) {
  if (!EMAILJS.publicKey || !EMAILJS.serviceId || !EMAILJS.templateId) return;
  try {
    const ejs = await loadEmailJS();
    await ejs.send(EMAILJS.serviceId, EMAILJS.templateId, {
      kind, title: String(title).slice(0, 100), message: String(message).slice(0, 2000),
      from_name: dbProfiles[user?.uid]?.name || user?.displayName || "회원",
      site_link: location.href.split("#")[0]
    }, { publicKey: EMAILJS.publicKey });
  } catch (err) { console.warn("메일 알림을 보내지 못했어요", err); }
}

// ===== 고객센터 문의 =====
let asks = [], stopAsks = null;
const askForm = document.getElementById("ask-form"), askMsg = document.getElementById("ask-msg");
function renderAsks() {
  const box = document.getElementById("ask-list");
  if (!user) { box.innerHTML = '<p class="empty">로그인하면 내가 남긴 문의와 답변을 볼 수 있어요. <button type="button" class="linkish" data-login>로그인하기</button></p>'; return; }
  const items = [...asks].sort((a, b) => (b.createdAt?.toMillis?.() || Date.now()) - (a.createdAt?.toMillis?.() || Date.now()));
  box.innerHTML = items.length ? items.map(a => `
    <article class="msg-item ask-item">
      <header>
        <b><span class="ask-cat">${esc(a.cat)}</span> ${esc(a.title)}</b>
        <span class="ask-state ${a.answer ? "done" : ""}">${a.answer ? "답변 완료" : "답변 대기"}</span>
      </header>
      <p>${esc(a.body)}</p>
      <time>${a.createdAt?.toDate ? a.createdAt.toDate().toLocaleString("ko-KR") : "방금"}</time>
      ${a.answer ? `<div class="answer"><b>CUT:ON 답변</b><p>${esc(a.answer)}</p></div>` : ""}
    </article>`).join("") : emptyBox("아직 남긴 문의가 없어요. 궁금한 게 있으면 편하게 물어봐 주세요!", "love");
}
function watchAsks() {
  if (stopAsks) { stopAsks(); stopAsks = null; }
  asks = []; renderAsks();
  if (!user || !fb) return;
  stopAsks = fb.onSnapshot(fb.query(fb.collection(fb.db, "inquiries"), fb.where("owner", "==", user.uid)),
    snap => { asks = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderAsks(); },
    err => console.warn("문의 내역을 불러오지 못했어요", err));
}
askForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!user) { askMsg.className = "bad"; askMsg.innerHTML = '로그인 후 문의할 수 있어요. <button type="button" class="linkish" data-login>로그인하기</button>'; return; }
  const f = askForm.elements;
  let ok = true;
  [f.cat, f.title, f.body].forEach(x => { const empty = !x.value.trim(); x.classList.toggle("err", empty); if (empty) ok = false; });
  if (!ok) { askMsg.className = "bad"; askMsg.textContent = "빈 칸을 모두 채워 주세요."; return; }
  const btn = askForm.querySelector("[type=submit]");
  btn.disabled = true; askMsg.className = ""; askMsg.textContent = "보내는 중…";
  try {
    await fb.addDoc(fb.collection(fb.db, "inquiries"), {
      owner: user.uid, name: dbProfiles[user.uid]?.name || user.displayName || "", cat: f.cat.value,
      title: f.title.value.trim().slice(0, 60), body: f.body.value.trim().slice(0, 2000), answer: "", createdAt: fb.serverTimestamp()
    });
    notifyAdmin("고객센터 문의", `[${f.cat.value}] ${f.title.value.trim()}`, f.body.value.trim());
    askForm.reset();
    askMsg.className = "ok"; askMsg.textContent = "문의가 접수됐어요. 답변은 아래 \"내 문의 내역\"에서 볼 수 있어요.";
  } catch (err) { askMsg.className = "bad"; askMsg.textContent = errText(err, "문의를 보내지 못했어요."); }
  btn.disabled = false;
});
document.querySelector(".help-jump").addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  e.preventDefault(); document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
});

// ===== 로그인 =====
const loginMsg = document.getElementById("login-msg"), fOn = document.getElementById("f-onboard");
function renderNav() {
  const nav = document.getElementById("auth-nav"), m = me();
  if (!user) nav.innerHTML = `<button data-login>로그인</button>`;
  else if (!m) nav.innerHTML = `<button class="me" data-login>프로필 만들기</button><button data-logout>로그아웃</button>`;
  else nav.innerHTML = `${isAdmin ? `<button data-go="admin">관리${(adm.reports.length + adm.verify.length + adm.asks.filter(a => !a.answer).length) ? `<span class="inbox-count">${adm.reports.length + adm.verify.length + adm.asks.filter(a => !a.answer).length}</span>` : ""}</button>` : ""}<button data-go="inbox">연락함${unread() ? `<span class="inbox-count">${unread()}</span>` : ""}</button>
    <button class="me" data-mine>${esc(dbProfiles[m.uid].name || "내 프로필")}</button><button data-logout>로그아웃</button>`;
  document.getElementById("home-join").hidden = !!m;
  document.getElementById("foot-withdraw").hidden = !m;
  if (isBanned()) showBanner(BAN_TEXT);
}
function openLogin(text) {
  googleBtn.disabled = false;
  const needsProfile = !!user && !me();
  document.getElementById("auth-start").hidden = needsProfile;
  fOn.hidden = !needsProfile;
  loginMsg.className = "auth-msg" + (text ? " bad" : ""); loginMsg.textContent = needsProfile ? "" : (text || "");
  const om = fOn.querySelector(".auth-msg"); om.className = "auth-msg"; om.textContent = needsProfile ? (text || "") : "";
  if (needsProfile && !fOn.elements.name.value) fOn.elements.name.value = user.displayName || "";
  go("login");
}
const googleBtn = document.getElementById("google-login");
googleBtn.addEventListener("click", async () => {
  if (!fb) { loginMsg.className = "auth-msg bad"; loginMsg.textContent = fbError || "아직 연결 중이에요. 잠시 후 다시 눌러 주세요."; return; }
  googleBtn.disabled = true; loginMsg.className = "auth-msg"; loginMsg.textContent = "Google 로그인 창을 여는 중…";
  try {
    await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider());
    loginMsg.textContent = "";
  } catch (err) {
    loginMsg.className = "auth-msg bad"; loginMsg.textContent = errText(err, "로그인하지 못했어요.");
  } finally {
    googleBtn.disabled = false; // 성공하든 실패하든 버튼을 다시 누를 수 있게
  }
});
fOn.addEventListener("submit", async e => {
  e.preventDefault();
  const om = fOn.querySelector(".auth-msg"), name = fOn.elements.name.value.trim(), kind = fOn.elements.role.value;
  if (!name) { om.className = "auth-msg bad"; om.textContent = "활동 이름을 적어 주세요."; return; }
  if (!fOn.elements.agree.checked) { om.className = "auth-msg bad"; om.textContent = "가입 전 확인 내용을 읽고 체크해 주세요."; return; }
  const badName = findBadWord(name);
  if (badName) { om.className = "auth-msg bad"; om.textContent = badMsg(badName); return; }
  const btn = fOn.querySelector("[type=submit]");
  btn.disabled = true; om.className = "auth-msg"; om.textContent = "만드는 중…";
  try {
    await saveProfile({ ...blankProfile(kind, name), createdAt: fb.serverTimestamp() });
    fOn.reset(); om.textContent = "";
    cur = { kind, id: user.uid, from: kind === "creator" ? "creators" : "editors" };
    editProfile(); go("profile");
  } catch (err) {
    om.className = "auth-msg bad"; om.textContent = errText(err, "프로필을 만들지 못했어요.");
  }
  btn.disabled = false;
});

// 오류를 알아듣기 쉬운 말로
function errText(err, base) {
  const code = err?.code || err?.message || "";
  const host = location.hostname || "이 사이트";
  if (code.includes("unauthorized-domain")) return `${base} Firebase 콘솔 → Authentication → 설정 → 승인된 도메인에 "${host}"를 추가해 주세요.`;
  if (code.includes("popup-blocked") || code.includes("operation-not-supported")) return `${base} 로그인 창이 막혔어요. 미리보기를 새 탭으로 열어서 다시 시도해 주세요.`;
  if (code.includes("popup-closed") || code.includes("cancelled-popup")) return "로그인 창이 닫혔어요. 다시 눌러 주세요.";
  if (code.includes("operation-not-allowed") || code.includes("configuration-not-found")) return `${base} Firebase 콘솔에서 Google 로그인을 사용 설정해 주세요.`;
  if (code.includes("permission-denied")) return `${base} 데이터베이스 규칙이 막고 있어요.`;
  if (code.includes("not-ready")) return `${base} 아직 Firebase에 연결되지 않았어요.`;
  if (code.includes("unavailable") || code.includes("network")) return `${base} 인터넷 연결을 확인해 주세요.`;
  return `${base} (${code})`;
}

// ===== 클릭 처리 =====
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]");
  if (g) return go(g.dataset.go);
  const c = e.target.closest("[data-contact]");
  if (c) return openContact(c.dataset.contact, c.dataset.id);
  const rp = e.target.closest("[data-report]");
  if (rp) return openReport({ type: rp.dataset.report, messageId: rp.dataset.report === "message" ? rp.dataset.id : "", targetUid: rp.dataset.from || rp.dataset.id, targetName: rp.dataset.name });
  if (e.target.closest("[data-back]")) return go(cur.from);
  if (e.target.closest("[data-login]") || e.target.closest("[data-signup]")) return openLogin();
  if (e.target.closest("[data-logout]")) { fb?.signOut(fb.auth); return go("home"); }
  if (e.target.closest("[data-mine]")) { const m = me(); return m && openProfile(m.kind, m.uid); }
  if (e.target.closest("[data-edit]")) return editProfile(), window.scrollTo(0, 0);
  if (e.target.closest("#delete-account")) return deleteAccount();
  const hs = e.target.closest("[data-hide-sample]");
  if (hs && isAdmin) { const next = new Set(hiddenSamples); next.add(hs.dataset.hideSample); saveHiddenSamples(next).then(() => go(cur.from)).catch(err => showBanner(errText(err, "숨기지 못했어요."))); return; }
  if (e.target.closest("#verify-req")) return requestVerify();
  if (e.target.closest("[data-copy-link]")) return copyLink(e.target.closest("[data-copy-link]"), profileUrl(cur.kind, cur.id));
  const rv = e.target.closest("[data-review]"); if (rv) return openReview(rv.dataset.review);
  const rpy = e.target.closest("[data-reply]"); if (rpy) return openContact(rpy.dataset.reply, rpy.dataset.id, "", `${dbProfiles[rpy.dataset.id]?.name || ""}님에게 답장`);
  if (e.target.closest("[data-apply], [data-req-toggle], [data-req-del]")) return reqAction(e);
  if (e.target.closest("[data-withdraw-go]")) {
    const m = me(); if (!m) return openLogin();
    openProfile(m.kind, m.uid);
    return setTimeout(() => document.getElementById("withdraw")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  }
  if (e.target.closest("[data-cancel]")) return showProfile();
  const hp = e.target.closest("[data-home-plat]");
  if (hp) { setFilter.creators("전체", "", hp.dataset.homePlat); return go("creators"); }
  if (e.target.closest("[data-home-vt]")) { setFilter.creators("전체", "", "", true); return go("creators"); }
  const hc = e.target.closest("[data-home-cat]");
  if (hc) { setFilter.creators(hc.dataset.homeCat); return go("creators"); }
  const mini = e.target.closest("[data-mini]");
  if (mini) return openProfile(mini.dataset.mini, mini.dataset.id);
  const card = e.target.closest("[data-open]");
  if (card && (!e.target.closest("a, button") || e.target.closest("[data-open-btn]"))) openProfile(card.dataset.open, card.dataset.id);
});

// ===== 의뢰 등록 =====
const form = document.getElementById("form"), msg = document.getElementById("msg"), freq = document.getElementById("freq-wrap");
form.addEventListener("change", () => { freq.hidden = form.elements.kind.value !== "regular"; });
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (me() && me().kind !== "creator") { msg.className = "bad"; msg.textContent = "의뢰 등록은 크리에이터 회원만 할 수 있어요. 편집자는 \"의뢰 찾기\"에서 지원해 주세요."; return; }
  if (isBanned()) { msg.className = "bad"; msg.textContent = BAN_TEXT; return; }
  if (!me()) { msg.className = "bad"; msg.innerHTML = '로그인하고 프로필을 만든 뒤 등록할 수 있어요. <span class="login-ask"><button type="button" data-login>로그인하기</button></span>'; return; }
  let ok = true;
  const need = [...form.querySelectorAll("[required]")];
  if (form.elements.kind.value === "regular") need.push(form.elements.freq);
  need.forEach(f => { const empty = !f.value.trim(); f.classList.toggle("err", empty); if (empty) ok = false; });
  if (!ok) { msg.className = "bad"; msg.textContent = "빈 칸을 모두 채워 주세요."; return; }
  const f = form.elements;
  const badReq = findBadWord(f.name.value, f.memo.value);
  if (badReq) { msg.className = "bad"; msg.textContent = badMsg(badReq); return; }
  msg.className = ""; msg.textContent = "등록하는 중…";
  try {
    await fb.addDoc(fb.collection(fb.db, "requests"), {
      owner: user.uid, name: f.name.value.trim(), platform: f.platform.value, url: f.url.value.trim(), cat: f.cat.value, type: f.type.value,
      kind: f.kind.value, freq: f.kind.value === "regular" ? f.freq.value : "", budget: Number(f.budget.value) || 0,
      due: f.due.value, memo: f.memo.value.trim().slice(0, 1000), open: true, createdAt: fb.serverTimestamp()
    });
    form.reset(); freq.hidden = true; msg.textContent = "";
    go("reqs"); showBanner("의뢰가 등록됐어요. 편집자가 지원하면 연락함으로 알려 드려요.");
    setTimeout(() => showBanner(isBanned() ? BAN_TEXT : ""), 5000);
  } catch (err) { msg.className = "bad"; msg.textContent = errText(err, "등록하지 못했어요."); }
});

function prefillRequest() {
  const p = user && dbProfiles[user.uid];
  if (!p || p.kind !== "creator") return;
  const f = form.elements;
  if (!f.name.value) f.name.value = p.name || "";
  if (!f.url.value && !isDefaultUrl(p.url)) f.url.value = p.url;
  if (!f.platform.value) f.platform.value = p.platform || "";
  if (!f.cat.value) f.cat.value = CATS.includes(p.cat) ? p.cat : "";
}

// ===== 메인 화면 옆 패널 =====
const PF_FIELDS = { creator: ["photo", "one", "intro", "game", "url", "schedule", "need", "traits", "pros", "videos"], editor: ["photo", "one", "intro", "cats", "price", "days", "tools", "traits", "pros", "videos"] };
function completeness(p) {
  const fs = PF_FIELDS[p.kind] || [];
  const done = fs.filter(f => Array.isArray(p[f]) ? p[f].length : p[f] && !(f === "url" && Object.values(PLATFORM_URL).includes(p[f]))).length;
  return Math.round(done / fs.length * 100);
}
function renderSide() {
  const el = document.getElementById("side-panel"); if (!el) return;
  const tiles = `<div class="quick">
      <button data-go="request"><span class="qi" style="background:#EEEDFD;color:var(--accent)">✎</span>의뢰 등록</button>
      <button data-go="reqs"><span class="qi" style="background:#FFF3D1;color:#B07A00">☰</span>의뢰 찾기</button>
      <button data-go="help"><span class="qi" style="background:#FFE3EA;color:#C2185B">?</span>고객센터</button>
      <button data-go="terms"><span class="qi" style="background:#DDF7EC;color:#137A4D">✓</span>이용 안내</button>
    </div>`;
  const m = me();
  if (!m) {
    el.innerHTML = `<h2 class="side-title">CUT:ON이 처음이세요?</h2>
      <p class="side-sub">Google 계정으로 10초 만에 시작하고, 프로필을 올려 연락을 받아 보세요.</p>
      <button class="cta side-login" data-login>로그인 / 회원가입</button>${tiles}`;
    return;
  }
  const p = dbProfiles[m.uid], pct = completeness(p), myReqs = reqs.filter(r => r.owner === m.uid && r.open !== false).length;
  el.innerHTML = `<div class="side-me">
      ${avHtml(p)}
      <div><h2 class="side-title">${esc(p.name)}님, 반가워요</h2><p class="side-sub">${m.kind === "creator" ? "크리에이터" : "편집자"} 회원${p.verified ? " · ✓ 채널 인증" : ""}</p></div>
    </div>
    <div class="side-stats">
      <button data-go="inbox"><b>${unread()}</b><span>새 연락</span></button>
      <button data-mine><b>${reviewsOf(m.uid).length}</b><span>받은 후기</span></button>
      ${m.kind === "creator" ? `<button data-go="reqs"><b>${myReqs}</b><span>진행 중 의뢰</span></button>` : `<button data-go="reqs"><b>${visibleReqs().filter(r => r.open !== false).length}</b><span>열린 의뢰</span></button>`}
    </div>
    <div class="side-pct">
      <div class="pct-head"><span>프로필 완성도</span><b>${pct}%</b></div>
      <div class="pct-bar"><i style="width:${pct}%"></i></div>
      ${pct < 100 ? `<button class="linkish" data-mine>프로필을 채우면 연락을 더 많이 받아요</button>` : `<span class="hint">프로필을 모두 채웠어요!</span>`}
    </div>${tiles}`;
}

// ===== 메인 화면 =====
function renderHome() {
  const CAT_DESC = { "게임": "롤, FPS, 스팀 게임", "토크": "저스트 채팅, 사연", "음악": "노래, 커버, 연주", "스포츠": "같이 보기, 중계", "먹방·요리": "먹방, 요리 방송", "기타": "그 밖의 방송" };
  const count = c => creators.filter(x => x.cat === c).length;
  const pcount = p => creators.filter(x => x.platform === p).length;
  document.getElementById("hero-plats").innerHTML = PLATFORMS.slice(0, 4).map(platBadge).join("");
  document.getElementById("home-plats").innerHTML = PLATFORMS.slice(0, 4).map(p =>
    `<button data-home-plat="${p}" data-p="${p}"><b>${p}</b><small>스트리머 ${pcount(p)}명</small></button>`).join("");
  const vtCount = creators.filter(x => x.vtuber).length;
  document.getElementById("home-cats").innerHTML = `<button data-home-vt data-c="버튜버"><b>버튜버</b><small>Live2D·3D 캐릭터 방송${vtCount ? ` · ${vtCount}명` : ""}</small></button>` +
    Object.keys(CAT_DESC).map(c =>
    `<button data-home-cat="${c}" data-c="${c}"><b>${c}</b><small>${CAT_DESC[c]}${count(c) ? ` · ${count(c)}명` : ""}</small></button>`).join("");
  // 실제 회원 먼저, 그다음 정기 작업 원하는 사람
  const pick = arr => [...arr].sort((a, b) => (a.sample - b.sample) || (b.regular - a.regular)).slice(0, 4);
  const emptyMini = who => emptyBox(`아직 등록된 ${who}가 없어요. 첫 번째로 프로필을 올려 보세요!`);
  document.getElementById("home-creators").innerHTML = !creators.length ? emptyMini("스트리머") : pick(creators).map(c => `
    <button class="mini" data-mini="creator" data-id="${esc(c.id)}">
      ${avHtml(c)}
      <div><b>${esc(c.name)}</b><span>${platBadge(c.platform)}${c.vtuber ? ' <span class="vt">버튜버</span>' : ""} ${esc(c.cat)} · ${esc(c.game || "방송 미정")}</span>${c.need?.length ? tagHtml(c.need) : ""}</div>
    </button>`).join("");
  document.getElementById("home-editors").innerHTML = !editors.length ? emptyMini("편집자") : pick(editors).map(e => `
    <button class="mini" data-mini="editor" data-id="${esc(e.id)}">
      ${avHtml(e)}
      <div><b>${esc(e.name)} <span class="role">${esc(e.type)}</span></b><span>${esc(e.one || e.note || "")}</span><span>${(e.price || 0).toLocaleString()}원부터</span></div>
    </button>`).join("");
}
document.getElementById("home-search").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.elements;
  setFilter[f.where.value]("전체", f.q.value.trim());
  go(f.where.value);
});
renderHome(); renderNav();

// ===== Firebase 연결 =====
const banner = document.getElementById("db-banner");
let fbError = "";
function showBanner(text) { banner.textContent = text; banner.hidden = !text; }
(async () => {
  try {
    const [app, auth, store] = await Promise.all([
      import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")
    ]);
    const fbApp = app.initializeApp(firebaseConfig);
    fb = {
      auth: auth.getAuth(fbApp), GoogleAuthProvider: auth.GoogleAuthProvider, signInWithPopup: auth.signInWithPopup, signOut: auth.signOut, onAuthStateChanged: auth.onAuthStateChanged,
      deleteUser: auth.deleteUser, reauthenticateWithPopup: auth.reauthenticateWithPopup,
      db: store.getFirestore(fbApp), doc: store.doc, collection: store.collection, setDoc: store.setDoc, addDoc: store.addDoc,
      onSnapshot: store.onSnapshot, query: store.query, where: store.where, serverTimestamp: store.serverTimestamp,
      getDocs: store.getDocs, deleteDoc: store.deleteDoc, getDoc: store.getDoc, updateDoc: store.updateDoc, increment: store.increment
    };
  } catch (err) {
    fbError = "Firebase를 불러오지 못했어요. 이 컴퓨터에서 www.gstatic.com이 막혀 있을 수 있어요.";
    showBanner(fbError + " 지금은 예시 프로필만 보여요.");
    console.warn(err);
    return;
  }
  // 모든 프로필을 실시간으로 받아오기
  fb.onSnapshot(fb.collection(fb.db, "profiles"),
    snap => {
      dbProfiles = {};
      snap.docs.forEach(d => { dbProfiles[d.id] = d.data(); });
      showBanner(isBanned() ? BAN_TEXT : "");
      refreshAll();
      openFromHash();
    },
    err => {
      console.warn(err);
      showBanner(err.code === "permission-denied"
        ? "데이터베이스 규칙 때문에 프로필을 불러오지 못했어요. Firestore 규칙을 확인해 주세요."
        : "데이터베이스에 연결하지 못했어요. Firebase 콘솔에서 Firestore 데이터베이스를 만들었는지 확인해 주세요.");
    });
  fb.onSnapshot(fb.collection(fb.db, "requests"), snap => { reqs = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderReqs(); renderAdmin(); }, err => console.warn("의뢰", err));
  fb.onSnapshot(fb.doc(fb.db, "settings", "site"), snap => {
    hiddenSamples = new Set((snap.exists() && snap.data().hiddenSamples) || []); refreshAll();
  }, err => console.warn("사이트 설정", err));
  fb.onSnapshot(fb.collection(fb.db, "reviews"), snap => { reviews = snap.docs.map(d => ({ id: d.id, ...d.data() })); refreshAll(); }, err => console.warn("후기", err));
  // 로그인 상태가 바뀔 때
  fb.onAuthStateChanged(fb.auth, async u => {
    user = u;
    watchInbox(); watchAsks(); await checkAdmin(); countVisit();
    refreshAll();
    if (u && !document.getElementById("login").hidden) {
      // 로그인 직후: 프로필이 있으면 내 프로필로, 없으면 프로필 만들기로
      await new Promise(r => setTimeout(r, 300));
      const m = me();
      if (m) openProfile(m.kind, m.uid); else openLogin();
    }
    if (!u && !profile.hidden && editing) showProfile();
  });
})();

// ===== 버전 검사: 세 파일이 모두 같은 버전인지 맨 아래에 표시 =====
(() => {
  const el = document.getElementById("ver"); if (!el) return;
  const htmlV = document.querySelector('meta[name="cuton-version"]')?.content || "예전 파일";
  const cssV = getComputedStyle(document.documentElement).getPropertyValue("--cuton-version").trim().replace(/^["']|["']$/g, "") || "예전 파일";
  if (htmlV === APP_VERSION && cssV === APP_VERSION) {
    el.className = "ver ok"; el.textContent = `버전 ${APP_VERSION} ✓`;
  } else {
    el.className = "ver bad";
    el.textContent = `파일 버전이 서로 달라요 · HTML ${htmlV} / CSS ${cssV} / JS ${APP_VERSION}`;
  }
})();
