# 손지훈 | AI 개발 포트폴리오

테니스 경기와 연습 영상을 분석하는 소프트웨어를 개발해 왔습니다. 예약 녹화와 하이라이트 생성 모듈을 설계·개발하고, 카메라 설치와 서버 운영을 맡아 서비스를 11개 매장 22개 코트로 확장했습니다. 이 포트폴리오에서 영상 분석, 컴퓨터 비전 연구, 업무 자동화 프로젝트의 담당 범위와 검증 결과를 볼 수 있습니다.

- [전체 포트폴리오](https://isk02206.github.io/portfolio/)
- [AI 영상 분석 직접 체험](https://ai.isk05104.synology.me/) · Google 또는 카카오 로그인 후 내 경기 영상으로 하이라이트와 스윙 비교 기능을 이용할 수 있습니다.
- [경기 분석 시연 영상 8편](https://isk02206.github.io/portfolio/2/index.html#videos) · 로그인 없이 볼 수 있습니다.

## 회사 프로젝트

| 프로젝트 | 담당 업무 |
| --- | --- |
| [코트 자동 녹화](https://isk02206.github.io/portfolio/1/) | 예약에 따른 녹화와 랠리별 하이라이트 생성, 현장 설치와 운영 |
| [샷 분류와 선수 추적](https://isk02206.github.io/portfolio/shots/) | 복식 경기에서 선수별 움직임을 추적하고 포핸드·백핸드·서브를 분류 |
| [AI 자세 코치와 연습 리포트](https://isk02206.github.io/portfolio/coach/) | 코치와 연습자의 스윙을 관절별로 비교하고 연습 피드백을 제공 |
| [영상 기반 관절각 추정](https://isk02206.github.io/portfolio/research/) | 스마트폰 영상의 관절각을 모션캡처 측정값과 비교하고 오차 보정 방법을 설계 |
| [레슨 리플레이](https://isk02206.github.io/portfolio/3/) | 지난 샷을 돌려 보며 필기와 음성으로 코칭 영상을 만드는 편집 기능 개발 |

## 개인 프로젝트

| 프로젝트 | 구현 내용 |
| --- | --- |
| [경기 분석 플레이어](https://isk02206.github.io/portfolio/2/) | 하이라이트 탐색, 스윙 리플레이와 전후 비교 |
| [영상 분석 대기열](https://isk02206.github.io/portfolio/upload/) | 동시 작업 수에 따른 처리 시간과 메모리 사용량 측정 |
| [경기 정보 오버레이](https://isk02206.github.io/portfolio/hud/) | 선수 위치, 공의 궤적, 코트 미니맵 시각화 |
| [모아픽](https://isk02206.github.io/portfolio/draft/) | AI 홍보 문구 작성과 가격·행사 조건 검수 |
| [공고핀](https://isk02206.github.io/portfolio/notices/) | 나라장터 공고 수집, 변경 알림과 중복 발송 방지 |
| [사진 구도 가이드](https://isk02206.github.io/portfolio/framing/) | 인물 관절 위치를 이용한 촬영 안내와 추천 컷 선택 |
| [영상 분석 실험 자동화](https://isk02206.github.io/portfolio/ax/#lab) | 저장한 공 좌표를 재사용해 바운스 판정 기준을 반복 검증 |
| [AI 블로그 초안 작성과 저장 검증](https://isk02206.github.io/portfolio/ax/#blog) | 블로그 초안 생성, 임시저장 결과 확인과 중복 처리 |
| [발주 메일 자동 정리](https://isk02206.github.io/portfolio/ax/#orders) | Outlook 첨부에서 품목을 추출하고 변경 이력을 엑셀로 정리 |

## 저장소 구성

GitHub Pages는 `main` 브랜치 루트에서 `index.html`과 각 프로젝트의 정적 페이지, 브라우저용 스크립트, 시연 영상을 제공합니다. 페이지와 시연 파일은 저장소와 웹사이트에서 열 수 있습니다. 시연에 사용한 가상·합성 데이터와 참고 자료 출처는 해당 프로젝트 페이지에 표시합니다.

`.gitignore`에 로컬 제작 원본, 문서·압축 파일, 환경 설정과 인증 파일의 제외 규칙을 두었습니다. 이 규칙은 Git이 이미 추적한 파일이나 커밋 기록에는 적용되지 않습니다.
