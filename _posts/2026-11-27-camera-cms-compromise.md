---
layout: post
title: "카메라 관리 소프트웨어 침해 — CMS.exe에서 Wpcdoor 백도어까지, 두 보고서 대조"
date: 2026-11-27
tags: [wpcdoor, larva-26013, supply-chain, dll-sideloading, cctv, backdoor]
description: "국내 업체의 CCTV·DVR 관리 소프트웨어(CMS.exe)를 기점으로 한 침투를 Huntress와 ASEC가 각각 보고했다. 두 보고서가 같은 C2를 가리키는지 대조하고 점검 항목을 정리했다."
sources:
  - {name: "Huntress, Who Watches the Watchers? Camera Management Software Compromise Leads to Malware Deployment (2026-10-27)", url: "https://www.huntress.com/blog/camera-management-software-compromise-malware"}
  - {name: "ASEC, Analysis of Wpcdoor Attack Cases Spread via Korea-Based DVR Management Software (2026-11-06)", url: "https://asec.ahnlab.com/en/96477/"}
  - {name: "Help Net Security, Compromised camera management software gives attackers a way into corporate networks (2026-10-28)", url: "https://helpnetsecurity.com/2026/10/28/compromised-camera-management-software-initial-access"}
  - {name: "AlienVault OTX, Camera Management Software Compromise 펄스", url: "https://otx.alienvault.com/pulse/6ae0cc28c4875a80ccd6b804"}
excerpt: "국내 업체의 CCTV·DVR 관리 소프트웨어(CMS.exe)를 기점으로 한 침투를 Huntress와 ASEC가 각각 보고했다. 두 보고서가 같은 C2를 가리키는지 대조하고 점검 항목을 정리했다."
updated: 2026-11-30 07:30:15 +0900
note_kind: "사건"
---

## 무슨 일인가

Huntress는 10월 27일, 2026년 9~10월 고객 여러 곳에서 카메라 관리 프로그램 `CMS.exe`가 악성 파일을 실행한 사고를 공개했다. 정상 관리 소프트웨어가 침해돼 첫 침투 경로가 됐다고 평가했지만 어떻게 침해됐는지는 밝히지 못했다. ASEC는 11월 6일 같은 사건을 국내 CCTV·DVR 업체의 CMS(Central Management Software) 경유 공격으로 분석했다. 행위자를 Larva-26013, 최종 페이로드를 Wpcdoor 백도어로 분류했고 국내 감염도 확인했다. 두 보고서 모두 업체명은 확정하지 않았다.

## 공개된 근거

- **Huntress**<br>`CMS.exe`가 `rs.win32.exe`를 원격 IP·admin 계정 인자로 실행했다(역방향 셸로 평가). 정상 `WpcMon.exe`를 System32 밖에 복사해 zlib로 위장한 `IPHLPAPI.DLL`·`samcli.dll`을 사이드로딩시키고 Run 키로 지속했다.

- **ASEC**<br>`rs.win32.exe`가 악성 `IPHLPAPI.DLL`(1단계)을 로드해 `WpcMon.exe`·`samcli.dll`을 받고, `samcli.dll`(2단계)이 Wpcdoor를 메모리에서 실행한다. Wpcdoor는 화면 캡처, 키로깅, 클립보드·브라우저 정보 탈취, 파일 수집, 숨은 원격 데스크톱(HVNC), 지갑 시드 구문 검색을 한다.

- **서로 다른 점**<br>DLL을 어느 실행 파일이 로드하는지가 두 보고서에서 다르다. 침해 방식은 ASEC도 취약점·설정·내장 기능 중 무엇인지 모른다고 적었다.

## CyberTissue로 본 것

- **관찰**<br>Huntress가 밝힌 C2 주소가 ASEC IoC 목록에도 있고, 위협 정보 공유 플랫폼에서 이 주소에 두 보고서의 정보가 함께 묶여 있다. 두 보고서가 같은 인프라를 다룬다는 근거다.

- **관찰**<br>C2 세 곳이 모두 같은 미국 VPS 호스팅 사업자 대역에 있다. 운영자가 이 사업자를 쓴다고 볼 수 있다(추론). 과거 DNS 기록의 도메인은 대부분 몇 해 전 것이라 관련성이 낮다.

- **관찰**<br>SHA256 해시 3개는 공개 IoC 피드에 계열 미분류로 올라 있고, ASEC의 MD5 해시와 Wpcdoor는 공개 악성코드 저장소에서 찾지 못했다. 해시보다 행위 기반 조건이 쓸모 있다(추론).

- **관찰**<br>랜섬웨어 유출 사이트, 다크웹 검색, 공개 Telegram 채널에서 이 캠페인을 언급한 글은 찾지 못했다. 이 범위에서 찾지 못했다는 뜻이다.

## 조직이 점검할 것

1. **관리 소프트웨어 목록**<br>CCTV·DVR 관리 프로그램이 깔린 PC를 찾는다. 협력사가 설치한 관제 PC도 포함한다.

2. **파일·레지스트리 흔적**<br>`%APPDATA%\CMS\RemoteSetup\`, `%LOCALAPPDATA%\Microsoft\WpcMon\`, HKCU Run 값 `WpcMon`, 사용자 환경 변수 `WINDIR`·`SystemRoot` 변경을 본다.

3. **프로세스 계보**<br>`CMS.exe` → `rs.win32.exe` → System32 밖 `WpcMon.exe` → 외부 연결을 EDR에서 찾는다.

4. **관제 PC의 외부 연결**<br>관리 PC가 인터넷에 직접 나갈 필요가 있는지 따지고, 보고서의 C2와 대조한다.

5. **계정 정리**<br>감염 의심 PC의 브라우저 저장 계정·세션을 폐기하고 DVR·NVR 계정(기본 admin 포함)을 바꾼다.

## IoC·TTP

- IoC는 Huntress 표(SHA256 3개, C2 1곳)와 ASEC 목록(MD5 5개, C2 3곳)을 쓴다. ASEC는 뮤텍스 `Global\81669d8b1539333e96b84c2e5c4dba5d`와 C&C 패킷 시그니처 `WPCF`도 밝혔다.
- T1195.002 공급망 침해, T1574.002 DLL 사이드로딩, T1036.005 위장, T1547.001 Run 키, T1219 원격 접근(HVNC), T1555.003 브라우저 자격 증명

## 출처

- Huntress, Who Watches the Watchers? Camera Management Software Compromise Leads to Malware Deployment (2026-10-27)
- ASEC, Analysis of Wpcdoor Attack Cases Spread via Korea-Based DVR Management Software (2026-11-06)
- Help Net Security, Compromised camera management software gives attackers a way into corporate networks (2026-10-28)
- AlienVault OTX, Camera Management Software Compromise 펄스

---
이 글은 CyberTissue가 공개 정보만으로 자동 조사한 결과를 사람이 검토해 올린 것입니다. 추적기·게시글의 내용은 주장이며 확정된 사실이 아닙니다. 조사 방법과 도구: https://github.com/jsik22/cybertissue
