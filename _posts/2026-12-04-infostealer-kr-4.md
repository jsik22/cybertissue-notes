---
layout: post
title: "털린 정보는 어디로 팔려 가나"
date: 2026-12-04
tags: [infostealer, stealer-logs, credential-market, telegram, initial-access]
description: "인포스틸러가 훔친 기록은 며칠, 빠르면 하루 만에 상품이 된다. 만드는 쪽·퍼뜨리는 쪽·사는 쪽으로 나뉜 구조, 로그 상점과 텔레그램 채널, 국내 계정 묶음, 그리고 산 사람이 그것으로 하는 일을 따라간다."
sources:
  - {name: "Microsoft — Lumma Stealer: Breaking down the delivery techniques and capabilities", url: "https://www.microsoft.com/en-us/security/blog/2025/05/21/lumma-stealer-breaking-down-the-delivery-techniques-and-capabilities-of-a-prolific-infostealer/"}
  - {name: "SpyCloud — Behind the Scenes Research of a Successful Malware Traffer Team", url: "https://spycloud.com/blog/behind-the-scenes-of-a-successful-malware-traffer-team/"}
  - {name: "Trend Micro — From Stealers to Systems: The New Model of Credential Theft", url: "https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/from-stealers-to-systems-the-new-model-of-credential-theft"}
  - {name: "Flare — Stealer Logs and Corporate Access", url: "https://flare.io/learn/resources/stealer-logs-and-corporate-access"}
  - {name: "Lunar — SeverVault unmasked: the AI log marketplace is selling Russian Market's logs", url: "https://lunarcyber.com/blog/severvault-unmasked-the-ai-log-marketplace-is-selling-russian-markets-logs/"}
  - {name: "보안뉴스 — AI가 피해자 신상까지 요약... '맞춤형 해킹 타깃' 파는 신종 범죄 장터 등장", url: "https://www.boannews.com/news/articleView.html?idxno=147319"}
  - {name: "U.S. Department of Justice — Criminal Marketplace Disrupted in International Cyber Operation", url: "https://www.justice.gov/opa/pr/criminal-marketplace-disrupted-international-cyber-operation"}
  - {name: "Troy Hunt — Processing 23 Billion Rows of ALIEN TXTBASE Stealer Logs", url: "https://www.troyhunt.com/processing-23-billion-rows-of-alien-txtbase-stealer-logs/"}
  - {name: "데일리시큐 — '160억 건 로그인 정보 유출'은 과장…인포스틸러 로그 재조합", url: "https://www.dailysecu.com/news/articleView.html?idxno=167202"}
  - {name: "보안뉴스 — 신원 미상 해킹그룹, 대민 서비스 계정 1만 3,000여개 다크웹에 유출", url: "https://m.boannews.com/html/detail.html?idx=126453"}
  - {name: "AhnLab — 인포스틸러 공격자는 어떻게 수익을 얻을까?", url: "https://www.ahnlab.com/kr/site/securityinfo/secunews/secuNewsView.do?seq=32889"}
  - {name: "Daily Security Review — Group-IB Exposes Five Brokers Fabricating Breach Alerts From Old Leaks", url: "https://dailysecurityreview.com/cyber-security/group-ib-exposes-five-brokers-fabricating-breach-alerts-from-old-leaks/"}
  - {name: "디지털데일리 — 'K-방산 기밀보고서 팝니다'…다크웹 뒤덮은 허위 주장글", url: "https://www.ddaily.co.kr/page/view/2026063009291117114"}
  - {name: "진일보(연합뉴스) — 카카오페이 4,319만 건 판매 글 허위 판정", url: "https://www.jnilbo.com/news/articleView.html?idxno=90000085875"}
  - {name: "Google Cloud(Mandiant) — UNC5537 Targets Snowflake Customer Instances for Data Theft and Extortion", url: "https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion"}
  - {name: "Eurojust — Operation Endgame continues: international coalition takes malware offline", url: "https://www.eurojust.europa.eu/news/operation-endgame-continues-international-coalition-takes-malware-offline"}
