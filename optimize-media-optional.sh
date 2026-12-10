#!/usr/bin/env bash
# Script tùy chọn: Nén Font tiếng Việt WOFF2 (pyftsubset) & Ảnh AVIF/WebP cho NowNow Tarot
# Yêu cầu: pip install fonttools brotli && sudo apt install webp libavif-bin
set -e
VN_UNICODES="U+0020-007E,U+00A0-00FF,U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01B0,U+1EA0-1EF9,U+2000-206F,U+20AB,U+2190-2197,U+2713,U+2726"
mkdir -p fonts
for f in BeVietnamPro-Regular BeVietnamPro-SemiBold CormorantGaramond-SemiBold CormorantGaramond-MediumItalic; do
  if [ -f "raw-fonts/${f}.ttf" ]; then
    pyftsubset "raw-fonts/${f}.ttf" --output-file="fonts/${f}-vn.woff2" --flavor=woff2 --unicodes="${VN_UNICODES}" --layout-features="kern,liga,ccmp,mark,mkmk" --desubroutinize --no-hinting
    echo "OK: fonts/${f}-vn.woff2"
  fi
done
