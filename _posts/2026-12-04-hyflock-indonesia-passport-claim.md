---
layout: post
title: "HYFLOCK 인도네시아 여권 9천만 건 주장 — 부인 뒤에 남은 인포스틸러 기록"
date: 2026-12-04
tags: [hyflock, ransomware, indonesia, infostealer, data-breach]
description: "HYFLOCK이 인도네시아 이민총국의 여권 9천만 건을 가져갔다고 주장했고 이민총국은 부인했다. 주장은 검증되지 않았지만 내부 시스템 로그인 정보가 인포스틸러로 새어 나간 기록은 공개 데이터로 다시 확인된다."
sources:
  - {name: "Katadata", url: "https://katadata.co.id/digital/teknologi/6b09868d45a74/peretas-klaim-curi-90-juta-data-paspor-ada-temuan-infeksi-di-sistem-imigrasi"}
  - {name: "GEBRAK.ID", url: "https://www.gebrak.id/2026/11/imigrasi-bantah-jutaan-data-paspor-wni-bocor-klaim-hyflock-belum-terbukti.html"}
  - {name: "Check Point", url: "https://blog.checkpoint.com/security/hyflock-ransomware-evolves-with-new-builds-and-encryption-weaknesses/"}
  - {name: "WatchGuard 랜섬웨어 추적기", url: "https://www.watchguard.com/wgrd-security-hub/ransomware-tracker/hyflock"}
  - {name: "Cyber Security News", url: "https://cybersecuritynews.com/hyflock-ransomware/"}
excerpt: "HYFLOCK이 인도네시아 이민총국의 여권 9천만 건을 가져갔다고 주장했고 이민총국은 부인했다. 주장은 검증되지 않았지만 내부 시스템 로그인 정보가 인포스틸러로 새어 나간 기록은 공개 데이터로 다시 확인된다."
updated: 2026-12-04 07:33:28 +0900
note_kind: "사건"
---

## 무슨 일인가

랜섬웨어 그룹 HYFLOCK이 11월 26일 유출 사이트에 인도네시아 이민총국의 여권 데이터베이스를 올렸다. 내부망에 들어가 여권 9천만 건 이상과 지문·생체 정보를 얻었고, 무작위 공개보다 판매를 고려한다는 주장이다. 이민총국장은 28일 데이터 저장 시스템이 공격받은 징후가 없다며 부인했다. 같은 날 HYFLOCK은 부인을 반박하는 게시를 올렸고, 12월 3일에는 연락하지 않으면 판매를 시작하겠다는 최후통첩을 냈다.

## 공개된 근거

- Katadata(11월 27일)는 위협 모니터가 26일 주장을 처음 알렸다고 전했다. 보안 업체 Vaksincom의 분석도 실었다. 10월 2일 임직원 컴퓨터 최소 77대가 인포스틸러에 감염됐고, 빼낸 자격 증명이 사무실망·VPN에서만 닿는 여권 관리 시스템 등에 쓰인 기록이 있다는 내용이다.
- GEBRAK.ID(11월 28일)는 이민총국장의 부인을 전하며 독립 검증이 없고 부인의 기술 근거도 공개되지 않았다고 짚었다. 유출 사이트 게재 자체는 유출의 증명이 아니라는 지적도 붙였다.
- Check Point(11월 4일)는 HYFLOCK이 3월 지하 포럼에 서비스형 랜섬웨어로 나타났고 4월부터 10월까지 네 세대의 빌드를 냈다고 분석했다. 초기 침투 경로는 확인하지 못했다고 적었다.
- WatchGuard 추적기는 별칭 Nishi, Babuk 계보, AES-128-CTR과 RSA-4096 조합으로 정리했다.

## CyberTissue로 본 것

