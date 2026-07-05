# Mobile Invitation (모바일 청첩장)

이 저장소에는 한국어 모바일 청첩장 템플릿(프론트엔드 + 백엔드 SQL 예시)이 포함되어 있습니다.

구성
- index.html: 전체 마크업
- css/styles.css: 스타일 (480px 고정 레이아웃, 도트 배경, 색상)
- js/main.js: 상호작용(모달, 갤러리, 카운트다운, RSVP 자동 팝업, 방명록 전송 예시)
- sql/backend.sql: Lovable Cloud(Postgres)용 테이블 생성 및 기본 RLS 정책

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

백엔드(Lovable Cloud)
- sql/backend.sql 파일을 Lovable Cloud의 SQL 실행 콘솔에서 실행하여 테이블을 만드세요.
- 실시간 구독(방명록)과 RSVP 엔드포인트는 플랫폼의 Realtime API 또는 Functions로 구현하세요.
- README의 예시 fetch('/api/guestbook') 요청을 실제 엔드포인트로 바꿔주세요.

배포
- 정적 호스팅(예: GitHub Pages, Vercel, Netlify)로 배포 가능합니다. API/DB는 Lovable Cloud(또는 Supabase 등)를 사용하세요.

주의
- RLS 정책은 샘플이며, 운영 환경에서는 악용 방지(스팸, 봇, 속도제한 등)를 반드시 고려하세요.

문의
- 추가 기능(테마 변경, QR 코드, 카카오링크 연동 등) 원하시면 알려주세요.