kind: series
series: "인포스틸러 생태계"
part: 4
excerpt: "인포스틸러가 훔친 기록은 며칠, 빠르면 하루 만에 상품이 된다. 만드는 쪽·퍼뜨리는 쪽·사는 쪽으로 나뉜 구조, 로그 상점과 텔레그램 채널, 국내 계정 묶음, 그리고 산 사람이 그것으로 하는 일을 따라간다."
updated: 2026-12-04 18:15:31 +0900
note_kind: "주제"
---

3편 끝에서 본 로그 한 묶음, 곧 PC 한 대에서 훔친 비밀번호·쿠키·지갑·문서가 든 폴더는 훔친 사람 손에 오래 머물지 않는다. 며칠, 빠르면 하루 안에 상품 목록에 올라가 값이 매겨지고, 여러 사람에게 팔리고, 다른 묶음과 섞여 다시 돈다. 이번 편은 그 길을 따라간다.

![왼쪽 컨베이어 위의 봉인된 로그 상자 하나가 빨간 화살표를 따라 세 갈래로 나뉜다. 위 갈래는 가격표 달린 같은 상자가 칸칸이 놓인 가게 진열대로, 가운데 갈래는 말풍선 모양 채널 안에서 같은 상자가 여러 개로 복사돼 줄지어 선 곳으로, 아래 갈래는 상자를 열어 줄무늬 종이 띠(계정 목록)를 길게 뽑아내는 작업대로 간다. 세 갈래 끝에서 회색 손이 상자와 종이 띠를 집어 간다](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/1-hero.png)

## 만드는 쪽, 퍼뜨리는 쪽, 사는 쪽

인포스틸러 시장은 한 사람이 다 하는 일이 아니다. 크게 세 갈래로 나뉜다.

- **만드는 쪽**<br>악성코드 개발자는 프로그램을 파는 대신 서비스로 빌려준다. Microsoft는 Lumma 스틸러를 이런 서비스형 상품으로 설명했다. 구매자는 판매자가 운영하는 관리 화면에 들어가 악성코드 파일을 만들고, 감염 PC와 통신하는 서버와 훔친 정보를 그 화면에서 관리한다. 탐지를 피하는 변형도 판매자가 계속 바꿔 준다.

- **퍼뜨리는 쪽**<br>감염을 일으키는 일은 '트래퍼'라고 부르는 유포 조직이 맡는다. SpyCloud가 들여다본 한 팀은 관리자 하나와 작업자 넷으로 움직였다. 관리자가 악성코드 빌드와 탐지를 피하게 감싸는 도구, 작업 안내서를 나눠 주면, 작업자는 2편에서 본 크랙·가짜 설치 파일·영상 설명란 같은 미끼를 뿌려 감염시킨다. 설치 한 건에 0.8달러 넘게 쳐준 적이 있는 유포 대행 조직도 나왔다. Trend Micro는 2025년부터 랜섬웨어 조직처럼 수익을 나누는 제휴 방식이 퍼졌고, 제휴자 몫이 70~80%까지 간다고 봤다.

- **사는 쪽**<br>로그를 사는 사람은 목적이 제각각이다. 남의 계정으로 물건을 사거나 돈을 빼는 사기범, 계정을 되파는 중개인, 기업 내부로 들어갈 길을 찾아 랜섬웨어 조직에 넘기는 '초기 침투 중개인'이 함께 시장에 있다.

![왼쪽에서 오른쪽으로 이어지는 흐름 그림. 작업실 책상에서 후드를 쓴 개발자가 악성코드 상자를 리본 달린 선물처럼 포장해 내보내면, 작업자 셋이 그 상자를 게임 패드, 내려받기 버튼, 영상 화면 같은 미끼 속에 숨긴다. 미끼에 걸린 모니터마다 벌레가 뜨고 빨간 로그 상자가 튀어나와 오른쪽 가게 진열대로 모이고, 가게 위 말풍선 채널로도 퍼진다. 그 끝에서 구매자 셋이 각각 신용카드, 열쇠 꾸러미, 회사 건물 쪽으로 걸어간다. 빨간색은 로그와 흐름 화살표에만 쓰였다](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/2-chain.png)

