# 🛡️ Pokemon Party Champion

나만의 포켓몬 파티를 구성하고 상세 세팅을 관리하는 웹 서비스입니다.

## 🚀 주요 기능
- **포켓몬 검색 및 필터링:** 1,025마리의 포켓몬 정보를 실시간 검색.
- **파티 매니지먼트:** 여러 개의 파티를 생성하고, 구성원 추가/삭제 관리.
- **상세 세팅:** 포켓몬별 도구, 성격, 기술 배치 시뮬레이션.
- **데이터 보존:** `localStorage`를 사용하여 브라우저 종료 후에도 파티 데이터 유지.

## 🛠️ 기술 스택
- **Frontend:** React, JavaScript, CSS(Styled Objects)
- **API:** PokéAPI
- **State Management:** React Hooks (useState, useEffect, useMemo)

## 💡 개발 포인트
- **데이터 효율성:** `batchSize`를 이용한 한국어 이름 매핑 최적화.
- **성능 최적화:** `useMemo`를 이용한 기술 검색 로직 최적화.
- **UX/UI:** 다크 모드 기반의 세련된 카드형 인터페이스 구현.
