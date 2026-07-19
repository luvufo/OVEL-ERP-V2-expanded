# OVEL ERP V2

기존 `OVEL-autoquote-v2`의 디자인과 자동견적 기능을 그대로 유지하면서 고객·현장·거래처·발주 기능을 같은 UI로 확장한 브라우저 기반 ERP입니다.

## 실행
`index.html`을 열면 ERP 대시보드가 시작되고, 사이드바의 **자동견적 V2** 메뉴에서 기존 견적 시스템을 그대로 사용할 수 있습니다.

## 주요 파일
- `index.html`, `erp.css`, `erp.js`: V2 디자인의 ERP 화면
- `autoquote.html`, `autoquote.css`, `autoquote.js`: 기존 자동견적 V2
- `storage.js`: localStorage 접근 전담
- `repository.js`: 고객·현장·거래처·발주 CRUD 계층
- `api.js`: 향후 NAS Node.js API 주소 및 호출 교체 지점
- `auth.js`: 테스트 로그인 분리 파일
- `quote-calculator.js`: 견적 계산 로직

## 현재 저장 방식
고객·현장·거래처·발주는 `storage.js`를 통해 브라우저 localStorage에 저장됩니다. 화면 코드에서 localStorage를 직접 호출하지 않습니다.

## NAS 전환
1. `api.js`의 `API_BASE_URL`에 NAS Node.js API 주소를 설정합니다.
2. `repository.js` 내부 CRUD를 `api()` 호출로 교체합니다.
3. 화면과 데이터 ID 연결 구조는 그대로 유지할 수 있습니다.

## 데이터 연결
- 현장: `customerId`
- 발주: `projectId`, `vendorId`
- 견적 확장 시: `customerId`, `projectId`, `estimateId`

## 백업
ERP의 **백업 / 설정** 메뉴에서 전체 JSON 내보내기와 불러오기를 사용할 수 있습니다.

## 테스트 로그인
- 이름: 박수현
- 비밀번호: 0902
- 로그인 상태는 현재 브라우저 탭의 `sessionStorage`에만 저장됩니다.
- 이 로그인은 GitHub Pages에서 동작하는 테스트용이며 실제 보안 인증이 아닙니다. NAS/Node.js 서버 연결 후 서버 인증으로 교체해야 합니다.
