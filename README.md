# 여백 v2 — GitHub Pages 설치형 웹앱(PWA)

**개인용 장편소설 집필실**. Google Apps Script 없이 웹브라우저에서 작동합니다. GitHub Pages에는 앱 코드만 올리고, 원고는 각 기기의 브라우저 저장소(IndexedDB) 및 연결한 개인 Google Drive에 보관합니다.

> [!IMPORTANT]
> **GitHub 공개 저장소에 소설 원고나 인물 설정, JSON 백업을 업로드하지 마세요.** 기존 v1 소스코드에는 특정 작품의 인물 설정이 기본 데이터로 들어 있었습니다. 그 파일을 이미 공개 저장소에 업로드했다면, 새 버전으로 덮어써도 과거 커밋 기록에서 원래 내용이 보일 수 있습니다. 중요한 미발표 원고의 노출이 걱정된다면 공개 이력이 없는 새 저장소로 시작하는 것이 안전합니다.

## 1. GitHub Pages에 배포하기

1. GitHub에서 새 저장소를 만들거나 기존 저장소를 열어 주세요. GitHub Free로 Pages를 쓰려면 보통 **Public** 저장소를 사용합니다.
2. 이 압축파일을 풀고 **파일들을 저장소의 최상위(root)** 로 업로드하세요. ZIP 파일 자체를 올리거나 `yeobaek-v2-github` 폴더를 통째로 넣는 방식이 아닙니다.
3. `index.html`, `app.js`, `style.css`, `manifest.webmanifest`, `sw.js`, PNG 아이콘과 `config.js`가 같은 폴더에 있어야 합니다. `.nojekyll`도 있으면 좋습니다.
4. 저장소 → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save**.
5. Pages가 제공하는 HTTPS 주소를 엽니다. 일반적인 주소는 `https://사용자명.github.io/저장소명/`입니다.
6. 업데이트 후 이전 화면이 보이면 페이지를 새로고침하고, 오래된 설치 앱은 종료 후 다시 실행하세요. 오프라인 캐시 업데이트에는 연결이 필요할 수 있습니다.

## 2. 여러 기기에 앱처럼 설치하기

- **갤럭시/안드로이드 Chrome:** 배포된 주소 열기 → 오른쪽 위 **⋮ → 앱 설치** 또는 **홈 화면에 추가**.
- **Windows Chrome/Edge:** 배포된 주소 열기 → 주소창의 설치 아이콘 또는 **⋮ → 앱 설치**.
- **기타 태블릿:** 지원 브라우저의 홈 화면 추가/앱 설치 메뉴 활용.

페이지 오른쪽 상단의 **↓ 설치** 버튼도 사용할 수 있습니다. 브라우저가 설치 대화상자를 제공하지 않으면 단계별 안내가 열립니다.

설치는 **기기마다 각각** 해야 합니다. 앱이 설치되었다고 해서 원고가 기기 사이에 자동 복사되는 것은 아닙니다.

## 3. 개인 Google Drive에 원고 동기화하기

1. https://console.cloud.google.com 에서 프로젝트를 만듭니다.
2. **Google Drive API**를 활성화합니다.
3. Google Auth Platform 인증 동의 화면을 구성합니다. 개인용 모드를 사용할 수 있으면 활용하고, 그렇지 않다면 본인 계정을 테스트 사용자로 등록하는 등 화면의 지시에 따릅니다.
4. **OAuth Client ID → 웹 애플리케이션**을 만듭니다.
5. **Authorized JavaScript origins**에 `https://사용자명.github.io`를 추가합니다. **저장소 경로 `/저장소명/`은 붙이지 않습니다.** (`https`만, 끝에 슬래시 없이.)
6. 웹앱의 **설정 · 백업 → Google OAuth 웹 클라이언트 ID**에 발급된 ID를 입력하고 **구글 드라이브 연결**을 누릅니다. Client secret은 입력하지 마세요.
7. 다른 기기에서도 **같은 앱 주소 / 같은 Google 계정**으로 로그인합니다.
8. 상단 상태가 **드라이브 동기화됨**으로 표시되는지 반드시 확인합니다. 첫 연결 시 기기/드라이브 내용이 다르면 충돌 안내에서 선택해야 합니다.

구글 연결 전에는 원고가 **현재 기기에만** 저장됩니다. 자동 저장과 클라우드 동기화는 별개의 기능입니다.

## 4. 사용법

- **집필실:** 제목이 없어도 바로 입력. 자동 로컬 저장, 집중 모드, 수동 버전 보관.
- **장면 보관함:** 장면을 순서 없이 작성하고 이동.
- **인물·설정집:** 미정/검토 중/확정 상태로 기록.
- **AI 편집실:** 원고를 자동 전송하지 않고, 선택한 장면의 분석 요청문만 복사.
- **설정 · 백업:** DOCX/TXT 내보내기, 전체 JSON 백업/복원, Google Drive 연결.

**단축키:** `Ctrl/Cmd+S` 기기 저장/동기화, `Ctrl/Cmd+Shift+N` 새 장면, `Alt+1~4` 화면 변경.

## 5. 개인정보 및 원고 안전

- GitHub Pages는 **앱을 공개 배포**합니다. 접속 주소를 아는 누구나 앱 화면을 열 수 있지만, Google 계정이 승인되지 않으면 그 사람의 브라우저에서 본인의 원고를 읽을 수 없습니다.
- 원고 데이터는 브라우저에 저장되고, 사용자가 구글 연결을 승인한 경우에만 Google Drive API를 통해 전송됩니다.
- OAuth 웹 클라이언트 ID는 비밀키가 아닙니다. **Client secret, API 비밀키, 사용자 액세스 토큰은 소스코드나 GitHub에 넣으면 안 됩니다.**
- 원고 분실에 대비해 JSON 백업을 주기적으로 내려받으세요. 브라우저 데이터를 삭제하면 동기화되지 않은 기기 원고가 사라집니다.
- 두 기기에서 동시에 작성하지 않는 것을 권장합니다. 원격 수정 시간이 다르면 충돌 확인을 요구하지만 원자적 잠금은 지원하지 않습니다.
- 오프라인에서도 캐시가 남은 경우 앱 실행과 기기 저장은 가능하지만, 드라이브 동기화는 온라인에서만 됩니다.
- 본 앱은 아직 Google OAuth/Drive 실계정 연동에 대한 end-to-end 테스트를 통과했다고 표시할 수 없습니다. 본격 집필 전 짧은 테스트 원고로 양방향 동기화를 검증하세요.

## 확인할 공식 설명서

- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- PWA 설치 요건: https://developer.chrome.com/docs/capabilities/web-apis/installability
- Google 웹 OAuth: https://developers.google.com/identity/oauth2/web/guides/overview
