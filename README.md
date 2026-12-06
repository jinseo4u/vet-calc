# Vet Calculator (vet-calc)

개·고양이 진료용 계산기 — **BSA**(체표면적)와 **LVIDDn**(좌심실 확장, MVD) 두 가지를 계산합니다.
빌드 과정 없는 정적 웹앱(HTML + JS)이라 `index.html`을 브라우저로 열거나 GitHub Pages에 올리면 바로 동작합니다.

## 파일
| 파일 | 내용 |
|---|---|
| `index.html` | 화면(메인 메뉴 / BSA / LVIDDn) |
| `calc.js` | 계산 공식 (브라우저·Node 공용) |
| `test/` | 사이트 비교 테스트 (100회) |

## 공식
- **BSA** (Chemopet과 동일): `BSA(m²) = K × (체중 g)^(2/3) / 10000`, 개 K=10.1, 고양이 K=10, 소수점 3자리
- **Abnormal LVIDd** (VetArtis와 동일): `LVIDd(mm) = 10 × round2(1.7 × 체중^0.294)`
- **LVIDDN**: `LVIDd(cm) / 체중^0.294`, 1.7 이상이면 좌심실 확장 기준 충족

## 테스트
```bash
node test/gen_cases.js     # 100개 입력 생성 (고정 시드)
node test/app_results.js   # 앱 계산 결과
node test/compare.js       # 사이트 결과(test/site_results.json)와 비교 → test/test_report.csv
```
`site_results.json`은 두 사이트의 실제 계산기 화면에 같은 100개 입력을 넣어 받은 값입니다.
결과: 100회 / 300개 비교 모두 PASS.
