#!/usr/bin/env bash
# نشر النسخة على GitHub Pages — محتاج GH_TOKEN (توكن مؤقت) واسم المستخدم.
# الاستخدام: GH_TOKEN=xxx GH_USER=omar-moka-qa REPO=restaurant-demo bash publish.sh
set -euo pipefail
: "${GH_TOKEN:?set GH_TOKEN}"
: "${GH_USER:?set GH_USER}"
REPO="${REPO:-restaurant-demo}"
API="https://api.github.com"

echo "→ build"
npm run build >/dev/null
touch dist/.nojekyll

echo "→ create repo $GH_USER/$REPO (ok if it exists)"
curl -s -o /dev/null -w "%{http_code}\n" -X POST "$API/user/repos" \
  -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  -d "{\"name\":\"$REPO\",\"private\":false,\"description\":\"White-label restaurant ordering demo\"}" || true

echo "→ push source (main)"
git init -q 2>/dev/null || true
git add -A
git -c user.email="deploy@local" -c user.name="deploy" commit -qm "restaurant demo: white-label build" || true
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$GH_USER/$REPO.git"
git push -q -f origin main

echo "→ push built site (gh-pages)"
TMP=$(mktemp -d)
cp -r dist/. "$TMP/"
cd "$TMP"
git init -q
git add -A
git -c user.email="deploy@local" -c user.name="deploy" commit -qm "site"
git branch -M gh-pages
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$GH_USER/$REPO.git"
git push -q -f origin gh-pages

echo "→ enable Pages"
curl -s -o /dev/null -w "%{http_code}\n" -X POST "$API/repos/$GH_USER/$REPO/pages" \
  -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' || true

echo "https://$GH_USER.github.io/$REPO/"