이렇게 나뉘어 있어서 한 군데가 막혀도 나머지는 계속 돈다. 개발자가 사라지면 유포 조직은 다른 악성코드로 갈아타고, 상점 하나가 닫히면 판매자는 다른 상점에 같은 로그를 올린다.

## 로그 한 건은 얼마인가

로그는 크게 두 방식으로 팔린다. 하나는 한 건씩 골라 사는 상점이다. 국가·도시·인터넷 업체, 들어 있는 사이트, 악성코드 종류로 걸러 보고, 마음에 드는 PC 기록을 장바구니에 담는다.

이런 상점의 원형은 2023년 4월 미국 FBI와 각국 경찰이 문을 닫게 한 제네시스 마켓(Genesis Market)이다. 미국 법무부는 이곳이 2018년부터 PC 150만 대 넘는 곳에서 훔친 8천만 개 넘는 계정 정보를 팔았다고 밝혔다. 문 닫힌 뒤에도 같은 방식의 상점은 남았고, 최근에는 기능이 더 붙었다.

- **가격 수준**<br>공개 보고서를 보면 일반 소비자용 앱 로그는 10~15달러 선이다(Flare). 2026년 11월 Lunar가 비교한 두 상점은 같은 로그 1,400만 건 남짓을 걸어 두고, 한쪽은 가격 필터가 4달러부터, 다른 쪽은 가장 싼 기록이 0.5달러였다. 회사 시스템이나 금융 서비스 접속 정보가 든 기록은 더 비싸다.

- **AI가 붙인 소개서**<br>Hudson Rock이 2026년 11월 찾은 장터는 기록마다 PC 주인이 어떤 사람으로 보이는지, 어디서 일하는지, 어떤 계정이 쓸 만한지를 AI로 정리해 붙인다. 구매자가 '의료기관 원격 접속'처럼 문장으로 찾으면 맞는 기록을 골라 준다. 캐나다 한 안과 접수창구용으로 보이는 PC 기록은 비밀번호 11개와 쿠키 574개가 든 채 10달러에 나왔다. 광고된 기록 일부는 직전 24시간 안에 감염된 PC의 것이었다.

값이 싼 이유는 한 번 팔고 끝나지 않기 때문이다. 같은 기록이 여러 상점과 채널에 동시에 걸리고, 산 사람이 다시 판다.

## 텔레그램 채널은 묶음으로 뿌린다

다른 하나는 메신저 채널이다. 상점이 한 건씩 판다면 채널은 묶음으로 뿌린다. Flare는 채널을 두 층으로 나눴다. 누구나 들어오는 공개 채널은 다달이 막대한 양의 로그를 맛보기로 풀고, 진짜 장사는 초대받아야 들어가는 비공개 채널에서 한다. 비공개 채널은 한 달에 수백 달러를 받고 수십 명 안팎만 들인다. Flare가 표본 로그에서 찾은 구글 클라우드 접속 정보는 75% 남짓이 텔레그램에서 나왔다.

채널 하나에서 나오는 양도 크다. 보안 연구자 Troy Hunt는 2025년 2월 텔레그램 채널 한 곳에 쌓인 로그 1.5TB를 정리했다. 230억 줄이었고, 겹치는 것을 빼니 고유 이메일 주소가 2억 8,400만 개였다. 한 줄은 '로그인한 사이트 주소, 아이디, 비밀번호'를 이어 붙인 모양이다. PC 한 대의 폴더가 이렇게 한 줄 한 줄로 풀려서, 사이트별로 골라 쓰기 좋은 목록이 된다.

풀린 줄은 다시 섞인다. 2025년 6월 '로그인 정보 160억 건 유출'이 크게 보도됐지만, 새로 해킹된 것이 아니라 오래 돈 인포스틸러 로그와 옛 유출을 합친 데이터로 분석됐다. 숫자가 크다고 새 피해가 그만큼 생긴 것은 아니고, 반대로 오래된 줄이라고 쓸모가 없는 것도 아니다. 비밀번호를 그대로 쓰는 계정이 남아 있기 때문이다.

## 실제로 도는 파일은 이렇게 생겼다

2024년 11월에 확인된 한 텔레그램 로그 채널의 공유 자료에서 두 가지를 골라, 사람을 알아볼 수 있는 부분을 모두 가려 다시 그렸다. 하나는 계정 줄만 모은 텍스트 파일이고, 다른 하나는 감염 PC에서 빼낸 로그 묶음이다.

