import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ALLOWED_SEARCH_BOTS = [
  "googlebot",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "coccocbot",
];

const BLOCKED_BOTS = [
  "ahrefsbot",
  "semrushbot",
  "mj12bot",
  "dotbot",
  "petalbot",
  "bytespider",
  "claudebot",
  "gptbot",
  "ccbot",
  "amazonbot",
  "dataforseobot",
  "barkrowler",
  "blexbot",
  "seekportbot",
  "serpstatbot",
  "seznambot",
  "megaindex",
  "scrapy",
  "python-requests",
  "go-http-client",
  "wget",
  "curl",
];

function includesAny(value: string, needles: string[]) {
  return needles.some((needle) => value.includes(needle));
}

// Đổi true/false để bật hoặc tắt từng trang bảo trì.
// Trang vĩnh viễn được ưu tiên nếu cả hai cùng bật; `npm run dev` luôn mở web bình thường.
const ENABLE_PERMANENT_MAINTENANCE = true;
const ENABLE_DAILY_MAINTENANCE = true;

// Bảo trì hằng ngày từ 02:00 đến trước 07:00 theo giờ Việt Nam.
function isDailyMaintenanceWindow() {
  const hour = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    hourCycle: "h23",
  }).format(new Date()));
  return hour >= 2 && hour < 7;
}

function permanentMaintenanceResponse(request: NextRequest) {
  const headers = { "Cache-Control": "no-store, max-age=0" };
  const fallbackUrls = [
    "https://tienhiep.vercel.app/",
    "https://tienhieplau.vercel.app/",
    "https://tienhieplauvn.vercel.app/",
    "https://lautienhiepvn.vercel.app/",
    "https://tienhiepvn.vercel.app/",
  ];

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        error: "Website hiện đang được bảo trì. Vui lòng đọc truyện tại web dự phòng.",
        fallbackUrls,
      },
      { status: 503, headers },
    );
  }

  return new NextResponse(
    `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Đang bảo trì | Tiên Hiệp Lâu</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; background: #f8f5ee; color: #34271b; font-family: system-ui, sans-serif; }
      main { width: min(100%, 400px); min-height: 100vh; margin: auto; padding: 16px 16px 24px; text-align: center; background: #fbf8f1; }
      h1 { margin: 0 0 10px; font-family: Georgia, serif; font-size: 24px; }
      .status { display: inline-block; padding: 6px 12px; border-radius: 99px; background: #f7e9c9; color: #956528; font-size: 11px; }
      .intro { margin: 12px 0 20px; color: #927f6d; font-size: 12px; line-height: 1.6; }
      .section-heading { text-align: left; font-size: 15px; font-weight: 700; }
      .section-subtitle { margin: 6px 0 10px; text-align: left; color: #9e8978; font-size: 10px; }
      .fallback-list a { text-decoration: none; transition: transform .18s ease, box-shadow .18s ease; }
      .fallback-list a:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(81, 50, 22, .15); }
      .fallback-list a:focus-visible { outline: 2px solid #915e30; outline-offset: 2px; }
      .fallback-list strong { display: block; font-size: 12px; }
      .fallback-list small { display: block; margin-top: 7px; font-size: 9px; overflow-wrap: anywhere; }
      .fallback-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; text-align: left; }
      .fallback-list a { display: flex; align-items: flex-start; justify-content: space-between; gap: 4px; min-height: 62px; padding: 12px; border: 1px solid #dfcbb0; border-radius: 9px; background: #fffdf9; color: #70451f; }
      .fallback-list .pending { min-height: 62px; padding: 12px; border: 1px dashed #dfcbb0; border-radius: 9px; color: #9e8978; text-align: left; }
      .fallback-list small { color: #ab917b; }
      .fallback-list .arrow { font-size: 16px; }
      .fallback-note { margin: 14px 0; color: #a58c77; font-size: 10px; line-height: 1.5; }
      .divider { border: 0; border-top: 1px solid #e5d8c6; }
      .footer-note { margin: 20px 0 0; color: #aa9685; font-size: 10px; }
      @media (prefers-reduced-motion: reduce) { .fallback-list a { transition: none; } }
      .ad { margin: 16px auto 0; width: 300px; max-width: 100%; }
      .ad-label { display: block; margin-bottom: 4px; color: #A09688; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; }
      .ad-slot { width: 300px; height: 250px; max-width: 100%; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #f5f0e7; border: 1px dashed #e2d2ba; border-radius: 7px; }
      .native-ad { display: none; width: 100%; margin: 24px auto 0; }
      .native-ad.is-ready { display: block; }
      .native-ad-slot { min-height: 100px; padding: 12px; border: 1px solid #e5d7c2; border-radius: 10px; background: #fffdf8; }
    </style>
  </head>
  <body>
    <main>
      <h1>Tiên Hiệp Lâu</h1>
      <span class="status">● Website đang bảo trì</span>
      <p class="intro">Đạo hữu đừng lo! Bạn vẫn có thể tiếp tục đọc truyện tại các trang dự phòng bên dưới.</p>
      <div class="section-heading">Tiếp tục đọc truyện</div>
      <p class="section-subtitle">Chọn một trong các trang dự phòng</p>
      <ul class="fallback-list">
        <li><a href="https://tienhiep.vercel.app/" rel="noopener noreferrer"><span><strong>Trang dự phòng 1</strong><small>tienhiep.vercel.app</small></span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
        <li><a href="https://tienhieplau.vercel.app/" rel="noopener noreferrer"><span><strong>Trang dự phòng 2</strong><small>tienhieplau.vercel.app</small></span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
        <li><a href="https://tienhieplauvn.vercel.app/" rel="noopener noreferrer"><span><strong>Trang dự phòng 3</strong><small>tienhieplauvn.vercel.app</small></span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
        <li><a href="https://lautienhiepvn.vercel.app/" rel="noopener noreferrer"><span><strong>Trang dự phòng 4</strong><small>lautienhiepvn.vercel.app</small></span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
        <li><a href="https://tienhiepvn.vercel.app/" rel="noopener noreferrer"><span><strong>Trang dự phòng 5</strong><small>tienhiepvn.vercel.app</small></span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
        <li class="pending"><strong>Trang dự phòng 6</strong><small>Đang cập nhật</small></li>
      </ul>
      <p class="fallback-note">Nếu một trang không truy cập được,<br>vui lòng thử trang dự phòng khác.</p>
      <hr class="divider">
      <div class="ad">
        <span class="ad-label">Quảng cáo</span>
        <div id="maintenance-ad-slot" class="ad-slot"></div>
      </div>
      <div id="maintenance-native-ad" class="native-ad">
        <span class="ad-label">Gợi ý tài trợ</span>
        <div id="maintenance-native-slot" class="native-ad-slot">
          <div id="container-bd9f7fbaa50e6920e2a26ccc8509de3b"></div>
        </div>
      </div>
      <p class="footer-note">Cảm ơn đạo hữu đã đồng hành cùng Tiên Hiệp Lâu!</p>
    </main>
    <script>
      window.addEventListener("load", function () {
        var slot = document.getElementById("maintenance-ad-slot");
        if (!slot) return;
        window.atOptions = {
          key: "7e0c3d059c2e2a6efdb2dcbf740c0940",
          format: "iframe",
          height: 250,
          width: 300,
          params: {}
        };
        var script = document.createElement("script");
        script.src = "https://www.highrevenueformat.com/7e0c3d059c2e2a6efdb2dcbf740c0940/invoke.js";
        script.async = true;
        var nativeLoaded = false;
        var loadNativeAd = function () {
          if (nativeLoaded) return;
          nativeLoaded = true;
          var nativeAd = document.getElementById("maintenance-native-ad");
          var nativeSlot = document.getElementById("maintenance-native-slot");
          if (!nativeAd || !nativeSlot) return;
          nativeAd.classList.add("is-ready");
          var nativeScript = document.createElement("script");
          nativeScript.src = "https://bicea.org/21/bd9f7fbaa50e6920e2a26ccc8509de3b";
          nativeScript.async = true;
          nativeScript.setAttribute("data-cfasync", "false");
          nativeSlot.appendChild(nativeScript);
        };
        script.onload = loadNativeAd;
        script.onerror = loadNativeAd;
        slot.appendChild(script);
      }, { once: true });
    </script>
  </body>
</html>`,
    {
      status: 503,
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
      },
    },
  );
}

