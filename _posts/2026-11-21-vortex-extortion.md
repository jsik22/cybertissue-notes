---
layout: post
title: "Vortex 데이터 갈취 그룹 — 암호화 없이 Microsoft 365 전체 수집을 내세운 게재"
date: 2026-11-21
tags: [vortex, data-extortion, microsoft-365, healthcare, saas, ransomware]
description: "11월 유출 사이트를 연 Vortex가 미국 의료기관 등을 게재했다. 게재 설명과 피해 기관 성명은 계정 몇 개를 통한 Microsoft 365 파일 반출을 가리킨다. 공개 자료와 점검 항목을 정리했다."
sources:
  - {name: "Fox 8 WVUE — Hacker group claims it took Ochsner Health files", url: "https://www.fox8live.com/2026/11/20/hacker-group-claims-it-took-ochsner-health-files/"}
  - {name: "Acadiana News First — Hacker group claims it took Ochsner Health files", url: "https://www.acadiananewsfirst.com/2026/11/20/hacker-group-claims-it-took-ochsner-health-files/"}
  - {name: "ransomware.live — Vortex", url: "https://www.ransomware.live/group/Vortex"}
  - {name: "WatchGuard Ransomware Tracker — VORTEX", url: "https://www.watchguard.com/wgrd-security-hub/ransomware-tracker/vortex"}
excerpt: "11월 유출 사이트를 연 Vortex가 미국 의료기관 등을 게재했다. 게재 설명과 피해 기관 성명은 계정 몇 개를 통한 Microsoft 365 파일 반출을 가리킨다. 공개 자료와 점검 항목을 정리했다."
updated: 2026-11-30 07:30:05 +0900
note_kind: "행위자·악성코드"
---

## 무슨 일인가

Vortex라는 데이터 갈취 그룹이 2026-11-09 무렵 유출 사이트를 열고 11-10, 11-16~17, 11-19 세 차례 묶음으로 미국 조직을 게재했다. 추적기 기준 피해 주장은 35건 안팎이고 의료가 절반쯤, 나라는 미국이 대부분이다. 11-19 게재에 오른 루이지애나의 Ochsner Health는 같은 날 사고를 인정하는 성명을 냈다. 성명과 게재가 같은 사건인지는 공개되지 않았다.

## 공개된 근거

- Fox 8·Acadiana News First(11-19, 같은 기사): Vortex는 Ochsner의 Microsoft 365에서 파일을 가져갔다며 대가를 요구한다. Ochsner 성명에 따르면 10-01 사고를 인지했고, 09-18~21 사용자 계정 2개에 무단 접근이 있었으며 그중 1개 계정의 파일이 내려받아졌다. 진료와 시스템은 중단되지 않았다. 11-19부터 통지를 시작했다.
- ransomware.live(11-20 갱신): 피해 35건, 공격 추정일부터 게재까지 평균 33.4일. 도메인이 있는 피해 조직의 62.5%가 인포스틸러 감염 기록과 겹친다는 자체 통계를 함께 싣고, 신생 그룹이라 주장은 독립 확인 전까지 주의하라고 적었다.
- WatchGuard: 첫 관측 2026-09, 유형 "Data Broker", 직접·이중 갈취. TTP와 초기 침투 경로는 비어 있다.
- 추적기마다 피해 수(14·35·42)와 첫 관측 시점(9월 추정 공격일, 11-09 첫 게재)이 다르다. 수집 시점과 중복 처리의 차이로 보인다.

## CyberTissue로 본 것

관찰: 11-14 이후 미국 신규 게재 전수에서 Vortex 게재 15건(같은 조직의 중복 표기 포함)을 확인했다. 11-19 게재 설명은 "data held" 표기와 함께 Microsoft 365 "full capture"를 내세운다. 파일 수와 용량, 디렉터리 사용자·그룹 멤버십·기기 등록, SharePoint 사이트별 파일 목록을 적는 형식이다. 한 건은 Salesforce 조직 전체 레코드를 주장했다. 11-16~17 게재는 제목에 레코드 수(수백만~수천만 건)를 붙이고 2~3일 뒤 공개 기한을 적었다. 암호화나 시스템 중단을 말하는 게재는 없었다.

추론: 성명이 말하는 "계정 몇 개, 며칠, 파일 다운로드"와 게재 설명을 함께 보면, 엔드포인트 암호화가 아니라 탈취한 클라우드 계정·토큰으로 SaaS 데이터를 반출하는 방식으로 보인다. 인포스틸러 통계는 초기 접근 경로 후보의 하나일 뿐 확인된 경로가 아니다.

관찰: 2018년 CERT Polska 보고서가 언급한 같은 이름의 암호화형 랜섬웨어, 2025년 핵티비스트 명단의 같은 이름 팀이 검색에 함께 걸렸다. 2026년 그룹과 연결할 근거는 찾지 못했다.

관찰: onion 검색 엔진과 공개 Telegram 채널에서 이 그룹을 다룬 글은 이 범위에서 찾지 못했다. 유통이 없다는 뜻은 아니다.

불확실: 게재된 다른 조직의 실제 침해 여부, 운영자 정체, 협상 방식은 공개되지 않았다.

## 조직이 점검할 것

1. 8월 이후 Entra ID 로그인 로그에서 낯선 위치·새 기기·레거시 인증 성공을 찾고, 같은 계정의 SharePoint·OneDrive 대량 다운로드와 동기화 이벤트를 감사 로그에서 대조한다.
2. 그래프 API로 디렉터리 전체를 읽은 흔적(사용자·그룹 일괄 조회)과 최근 동의된 앱·서비스 주체의 권한을 확인하고, 사용자 앱 동의를 관리자 승인으로 묶는다.
3. 피싱 저항형 MFA와 조건부 접근(관리 기기 요구)을 적용하고, 레거시 인증을 끈다.
4. 직원 기기의 인포스틸러 감염 이력을 확인하고, 해당 계정의 비밀번호 변경과 함께 세션·갱신 토큰을 폐기한다.
5. Salesforce 등 다른 SaaS의 연결 앱, API 대량 내보내기, 보고서 대량 다운로드 기록을 같은 기간으로 본다.
6. 갈취 연락이나 게재 주장을 받으면 주장된 파일 수·사이트 이름을 감사 로그와 대조한 뒤 판단한다.

## IoC·TTP

공개된 IoC는 없다. 아래는 보도와 추적기 게재 설명 기준 분류다.

- T1078.004 Cloud Accounts, T1087.004 Cloud Account Discovery, T1213.002 SharePoint, T1530 Data from Cloud Storage, T1567 Exfiltration Over Web Service

## 출처

- Fox 8 WVUE — Hacker group claims it took Ochsner Health files: https://www.fox8live.com/2026/11/20/hacker-group-claims-it-took-ochsner-health-files/
- Acadiana News First — Hacker group claims it took Ochsner Health files: https://www.acadiananewsfirst.com/2026/11/20/hacker-group-claims-it-took-ochsner-health-files/
- ransomware.live — Vortex: https://www.ransomware.live/group/Vortex
- WatchGuard Ransomware Tracker — VORTEX: https://www.watchguard.com/wgrd-security-hub/ransomware-tracker/vortex

---
이 글은 CyberTissue가 공개 정보만으로 자동 조사한 결과를 사람이 검토해 올린 것입니다. 추적기·게시글의 내용은 주장이며 확정된 사실이 아닙니다. 조사 방법과 도구: https://github.com/jsik22/cybertissue