![텍스트 편집기 창 하나. 파일 이름은 'KR LINES - ULP.txt'. 맨 위 11줄은 별표 테두리 안에 채널 이름을 그린 아스키 아트와 'Telegram:' 초대 주소가 든 광고 배너인데, 아스키 아트와 주소는 띠로 가렸다. 그 아래 계정 줄 13개는 'https://' 또는 'http://'와 '.co.kr'·'.go.kr'·'.kr' 같은 주소 끝만 보이고, 사이트 이름·경로·아이디·비밀번호는 같은 길이의 검은 블록이다. 세 줄은 아이디 자리에 'UNKNOWN'이 찍혀 있다](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/5-ulp-file.png)

계정 줄 파일의 앞부분이다. 채널 이름·초대 주소와 사이트 이름·경로·아이디·비밀번호는 모두 가렸다.

- **계정 줄만 모은 파일**<br>파일 이름은 'KR LINES - ULP.txt'로, 한국 사이트 줄만 골라 모았다. 25만 9천여 줄에 .kr 사이트 3만 7천 곳이 들어 있다. 회사(co.kr) 14만 줄, 정부·공공(go.kr) 3만 1천 줄, 대학(ac.kr) 1만 7천 줄, 군(mil.kr) 401줄이다. 한 줄은 '로그인한 사이트 주소:아이디:비밀번호'다. 브라우저에서 아이디를 읽지 못하면 그 자리에 UNKNOWN이 찍힌다(2,584줄). 같은 줄이 3만 5천 번 넘게 겹치는 것은 여러 묶음을 이어 붙였다는 뜻이다. 맨 위에는 채널 광고가 붙어 있다. 무료로 풀어 유료 채널로 끌어들이는 맛보기다.

![파일 목록 창 두 개. 위 창에는 '21 PCS - 11.17.23 - @(가림)'과 '47 PCS - 30.11.23 - @(가림)' 폴더 두 개가 21 items, 47 items로 있다. 아래 창은 그중 PC 한 대에서 빼낸 로그를 연 모습으로, Autofills·Cookies·FileGrabber 폴더와 DomainDetects.txt, ImportantAutofills.txt, InstalledBrowsers.txt, InstalledSoftware.txt, Passwords.txt(12.2kB), ProcessList.txt(22.3kB), Screenshot.jpg(120.9kB), UserInformation.txt 파일이 크기와 함께 나열돼 있다](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/6-pcs-folder-v4.png)

감염 PC에서 빼낸 로그 묶음의 구조다. 폴더·파일 이름과 크기는 원래 그대로이고 채널 이름은 가렸다.

- **PC 한 대에서 빼낸 로그**<br>폴더 이름은 'PC 수 - 날짜 - 채널 이름' 모양이다. '21 PCS'는 PC 21대분이라는 뜻이다. PC에 원래 있던 폴더가 아니라, 악성코드가 PC에서 빼내 정리한 묶음이다. 한 대분을 열면 자동 완성(Autofills), 쿠키(Cookies), 몰래 가져간 파일(FileGrabber), 저장된 비밀번호(Passwords.txt), 실행 중이던 프로그램 목록, 감염 순간의 화면(Screenshot.jpg), 사용자·PC 정보가 나온다. 3편에서 본 '가져가는 것'이 그대로 들어 있다.

## 국내 계정은 어떻게 도나

국내에서도 같은 흐름이 확인됐다. 국가정보원은 2024년 2월, 인포스틸러에 감염돼 다크웹에 유출된 정부 대민 서비스 계정이 1만 3천여 개라고 밝혔다. 웹하드·P2P 사이트와 블로그에 올린 불법 소프트웨어에 인포스틸러를 숨겨 퍼뜨렸고, 빼낸 정보는 다크웹과 텔레그램에서 유통됐다.

CyberTissue가 해킹 포럼의 한국 관련 판매글 제목을 모아 보니, 'South Korea'를 내건 계정 묶음 글이 꾸준히 올라오고 있었다. 이메일과 비밀번호를 한 줄씩 이어 붙인 목록이다.

