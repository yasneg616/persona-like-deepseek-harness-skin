<div align="center">

# Persona Skin for DeepSeek Harness

**세 가지 시각적 세계, 하나의 DeepSeek Harness**

[English](README.md) · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어**

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=D81735)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/persona-like-deepseek-harness-skin?style=flat-square&color=111111)](https://github.com/yasneg616/persona-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-D81735?style=flat-square)](LICENSE)

[**다운로드 v2.1.9**](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases/download/v2.1.9/dsh-calling-card-skin-2.1.9.tgz) · [릴리스](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases) · [문제 신고](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues)

</div>

DeepSeek Harness 데스크톱 및 웹 클라이언트를 위한 독립 UI 스킨입니다. P3 Reload, P4 Golden, P5 Calling Card를 전환할 수 있으며 호스트의 세션, 스트리밍 응답, Markdown, 입력창은 그대로 유지됩니다.

![세 가지 스킨 반복 데모](media/three-skins.gif)

> 데모는 예시 세션을 사용한 프리뷰 환경에서 촬영되었으며 실제 계정이 아닙니다.

v2.1.9 DSH 0.4.1-alpha.2와 펼칠 수 있는 입력창을 지원합니다. 긴 메시지도 글자가 종이를 벗어나지 않으며, 메시지가 너무 일찍 줄바꿈되지 않습니다.

## 주요 특징

### P3 Reload — 한밤의 열차

수면 아래 로열 블루의 야간 열차로 들어갑니다. 작업 공간이 정거장이 되고 LED 표지판, 청록색 경계선과 떠 있는 소형 캡슐 플레이어가 읽기 영역을 방해하지 않고 화면을 꾸밉니다.

![P3 Reload — 한밤의 열차](media/p3-reload.gif)

### P4 Golden — 심야 TV

three.js로 만든 실제 3D 방, 비 내리는 창, 로우폴리 가구와 선명한 TV 속 대화. 뒤로 물러나 방을 보거나 세션마다 TV 한 대가 있는 TV 타워로 이동할 수 있습니다. 모션 감소 설정 또는 WebGL 미지원 시 2D 화면으로 전환됩니다.

![P4 Golden — 심야 TV](media/p4-golden.gif)

### P5 Calling Card — 종이 오려낸 예고장

빨강·검정·흰색의 종이 콜라주, 사선 내비게이션, 컷인 전환, 선택 가능한 콜라주 글자 및 접이식 티켓 사이드바.

![P5 Calling Card — 종이 오려낸 예고장](media/p5-calling-card.gif)

- **호스트 컨트롤 유지:** 기존 세션, 응답, 입력창과 메뉴를 꾸미며 모델 요청을 보내지 않습니다.
- **오리지널 아트:** 스킨을 위해 직접 제작한 그림으로, 게임 원본 이미지나 캐릭터를 사용하지 않습니다.
- **성능과 접근성:** 자동 모션은 필요 시 배경 업데이트를 30/20 fps로 낮춥니다. Full, Smooth 모드와 모션 감소 설정을 지원합니다.
- **개인정보 보호:** P4 TV는 사이드바에 표시된 세션 제목과 시간, 전송 상태 및 스크롤 높이만 사용하며 대화 내용은 읽지 않습니다.

## 빠른 시작

1. `.tgz` 패키지를 다운로드하고 설치된 Harness에 포함된 `dsh` CLI를 사용합니다. 아래 호환 버전을 확인하세요.
2. 스킨 중복을 피하려면 별도의 Web 프로필을 사용합니다. 패키지 폴더에서 첫 두 명령을 실행하세요. 두 번째 명령은 최초 설치 시에만 실행합니다(업데이트 시에는 기존 프로필을 대체하므로 생략).

```powershell
dsh --version
dsh --profile calling-card --from-default-profile web --dump-config
```

3. 대상 프로필을 종료한 뒤 아래 명령으로 패키지를 추가하고 설정을 확인한 후 실행합니다.

```powershell
dsh plugin --profile calling-card add .\dsh-calling-card-skin-2.1.9.tgz
dsh --profile calling-card --dump-config
dsh --profile calling-card
```

4. 필요한 경우 `dsh`가 출력한 전체 로컬 URL을 열고 **설정 → 일반 → 모양 → 스킨**에서 선택합니다. 선택은 현재 프로필에 저장되며 기본값은 P5입니다.

대상 프로필을 종료한 뒤 제거하고 다시 시작하세요. 플러그인 화면에서 비활성화할 때도 페이지 새로 고침이 아닌 전체 프로세스 재시작이 필요합니다.

```powershell
dsh plugin --profile calling-card remove dsh-calling-card-skin
```

## 호환성

선언된 지원 범위는 아래와 같습니다. 0.3.0-rc.1, rc.2, rc.4, 0.4.0-alpha.1, 0.4.0-rc.1, 0.4.0-rc.2, 0.4.1-alpha.1 및 0.4.1-alpha.2의 검증 기록이 있지만, 정식 0.3.0은 당시 호환성만 선언되었고 실제 환경에서 검증하지 않았습니다. 창 제어는 호스트 인터페이스에 따라 달라집니다. 버전 제한을 해제하기 전에 호환성 문서를 참고하세요.

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 문서 및 개발

- [Compatibility / 兼容性](docs/COMPATIBILITY.md)
- 전체 프로젝트 이력: [English](README.history.en.md) · [简体中文](README.history.zh.md)
- [릴리스](https://github.com/yasneg616/persona-like-deepseek-harness-skin/releases)

개발에는 Node.js 22 이상이 필요합니다. 로컬 프리뷰는 데모 환경이며 실제 Harness에 연결되지 않습니다.

```sh
npm install
npm test
npm run preview
```

[Preview](http://127.0.0.1:43123)

## 크레딧 및 라이선스

코드는 MIT 라이선스, 포함된 글꼴은 SIL OFL 1.1(LICENSES 및 NOTICE 참고)입니다. 게임 원본 이미지나 캐릭터는 포함하지 않습니다. [MIT](LICENSE) · [SIL OFL](LICENSES/) · [NOTICE](NOTICE)

독립적인 비공식 팬 제작 스킨으로, DeepSeek 또는 게임 배급사와 관련이 없습니다.

문제가 발생하면 Harness 버전, OS, 재현 방법과 함께 Issue를 등록해 주세요. [Issues](https://github.com/yasneg616/persona-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/persona-like-deepseek-harness-skin/graphs/contributors)

---

[Marathon Skin](https://github.com/yasneg616/marathon-like-deepseek-harness-skin)
