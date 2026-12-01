# 여백 — 개인용 장편소설 집필 웹앱

앱스 스크립트나 서버가 없는 정적 웹앱입니다. HTML/CSS/Vanilla JS(라이브러리 빌드 없음), IndexedDB 로컬 원고 저장, Google Identity Services + Drive API를 사용합니다.

## 핵심 기능

- 전체 화면 집필과 집중 모드, 원고 자동 저장, 폰/PC 대응
- 여러 작품 및 자유로운 장면, 장면 검색·정렬, 상태·태그
- 인물·설정집과 미정/검토 중/확정 구분
- 장면 버전 보관·복원(최대 25개/장면)
- DOCX/TXT 원고 출력, 전체 JSON 백업/복원
- 원고를 외부로 보내지 않는 AI 편집 요청문 복사
- 개인 Google Drive 동기화 (OAuth `drive.file` scope), 충돌 감지 시 자동 덮어쓰기 중지

## 설치

상세 안내: `README.html` (배포 후 웹에서 열기)

1. Cloudflare Pages Direct Upload 등에 ZIP을 올려 HTTPS 주소를 받습니다.
2. Google Cloud 프로젝트를 생성하고 Google Drive API를 활성화합니다.
3. OAuth **Web application** Client ID를 만들고 **Authorized JavaScript origins**에 실제 웹앱 주소(예: `https://your-app.pages.dev`)를 등록합니다.
4. 앱의 **설정·백업**에 Client ID를 입력해 연결합니다. 또는 `config.js`의 `YEOBAEK_CLIENT_ID`에 Client ID를 한 번 넣고 다시 배포하면 다른 기기에서 반복 입력할 필요가 없습니다. (Client secret 절대 입력 금지)
5. 다른 기기에서도 같은 URL과 Google 계정으로 연결합니다.

`Client secret`은 사용하지 않으며, 반드시 개인적으로 보호하세요. Google의 개인용(Personal) 모드 가능 시 이용을 권장합니다.

로컬 미리보기:

```bash
cd novel-studio
python -m http.server 8000
# http://localhost:8000
```

※ 구글 OAuth 연결을 로컬에서 시험하려면 OAuth 클라이언트의 Authorized JavaScript origins에 `http://localhost:8000`도 등록해야 합니다.

## 저장 방식

- 브라우저 IndexedDB: 입력 직후 디바운스 자동 저장
- Google Drive: 앱이 만든 `나의 소설 작업실/studio-data.json`에 작업실 전체 JSON 저장
- Cloudflare Pages: 웹앱 정적 코드만 배포, 원고 내용은 저장하지 않음
- OAuth 액세스 토큰: 브라우저 메모리에서만 보관 (브라우저를 다시 열면 재연결 필요)
- OAuth Client ID: 브라우저 localStorage에 저장. **비밀 키가 아니지만 개인 클라이언트로 사용**

## 제한 사항

- 아직 API 기반 AI 자동 분석은 지원하지 않습니다. 분석용 프롬프트 복사만 지원합니다.
- 두 기기에서 동시에 편집하지 않는 것을 권장합니다. 서버 측 원자적 잠금 방식은 구현하지 않아 업데이트 직전의 아주 짧은 경쟁 상태는 방지하지 못합니다.
- 드라이브 연결/권한 승인은 실제 Google Cloud 설정과 인터넷 접속이 필요합니다.
- 작품 데이터는 클라우드 파일 하나이므로 다른 기기에서 입력 후 첫 동기화 전에 반드시 온라인 연결을 확인하세요.
- 스토리보드는 장면 카드 정렬 중심의 초기 기능입니다. 사건 타임라인, 카드 간 연결선, 고급 퇴고 비교 등은 다음 개발 단계입니다.
- 글자 수는 유니코드 코드포인트 기준이며, 공모전 원고지 산정과 다를 수 있습니다.

공식 문서:
- https://developers.google.com/identity/oauth2/web/reference/js-reference
- https://developers.google.com/workspace/drive/api/guides/manage-uploads
- https://support.google.com/cloud/answer/15544987
- https://developers.cloudflare.com/pages/get-started/direct-upload/