![2026년 8월부터 11월까지의 가로 날짜축 위에 점 20개가 찍혀 있다. 점 하나가 'South Korea' 계정 묶음 하나이고, 높이는 제목에 적힌 줄 수(1.5만~2.6만 줄)다. 점은 대체로 엿새 간격으로 이어진다. 검은 점은 작성자 A, 빈 점은 작성자 B, 11월 말의 빨간 네모 셋은 같은 묶음이 두 포럼에 다른 이름으로 함께 올라온 것이다. CyberTissue 집계, 제목만 셈](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/3-kr-combos.svg)

- **얼마나 자주**<br>제목에 적힌 날짜로 2026년 8월 1일부터 11월 29일까지 묶음 20개다. 대개 엿새 간격으로 올라왔고, 작성자 세 명이 올렸다. 11월 말 세 묶음은 두 포럼에 다른 이름으로 같은 날 함께 올라왔다.
- **얼마나 많이**<br>한 묶음에 1만 5천~2만 6천 줄, 제목 기준으로 모두 38만 줄쯤이다. 판매자가 적은 숫자라 실제 줄 수와 겹침은 알 수 없다.
- **어디서 왔나**<br>출처를 밝힌 글은 없다. 인포스틸러 로그에서 뽑은 줄일 수도 있고, 옛 유출을 다시 섞은 목록일 수도 있다. 12월 2일에는 국내 가상자산 이용자 계정 3만 8천 건을 판다는 글이 올라왔는데, 이것도 어느 서비스에서 나왔는지 밝히지 않았다.

