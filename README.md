# Mobile Invitation (모바일 청첩장)

이 저장소에는 한국어 모바일 청첩장 템플릿(프론트엔드 + 백엔드 SQL 예시)이 포함되어 있습니다.

구성
- index.html: 전체 마크업
- css/styles.css: 스타일 (480px 고정 레이아웃, 도트 배경, 색상)
- js/main.js: 상호작용(모달, 갤러리, 카운트다운, RSVP 자동 팝업, 방명록 전송 예시)
- sql/backend.sql: Lovable Cloud(Postgres)용 테이블 생성 및 기본 RLS 예시

이미지 업로드
- assets/ 디렉터리에 다음 파일들을 배치하세요 (현재는 svg 플레이스홀더가 포함되어 있습니다):
  - hero.svg (히어로 섹션)
  - gallery1.svg, gallery2.svg, gallery3.svg (갤러리)
  - 안내1.svg, 안내2.svg, 안내3.svg (예식장 안내)
  - 약도.svg (선택: 약도 이미지)
  - rsvp-ref.svg / 방명록레퍼런스.svg (선택)

원하는 경우 실제 JPG/PNG 파일로 교체하려면 assets 파일명을 동일하게 유지하거나 index.html의 src를 실제 파일명으로 변경하세요.

설정 변경
- index.html의 <body data-wedding-date> 에서 날짜를 수정하세요. 예: 2027-10-21T15:00:00
- index.html 내의 &lt;신랑이름&gt;, &lt;신부이름&gt; 등 플레이스홀더를 실제 값으로 교체하세요.

카카오 연동 (공유 & 길찾기)
1. 카카오 디벨로퍼스에서 "JavaScript 키"를 발급받아야 합니다: https://developers.kakao.com
2. 발급받은 키를 index.html의 head에 있는 meta 태그에 넣으세요:
   <meta name="kakao-app-key" content="YOUR_KAKAO_APP_KEY">
3. 개발자 콘솔에서 도메인(예: https://yourdomain.com)을 등록해야 카카오 링크가 정상동작합니다.
4. 로컬에서 테스트 시 카카오 SDK가 동작하지 않으면, 툴바의 공유 버튼은 navigator.share 또는 링크 복사로 대체됩니다.

길찾기
- 길찾기 버튼은 index.html의 map-area[data-address]에 들어간 주소를 사용해 카카오맵/네이버지도로 열 수 있습니다.
  예: <div class="map-area" data-address="서울시 강남구 ...">

Lovable Cloud / 실시간 구독 관련(FAQ)
- Lovable Cloud의 요금제/기능은 서비스 제공사 정책에 따라 다릅니다. 일부 SaaS는 실시간(구독) 기능을 무료 플랜에서 제한할 수 있으니, 실시간 구독(Realtime)을 반드시 사용하려면 해당 서비스의 요금·플랜을 확인하세요.
- 대안(무료 또는 쉬운 옵션):
  - Supabase: 무료 플랜에서 Realtime(제한적) 제공 가능 — 간단한 방명록 실시간 반영에 사용 가능합니다.
  - Firebase Realtime Database / Firestore: 무료 티어 존재, 실시간 동기화 가능.
  - Pusher / Ably: 무료 티어가 있으나 메시지·연결수 제한.
  - 폴링(fallback): 실시간 아닌 폴링(예: 5~15초마다 새 메시지 요청)으로도 충분히 동작시킬 수 있습니다(무료).

배포
- 정적 호스팅(예: GitHub Pages, Vercel, Netlify)로 배포 가능합니다. API/DB는 Lovable Cloud(또는 Supabase/Firebase 등)를 사용하세요.

주의
- RLS 정책은 샘플이며, 운영 환경에서는 악용 방지(스팸, 봇, 속도제한 등)를 반드시 고려하세요.

문의
- (A) Lovable Cloud 설정을 제가 대신 구성해 드릴 수 있고, 실시간 기능이 유료라면 Supabase/Firebase 대안으로 구성해 드릴 수 있습니다.
- (B) 카카오맵 iframe 직접 삽입(도메인/키 없이도 가능한 간단 임베드)이나 카카오 링크 세부 커스터마이징 원하시면 요청하세요.
