# Masthead

A magazine-style Jekyll theme with a file-explorer sidebar and open-post tabs.

> **Based on Chirpy.** Masthead is a modified version of [Chirpy (jekyll-theme-chirpy)](https://github.com/cotes2020/jekyll-theme-chirpy) 7.2.4 by Cotes Chung, used under the MIT License. It is not an official Chirpy release, and it is not endorsed or supported by the original author. Please report problems with Masthead [here](https://github.com/leekh4232/jekyll-theme-masthead/issues), not to Chirpy.

[한국어 안내](#한국어)

![Front page of Masthead with a large lead story and cards below it](docs/screenshots/home-light.png)

| Post, light | Post, dark | Mobile |
| :-: | :-: | :-: |
| ![Post in light mode](docs/screenshots/post-light.png) | ![Post in dark mode](docs/screenshots/post-dark.png) | ![Post on a phone](docs/screenshots/post-mobile.png) |

## What is different from Chirpy

- **Front page**: one large lead story, then cards. Category, tag and search results use the same magazine look.
- **Post header**: the cover image fills the header and the title sits on it. Posts without an image get a plain cover.
- **Sidebar**: categories unfold in place, and the posts next to the current one are listed like files in a folder.
- **Tabs**: on wide screens, opened posts stay as tabs and remember the reading position.
- **Right column**: the table of contents is docked to the edge of the window.
- **Typography and colors**: Noto Sans KR, an indigo palette for light and dark mode, and code blocks that stay dark in both.

Everything else, such as languages, comments, analytics, PWA, math and diagrams, works as in Chirpy 7.2.4. The [Chirpy wiki](https://github.com/cotes2020/jekyll-theme-chirpy/wiki) explains those settings.

## Getting started

You need Ruby 3.1 or later (3.x) with [Bundler](https://bundler.io), and Git. Node.js is not required.

1. Click **Use this template** on GitHub to create your own repository, then clone it.

   ```bash
   git clone https://github.com/USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

2. Install the dependencies and start the site.

   ```bash
   bundle install
   bundle exec jekyll serve
   ```

3. Open <http://127.0.0.1:4000>.

## Make it yours

1. Edit `title`, `tagline`, `lang`, `timezone`, `github`, `twitter` and `social` in `_config.yml`.
2. Replace `assets/img/avatar.png` and the files in `assets/img/favicons`.
3. Choose the sidebar links in `_data/contact.yml` and write `_tabs/about.md`.
4. Delete the sample posts in `_posts` and the pictures in `assets/img/covers`, then add your own posts.

Analytics and comments are off. Fill in an ID under `analytics`, or a `provider` and its options under `comments`, to turn them on.

## Deploy to GitHub Pages

1. In your repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`, or run **Build and Deploy** from the **Actions** tab.

The workflow takes the site address from the Pages settings, so `url` and `baseurl` can stay empty. In a private repository it only builds and tests the site and does not deploy.

## Changing styles and scripts

Styles in `_sass` need no extra step, except that a Bootstrap class the theme has not used before must be added by the build below. After editing `_javascript`, or using such a class, rebuild with Node.js and commit the result.

```bash
npm install
npm run build
```

## License

[MIT](LICENSE). Copyright (c) 2019 Cotes Chung for Chirpy, and Copyright (c) 2026 Lee Kwangho for the modifications. The work of others included here is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## 한국어

잡지 표지 같은 첫 화면에 파일 탐색기형 사이드바와 글 탭을 더한 Jekyll 테마입니다.

> **Chirpy를 수정한 테마입니다.** Masthead는 Cotes Chung이 만든 [Chirpy(jekyll-theme-chirpy)](https://github.com/cotes2020/jekyll-theme-chirpy) 7.2.4를 MIT 라이선스에 따라 수정한 테마입니다. Chirpy의 공식 배포판이 아니며, 원저작자가 보증하거나 지원하지 않습니다. Masthead의 문제는 Chirpy가 아니라 [이 저장소](https://github.com/leekh4232/jekyll-theme-masthead/issues)에 알려 주세요.

### Chirpy와 다른 점

- **첫 화면**: 맨 위 글 하나를 크게 싣고 나머지는 카드로 보여 줍니다. 카테고리, 태그, 검색 결과도 같은 모양입니다.
- **글 머리**: 대표 이미지를 배경으로 깔고 그 위에 제목을 올립니다. 이미지가 없는 글에는 단색 표지가 나옵니다.
- **사이드바**: 카테고리를 그 자리에서 펼치고, 읽는 글과 같은 분류의 글을 폴더 속 파일처럼 보여 줍니다.
- **탭**: 넓은 화면에서는 열어 본 글이 탭으로 남고, 읽던 자리를 기억합니다.
- **오른쪽 목차**: 창 오른쪽에 고정됩니다.
- **글꼴과 색**: Noto Sans KR과 남색 계열의 라이트·다크 색을 씁니다. 코드 블록은 두 모드에서 모두 어둡습니다.

언어, 댓글, 방문 통계, PWA, 수식, 다이어그램 같은 나머지 기능은 Chirpy 7.2.4와 같습니다. 설정 방법은 [Chirpy 위키](https://github.com/cotes2020/jekyll-theme-chirpy/wiki)에 있습니다.

### 시작하기

Ruby 3.1 이상(3.x)과 [Bundler](https://bundler.io), Git이 필요합니다. Node.js는 없어도 됩니다.

1. GitHub에서 **Use this template**을 눌러 내 저장소를 만들고 내려받습니다.

   ```bash
   git clone https://github.com/USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

2. 필요한 패키지를 설치하고 사이트를 켭니다.

   ```bash
   bundle install
   bundle exec jekyll serve
   ```

3. <http://127.0.0.1:4000>을 엽니다.

### 내 사이트로 바꾸기

1. `_config.yml`에서 `title`, `tagline`, `lang`, `timezone`, `github`, `twitter`, `social`을 고칩니다. 메뉴를 한글로 쓰려면 `lang`을 `ko-KR`로 바꿉니다.
2. `assets/img/avatar.png`와 `assets/img/favicons` 안의 파일을 바꿉니다.
3. `_data/contact.yml`에서 사이드바 링크를 고르고 `_tabs/about.md`를 씁니다.
4. `_posts`의 예시 글과 `assets/img/covers`의 그림을 지우고 내 글을 넣습니다.

방문 통계와 댓글은 꺼져 있습니다. 쓰려면 `_config.yml`의 `analytics`에 ID를 넣거나 `comments`에 `provider`와 설정값을 넣습니다.

### GitHub Pages에 배포하기

1. 내 저장소의 **Settings > Pages**에서 **Source**를 **GitHub Actions**로 바꿉니다.
2. `main`에 push하거나 **Actions** 탭에서 **Build and Deploy**를 실행합니다.

사이트 주소는 Pages 설정에서 가져오므로 `url`과 `baseurl`은 비워 두어도 됩니다. 비공개 저장소에서는 빌드와 검사만 하고 배포하지 않습니다.

### 스타일과 스크립트 고치기

`_sass`의 스타일은 고치면 바로 반영됩니다. `_javascript`를 고쳤거나 테마가 쓰지 않던 Bootstrap 클래스를 새로 썼다면 Node.js로 다시 빌드한 뒤 결과를 커밋합니다.

```bash
npm install
npm run build
```

### 라이선스

[MIT](LICENSE)입니다. Chirpy의 저작권은 Cotes Chung(2019)에게, 수정한 부분의 저작권은 Lee Kwangho(2026)에게 있습니다. 함께 배포하는 다른 저작물은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 적었습니다.