![해킹 포럼의 'korea' 검색 결과 목록 20줄. 줄마다 'Combo { South Korea }' 또는 '{ South Korea } Email:Pass FRESH'와 날짜, '15 K++'~'26 K++' 같은 줄 수가 제목에 적혀 있다. 오른쪽에는 같은 하위 게시판 이름, 답글 0~5개, 조회 89~2,124회, '4일 전'부터 '4개월 전'까지의 게시 시각이 보인다. 작성자 칸은 회색으로 가렸다](https://cybertissue.ai/assets/2026-12-04-infostealer-kr-4/4-forum-list.png)

해킹 포럼의 검색 결과 화면이다(2026년 12월 4일 10시 15분에 받은 페이지). 작성자 이름은 가렸고, '며칠 전' 표시는 그 시각 기준이다.

이 집계는 제목·작성자·게시 시각만 셌다. 글 본문과 내려받기 파일은 열지 않았다. 그래서 목록이 진짜인지, 국내 어느 서비스 계정인지는 확인하지 못했다. 다만 한국을 따로 내건 목록이 이 정도 주기로 나온다는 것은 국내 계정만 골라 찾는 수요가 있다는 뜻이다.

## 판매글은 반쯤 걸러 들어야 한다

판매글이 모두 진짜는 아니다. 파는 쪽에 중요한 것은 사게 만드는 일이라, 옛 자료를 새것처럼 섞고, 큰 사고가 알려진 직후 그 이름을 달아 올린다. CyberTissue가 따라간 국내 사례에서도 세 가지 수법이 보였다.

- **옛 DB를 새 이름으로**<br>국내 한 운동 앱 이용자 정보 400만 건을 판다는 글이 8월에 올라왔다. 11월에는 다른 작성자가 같은 열 구성의 자료를 3,450만 건이라며 다시 올렸는데, 본문 샘플의 기록은 2016년 것이었다. Group-IB는 2026년 5월, 브로커 다섯 곳이 과거 유출 세 건을 다시 조합해 매달 가짜 기업 침해 광고를 500~1,000건씩 낸다고 밝혔다. 값은 진짜인데 출처만 바꾸거나, 진짜 자료에 지어낸 열을 섞는다.

- **사고 소식에 맞춰**<br>한국전력이 11월 22일 한전ON 65만여 명, 전자조달시스템 87만여 명분의 유출을 발표하자, 다음 날 도박·대출 DB를 팔던 한 텔레그램 채널에 '한전 DB'를 판다는 공지가 올라왔다. 판매자가 내건 1,048,576건은 엑셀 한 시트에 들어가는 최대 행 수였고, 나열한 항목은 대출 DB에 흔한 구성이었다. 한전은 샘플이 이번 유출분이 맞다고 밝혔다. 그러나 샘플 속 사람이 이번 유출 대상에 들어 있다는 것과 그 자료가 이번 사건에서 나왔다는 것은 다른 이야기다. 한전ON 계정은 이미 시장에 돌고 있었다. CyberTissue가 본 인포스틸러 집계에서 한전 도메인에 로그인 정보가 남은 감염 PC가 약 9,000대였고, 저장된 로그인 주소 상위가 한전ON이었다. 이미 퍼져 있던 정보가 우연히 이번 유출 대상과 겹쳤을 수 있다. 같은 날 다크웹 포럼에도 전기요금 고객 데이터 2,653만 행을 판다는 글이 붙었는데, 발표보다 행 수가 40배 많았고 발표의 핵심 항목인 주민번호·계좌·카드번호 열은 없었다([노트](https://cybertissue.ai/2026/11/23/kepco-breach/), [후속 노트](https://cybertissue.ai/2026/11/27/kepco-telegram-db-resale/)).

- **이름값으로 부르는 값**<br>카카오페이 이용자 4,319만 건을 500달러에 판다는 글은 카카오페이가 실제 데이터와 대조해 존재하지 않는 정보라고 밝혔다. 샘플에는 국내에서 쓰지 않는 도시명과 우편번호가 들어 있었다. 같은 작성자 이름으로 열흘 뒤 다른 대형 국내 플랫폼 판매글이 올라왔다([노트](https://cybertissue.ai/2026/12/04/kr-platform-sale-claims/)).

정리하면, 판매글에 실제 사람의 정보가 들어 있고 피해 기업이 맞다고 해도, 그 자료가 그 사건에서 나왔다는 보장은 없다. 인포스틸러 로그와 옛 유출에서 나온 정보가 사고가 터질 때마다 그 이름으로 다시 포장돼 상품이 된다. 회사 서버가 아니라 이용자 PC에서 새어 나간 정보인데, 사건 이름을 붙이면 회사에서 샌 것처럼 보인다.

그렇다고 피해가 없는 것은 아니다. 진짜 개인정보가 사건 이름을 달고 돌면, 그 이름을 댄 사칭 문자와 대출 권유 전화가 뒤따른다.

## 산 사람은 무엇을 하나

로그와 계정 목록을 산 사람이 하는 일은 대체로 세 가지다.

- **계정을 바로 쓴다**<br>쿠키로 로그인 상태를 옮겨 2단계 인증을 건너뛰고(3편), 쇼핑·게임·SNS 계정을 털거나 되판다. 유튜브 채널을 빼앗아 가짜 코인 방송을 트는 일도 같은 길이다.

- **주인을 협박한다**<br>안랩이 소개한 국내 사례에서는 감염 2주 뒤 피해자에게 메일이 왔다. 제목에 피해자 PC 이름을 넣고, 본문에 빼낸 비밀번호 목록을 붙이고, 감염 당시 찍힌 화면(포털에서 기사를 읽던 화면)까지 첨부했다. 48시간 안에 비트코인 1,200달러를 보내라는 요구였다. 인포스틸러 대부분은 감염 순간의 화면도 찍어 간다.

- **회사 안으로 들어간다**<br>가장 큰 피해는 회사 계정에서 나온다. 2024년 클라우드 데이터 서비스 Snowflake의 고객사들이 줄줄이 데이터를 빼앗기고 협박받은 사건을 조사한 Mandiant는, 대응한 사고가 모두 이미 털린 고객 계정에서 시작됐고 대부분이 인포스틸러에서 나왔다고 밝혔다. 쓰인 계정의 79.7%는 예전에 이미 노출된 것이었고, 가장 오래된 감염은 2020년 11월이었다. 2단계 인증이 꺼져 있어 아이디와 비밀번호만으로 들어갔다. 몇 년 전 직원 PC 한 대에서 털린 비밀번호를 아무도 바꾸지 않은 결과다.

## 단속해도 시장은 이어진다

수사기관은 상점과 악성코드를 잇달아 끊었다. 2023년 제네시스 마켓에 이어, 각국 경찰이 함께하는 '엔드게임 작전'은 2026년 6월 15~19일 StealC·Amadey 같은 악성코드의 서버 326대와 도메인 142개를 끊고 탈취 정보 2,700만 건을 되찾았다. 그런데 2026년 11월 Lunar가 찾은 새 상점은 기존 상점과 같은 로그를 다른 간판으로 팔고 있었다. 단속이 시장을 어떻게 흔들고 시장이 어떻게 다시 짜이는지는 5편에서 다룬다.

## 예방과 대응

내 정보가 팔렸는지는 직접 확인하기 어렵다. 그러니 이미 팔렸다고 가정하고 쓸모를 없애는 쪽이 낫다. 사이트마다 다른 비밀번호를 쓰면 한 줄이 새어도 그 사이트에서 끝난다. 2단계 인증을 켜 두고, 감염이 의심되면 깨끗한 기기에서 비밀번호를 바꾼 뒤 '모든 기기에서 로그아웃'으로 세션을 끊는다. 회사는 직원 계정이 로그에 나왔는지 감시하고, 나왔으면 비밀번호 교체와 세션 종료를 함께 한다. Snowflake 사건처럼 몇 년 묵은 비밀번호가 문을 연다.

## 출처

- Microsoft, Lumma 스틸러 분석(2025-05): https://www.microsoft.com/en-us/security/blog/2025/05/21/lumma-stealer-breaking-down-the-delivery-techniques-and-capabilities-of-a-prolific-infostealer/
- SpyCloud, 트래퍼 팀 내부 조사(2024-01): https://spycloud.com/blog/behind-the-scenes-of-a-successful-malware-traffer-team/
- Trend Micro, 인포스틸러 제휴 모델: https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/from-stealers-to-systems-the-new-model-of-credential-theft
- Flare, 인포스틸러 로그와 기업 접속 정보(2023-07): https://flare.io/learn/resources/stealer-logs-and-corporate-access
- Lunar, 로그 상점 비교(2026-11): https://lunarcyber.com/blog/severvault-unmasked-the-ai-log-marketplace-is-selling-russian-markets-logs/
- 보안뉴스, AI 소개서를 붙인 로그 장터(2026-11-17): https://www.boannews.com/news/articleView.html?idxno=147319
- 미국 법무부, 제네시스 마켓 단속(2023-04): https://www.justice.gov/opa/pr/criminal-marketplace-disrupted-international-cyber-operation
- Troy Hunt, 텔레그램 채널 로그 230억 줄 정리(2025-02): https://www.troyhunt.com/processing-23-billion-rows-of-alien-txtbase-stealer-logs/
- 데일리시큐, '160억 건 유출'은 로그 재조합(2025-06-23): https://www.dailysecu.com/news/articleView.html?idxno=167202
- 보안뉴스, 국정원 대민 서비스 계정 유출 발표(2024-02-05): https://m.boannews.com/html/detail.html?idx=126453
- AhnLab, 인포스틸러 공격자의 수익 방식: https://www.ahnlab.com/kr/site/securityinfo/secunews/secuNewsView.do?seq=32889
- Daily Security Review, Group-IB 가짜 침해 광고 브로커 발표(2026-05-22): https://dailysecurityreview.com/cyber-security/group-ib-exposes-five-brokers-fabricating-breach-alerts-from-old-leaks/
- 디지털데일리, 다크웹 허위 주장글과 SK텔레콤 판매글 허위 확인(2026-06-30): https://www.ddaily.co.kr/page/view/2026063009291117114
- 진일보(연합뉴스), 카카오페이 판매 글 허위 판정(2026-11): https://www.jnilbo.com/news/articleView.html?idxno=90000085875
- Mandiant, Snowflake 고객 대상 데이터 탈취·협박(2024-06): https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion
- Eurojust, 엔드게임 작전 2026년 6월 단계: https://www.eurojust.europa.eu/news/operation-endgame-continues-international-coalition-takes-malware-offline

---
이 글은 공개 자료와 CyberTissue 조사를 사람이 정리한 연재입니다. 조사 방법과 도구: https://github.com/jsik22/cybertissue
