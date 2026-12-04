---
layout: post
title: "국내 기업 Confluence 위키 전체 덤프·AWS 키 게시 주장"
date: 2026-12-04
tags: [confluence, cve-2026-90436, apache-axis, data-leak, cloud-keys]
description: "Confluence Data Center 원격 API의 Apache Axis 1.x 취약점을 썼다는 국내 기업 위키 덤프·AWS 키 게시 주장을 공개 정보로 살피고 점검 항목을 정리했다."
sources:
  - {name: "Rapid7 — Detected Exploitation of CVE-2026-90436 against Atlassian Confluence Data Center", url: "https://rapid7.com/blog/post/etr-rapid7-detected-exploitation-of-cve-2026-90436-against-atlassian-confluence-data-center-n-able-n-central-also-exploited"}
  - {name: "Atlassian CONFSERVER-104610 — Remote Code Execution in Confluence Data Center", url: "https://jira.atlassian.com/browse/CONFSERVER-104610"}
  - {name: "CVE.org — CVE-2026-90436", url: "https://www.cve.org/CVERecord?id=CVE-2026-90436"}
excerpt: "Confluence Data Center 원격 API의 Apache Axis 1.x 취약점을 썼다는 국내 기업 위키 덤프·AWS 키 게시 주장을 공개 정보로 살피고 점검 항목을 정리했다."
updated: 2026-12-04 15:45:32 +0900
note_kind: "사건"
---

## 무슨 일인가

11월 25일과 26일, 다크웹 포럼 두 곳에 국내 한 기업의 Confluence Data Center 위키를 통째로 덤프했다는 글이 올라왔다. 게시자는 위키 3만5천여 쪽과 AWS 키 쌍을 확보했고 덤프를 무료로 풀었다고 주장한다. 침입 경로로는 CVE-2026-90436을 든다. Apache Axis 1.x의 인증 전 원격 코드 실행 취약점으로, Confluence에서는 원격 API(XML-RPC·SOAP)를 켠 서버가 영향을 받는다. Atlassian은 11월 10일 수정 버전을 냈고, Rapid7은 11월 13일부터 실제 악용을 관측했다.

## 공개된 근거

- **Atlassian(CONFSERVER-104610)**: 2.0.0~9.2.27이 영향 범위이고 9.2.28에서 고쳤다. 조건은 "Remote API (XML-RPC & SOAP)" 설정이 켜진 경우다. 3.0부터 새로 설치하면 기본으로 꺼져 있고, 10.0에서는 기능이 빠졌다.
- **CVE 레코드**: Axis 1.x가 SOAP fault의 클래스 이름을 검증 없이 불러 생기는 문제다(CWE-470). Axis 1.x는 지원이 끝나 수정 릴리스가 없다. 11월 18일 미국 CISA의 악용 확인 목록(KEV)에 올랐다.
- **Rapid7**: 침투 3분 만에 Confluence 자체 DB 자격 증명으로 페이지 본문과 첨부를 뒤졌다. 4시간 뒤에는 탈취한 서비스 계정으로 클라우드 데이터 웨어하우스를, 12시간 뒤에는 Microsoft 365를 열었다. 공격 모듈과 스캔 템플릿도 이미 공개돼 있다.

## CyberTissue로 본 것

- 관찰: 같은 게시자가 같은 시간대에 다른 나라 조직의 Confluence 덤프 세 건도 올렸고, 네 건 모두 같은 CVE를 경로로 든다.
- 추론: 원격 API가 켜진 서버를 넓게 훑어 들어간 기회주의 공격일 수 있다. 위키 전체와 클라우드 키를 가져갔다는 주장도 Rapid7이 관측한 침투 흐름과 맞는다.
- 불확실: 대상 기업과 피해 사실은 공개 보도나 회사 발표로 확인되지 않았다. 게시글에 국내 가상자산 거래소 이름이 함께 나오지만 관계를 뒷받침하는 공개 자료는 찾지 못했다.
- 랜섬웨어 유출 사이트 추적기, 공개 Telegram 채널, 다크웹 검색에서 같은 자료의 다른 유통은 보이지 않았다. 이 범위에서 찾지 못했다는 뜻이지 유통이 없다는 뜻은 아니다.

![다크웹 포럼 검색 결과 가운데 이 덤프 글 한 줄. 제목은 '[가림] 가림 (가림, Korea) — 35,652 pages, AWS key pairs', 미리보기는 'Confluence', '2026-11-23 · read-only · full dump', 'Country · South Korea Engine · Confluence Data Center, PostgreSQL'. 게시판은 Databases, 답글 12, 조회 2,322, 게시 시각은 포럼 표시로 26-11-26 오후 10:16. 회사·거래소 이름과 작성자 칸은 회색으로 가렸다](https://cybertissue.ai/assets/2026-12-04-bitneer-confluence-leak/1-forum-post.png)

다크웹 포럼 검색 결과에서 이 글 줄만 잘랐다(2026년 12월 4일 10시 15분에 받은 페이지). 회사·거래소 이름과 작성자는 가렸고, 게시 시각은 포럼에 표시된 그대로다.

## 조직이 점검할 것

1. Confluence Data Center 버전이 9.2.28 미만인지, 원격 API가 켜져 있는지 확인한다. 당장 올리지 못하면 원격 API부터 끈다.
2. 11월 중순 이후 웹 로그에서 SOAP 경로로 들어온 인증 없는 POST와 HTTP 500 응답을 찾는다. Confluence 계정의 Java 프로세스가 셸이나 curl을 띄운 기록도 본다.
3. 위키 본문과 첨부에 적힌 클라우드 액세스 키·DB 계정을 찾아 폐기하고 교체한다. 클라우드 감사 로그에서 그 키의 호출 이력을 확인한다.
4. Confluence DB 계정, Crowd 등 연동 서비스 계정의 비밀번호를 바꾼다.
5. 협력사가 운영하는 위키·이슈 관리 도구도 공급망 자산으로 목록에 넣고 같은 점검을 요청한다.

## IoC·TTP

- 요청 경로: `/plugins/servlet/soap-axis1/confluenceservice-v2`(Rapid7)
- 명령 배포·확인에 쓰인 공용 서비스: Cloudflare 임시 터널, webhook.site, Pinggy(Rapid7, 공용 서비스라 단독 차단 지표로는 약하다)
- TTP(MITRE ATT&CK): T1190 공개 애플리케이션 악용, T1213.001 Confluence 자료 수집, T1552.001 파일 속 자격 증명, T1078.004 클라우드 계정 사용

## 출처

- [Rapid7 — Detected Exploitation of CVE-2026-90436 against Atlassian Confluence Data Center](https://rapid7.com/blog/post/etr-rapid7-detected-exploitation-of-cve-2026-90436-against-atlassian-confluence-data-center-n-able-n-central-also-exploited)
- [Atlassian CONFSERVER-104610 — Remote Code Execution in Confluence Data Center](https://jira.atlassian.com/browse/CONFSERVER-104610)
- [CVE.org — CVE-2026-90436](https://www.cve.org/CVERecord?id=CVE-2026-90436)

---
이 글은 CyberTissue가 공개 정보만으로 자동 조사한 결과를 사람이 검토해 올린 것입니다. 추적기·게시글의 내용은 주장이며 확정된 사실이 아닙니다. 조사 방법과 도구: https://github.com/jsik22/cybertissue