function dailyMaintenanceResponse(request: NextRequest) {
  const headers = { "Cache-Control": "no-store, max-age=0" };
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Website bảo trì từ 02:00 đến 07:00 giờ Việt Nam. Vui lòng quay lại sau 07:00." },
      { status: 503, headers },
    );
  }

  return new NextResponse(`<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Đang bảo trì | Tiên Hiệp Lâu</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #f7f4ed; color: #34271b; font-family: system-ui, sans-serif; }
      main { width: min(100%, 400px); padding: 32px 24px; text-align: center; border: 1px solid #dfcbb0; border-radius: 12px; background: #fbf8f1; }
      h1 { margin: 0 0 12px; font-family: Georgia, serif; font-size: 25px; }
      p { margin: 0; color: #927f6d; font-size: 14px; line-height: 1.7; }
      .ad { width: 300px; max-width: 100%; margin: 24px auto 0; }
      .ad-label { display: block; margin-bottom: 5px; color: #a09688; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; }
      .ad-slot { width: 300px; height: 250px; max-width: 100%; background: #f5f0e7; border: 1px dashed #e2d2ba; border-radius: 7px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Tiên Hiệp Lâu đang bảo trì</h1>
      <p>Website bảo trì hằng ngày từ 02:00 đến 07:00 giờ Việt Nam.<br>Vui lòng quay lại đọc truyện sau 07:00 sáng.</p>
      <div class="ad"><span class="ad-label">Quảng cáo</span><div id="maintenance-ad-slot" class="ad-slot"></div></div>
    </main>
    <script>
      window.addEventListener("load", function () {
        var slot = document.getElementById("maintenance-ad-slot");
        if (!slot) return;
        window.atOptions = { key: "7e0c3d059c2e2a6efdb2dcbf740c0940", format: "iframe", height: 250, width: 300, params: {} };
        var script = document.createElement("script");
        script.src = "https://www.highrevenueformat.com/7e0c3d059c2e2a6efdb2dcbf740c0940/invoke.js";
        script.async = true;
        slot.appendChild(script);
      }, { once: true });
    </script>
  </body>
</html>`, { status: 503, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
}

function getMaintenanceResponse(request: NextRequest) {
  if (process.env.NODE_ENV === "development") return null;
  if (ENABLE_PERMANENT_MAINTENANCE) return permanentMaintenanceResponse(request);
  if (ENABLE_DAILY_MAINTENANCE && isDailyMaintenanceWindow()) return dailyMaintenanceResponse(request);
  return null;
}

export function middleware(request: NextRequest) {
  const maintenance = getMaintenanceResponse(request);
  if (maintenance) return maintenance;

  const userAgent = (request.headers.get("user-agent") || "").toLowerCase();

  if (includesAny(userAgent, ALLOWED_SEARCH_BOTS)) {
    return NextResponse.next();
  }

  if (includesAny(userAgent, BLOCKED_BOTS)) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/books/:path*",
    "/api/:path*",
    "/sitemap.xml",
  ],
};
