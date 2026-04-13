/**
 * Hero (#sec-0) — 이미지·타이포는 여기만 수정하면 됩니다.
 *
 * 캐릭터 이미지 (권장)
 * - `public/` 기준 URL: 아래 `HERO_CHARACTER_SRC`에 `/img/hero/파일명.png` 형태로 적습니다.
 * - 예: 프로젝트 루트에 `public/img/hero/character1.png` 두면 → `'/img/hero/character1.png'`
 *
 * 번들에 넣고 싶다면(빌드 시 해시)
 * - `src/img/hero/character1.png` 를 추가한 뒤 HeroSection에서 import 후 `src={imported}` 로 바꿉니다.
 */

/** 브라우저가 요청하는 경로 = `public` 폴더 기준 */
export const HERO_CHARACTER_SRC = '/img/hero/character.png'

/** 캐릭터 크기·크롭은 `HeroSection` 내 `.hero__character` CSS 변수로 조절 */
export const HERO_CHARACTER_SCALE = 1

/** 메인 이름(이수림 입니다.) — 크기만 올리고 싶으면 숫자만 조정 */
export const HERO_NAME_FONT_SIZE = 'clamp(46px, 5.5vw, 58px)'

/** Hero 하단 스크롤 안내 문구 */
export const HERO_SCROLL_HINT = '아래로 스크롤'