- 관찰: 인포스틸러 집계에 이민총국 도메인 임직원 기기 77대, 이용자 기기 1만 3천여 대가 있다. 임직원 기기의 마지막 감염일은 10월 2일이고 메일, VPN, 여권 업무 시스템의 로그인 기록이 들어 있다. Vaksincom이 밝힌 날짜·대수와 같다.
- 관찰: HYFLOCK 유출 사이트에는 10월 13일부터 30건이 올라왔다. 에콰도르 경찰, 카메룬 국방부 등 정부 기관이 여럿 있다.
- 관찰: 11월 28일 반박 게시에는 여권 신청·결제 자료 형식의 열 이름이 붙어 있지만 레코드 값은 없다.
- 관찰: 랜섬웨어 추적기, Telegram 공개 채널, 다크웹 검색에서 이 자료의 판매 글이나 샘플은 찾지 못했다. 이 범위에서 찾지 못했다는 뜻이지 유통이 없다는 뜻은 아니다.
- 추론: 열 이름 목록은 진위를 가를 근거가 되지 못한다. 반면 침해 주장 8주 전에 내부 업무 시스템의 로그인 정보가 새어 나간 기록은 부인과 별개로 남는다.
- 불확실: 인포스틸러 기록이 HYFLOCK의 침입 경로였는지는 공개 근거가 없다. 최후통첩이 함께 지목한 다른 기업이 어느 법인인지도 드러나지 않았다.

## 조직이 점검할 것

1. 인포스틸러 기록에 나온 업무 계정과 VPN·메일 계정을 전부 재설정하고, 감염일 이후 해당 계정의 로그인 기록을 대조한다.
2. 사무실망·VPN 전용 시스템이라도 비밀번호만으로 열리면 외부에 열린 것과 같다고 보고 다중 인증을 붙인다.
3. 인포스틸러 기록 조회를 정기 점검에 넣는다. 이번처럼 침해 주장 몇 주 전에 단서가 공개 데이터에 있을 수 있다.
4. 유출 사이트에 이름이 오르면 샘플·파일 목록 공개 여부를 정해진 간격으로 확인하고, 공개되면 실제 시스템의 자료 형식과 대조한다.
5. 하이퍼바이저 관리 계정을 분리하고 관리망을 격리한다. 서비스형 랜섬웨어 제휴자는 가상화 관리 권한을 노린다.
6. 아래 HYFLOCK 아티팩트를 EDR과 파일 감시 규칙에 넣는다.

## IoC·TTP

- SHA-256 `80c474154b1df816cf513ae978936875b6dd77f47ef6bce78dda83ab1b89525b`, `9cca754887499a22b6c07c31f9418a182eabf8e75ded7200362c5fde0abf7d34`(WatchGuard 추적기)
- 랜섬 노트 `How to Restore My Files.txt`·`.html`, `What happen of my file.txt`(WatchGuard 추적기)
- 스테이징 경로 `ProgramData\EdgeUpdate_<suffix>\eu.exe`, 설정 `eu.cfg`, 키 백업 `system_config.dat`, 트레일러 표지 `HFLKEY01`, 공유 표지 `.hyflock_claim`(Cyber Security News, Check Point 연구)
- 예약 작업 상주(T1053.005), 복구 방해(T1490), 네트워크 공유 접근(T1021.002), 암호화(T1486)(Check Point)

## 출처

- Katadata: https://katadata.co.id/digital/teknologi/6b09868d45a74/peretas-klaim-curi-90-juta-data-paspor-ada-temuan-infeksi-di-sistem-imigrasi
- GEBRAK.ID: https://www.gebrak.id/2026/11/imigrasi-bantah-jutaan-data-paspor-wni-bocor-klaim-hyflock-belum-terbukti.html
- Check Point: https://blog.checkpoint.com/security/hyflock-ransomware-evolves-with-new-builds-and-encryption-weaknesses/
- WatchGuard 랜섬웨어 추적기: https://www.watchguard.com/wgrd-security-hub/ransomware-tracker/hyflock
- Cyber Security News: https://cybersecuritynews.com/hyflock-ransomware/

---
이 글은 CyberTissue가 공개 정보만으로 자동 조사한 결과를 사람이 검토해 올린 것입니다. 추적기·게시글의 내용은 주장이며 확정된 사실이 아닙니다. 조사 방법과 도구: https://github.com/jsik22/cybertissue
