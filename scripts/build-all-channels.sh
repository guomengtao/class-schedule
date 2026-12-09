#!/bin/bash
set -e

PROJECT_DIR="/Users/Banner/Documents/guomengtao/ev/class-schedule"
VERSION_FILE="$PROJECT_DIR/src/data/version.js"
RELEASE_DIR="$PROJECT_DIR/release"

# 16 个渠道（2026-12-09 补 t-b9-r：Band 9 此前只有讨论帖渠道位 t-b9-d，
# 资源页无对应包可挂，米坛 Band 9 机型页因此无法发布；按同一机型 d/r 双位惯例补齐）
CHANNELS=(
  "t-9p-d"
  "t-9p-r"
  "t-9-d"
  "t-9-r"
  "t-10-d"
  "t-10-r"
  "t-b11-r"
  "t-10p-d"
  "t-10p-r"
  "t-s4-d"
  "t-b9-d"
  "t-b9-r"
  "t-w-d"
  "t-w-r"
  # 2026-12-09 补（现合计 18 渠道）：REDMI Watch 6 为 432x514 rect 方屏，
  # 此前只有圆屏位 t-w-r 可装，屏型不符。注意 channel 只进激活参数与统计，
  # 不改变布局（designWidth=device-width，布局走运行时 screenWidth 自适应）。
  "t-w6-d"
  "t-w6-r"
  "q"
  "g"
)

cd "$PROJECT_DIR"

# ---- 版本号自动 +1（铁律 §3.2，2026-10-14 版本纠察员🚨 补；原全靠人工手改到 1.8.318）----
# 必须放在"读取当前版本号"之前：脚本末尾"恢复默认渠道"会把 VERSION_FILE 重写为
# $VERSION + 常量，若在读取后 bump，恢复逻辑会把你刚 +1 的版本号打回旧值（evbox 同款陷阱）。
# 顺带修掉原脚本两处硬编码 versionCode: 1080（一跑就被打回常量，与 versionName 脱节）。
# --no-bump 跳过
if [ "${1:-}" != "--no-bump" ]; then
  node -e "
const fs = require('fs');
const p = process.argv[1];
let s = fs.readFileSync(p, 'utf8');
const m = s.match(/versionName: \"(\d+)\.(\d+)\.(\d+)\"/);
if (m) {
  const nv = m[1] + '.' + m[2] + '.' + (parseInt(m[3]) + 1);
  const c = (s.match(/versionCode: (\d+)/) || [0, 0])[1];
  s = s.replace(/versionName: \"[^\"]+\"/, 'versionName: \"' + nv + '\"');
  s = s.replace(/versionCode: \d+/, 'versionCode: ' + (parseInt(c) + 1));
  fs.writeFileSync(p, s);
  console.log('  version → ' + nv + ' (versionCode ' + (parseInt(c) + 1) + ')');
}
" "$VERSION_FILE"
fi
VCODE_NOW=$(node -e "var v=require('$VERSION_FILE'); console.log(v.versionCode)")

# 读取当前版本号
VERSION=$(node -e "var v=require('$VERSION_FILE'); console.log(v.versionName)")

# 确保 release 目录存在
rm -rf "$RELEASE_DIR"
mkdir -p "$RELEASE_DIR"

total=${#CHANNELS[@]}
count=0

for ch in "${CHANNELS[@]}"; do
  count=$((count + 1))
  echo ""
  echo "=========================================="
  echo "[$count/$total] Building channel: $ch (v$VERSION)"
  echo "=========================================="

  echo "module.exports = { versionName: \"$VERSION\", versionCode: $VCODE_NOW, channel: \"$ch\" }" > "$VERSION_FILE"

  NODE_OPTIONS= npx aiot release --enable-jsc

  # 重命名 RPK
  node scripts/rename-rpk.js

  # 复制到 release 目录
  cp dist/ev-v${VERSION}-${ch}.rpk "$RELEASE_DIR/"
  ls -lh "$RELEASE_DIR/ev-v${VERSION}-${ch}.rpk"

  # 清理临时目录
  mv build /tmp/ev_build_trash_$(date +%s) 2>/dev/null || true
  mv .temp_class-schedule /tmp/ev_temp_trash_$(date +%s) 2>/dev/null || true
  rm -rf dist

  echo "[$count/$total] Channel $ch done"
done

# 恢复默认渠道
echo "module.exports = { versionName: \"$VERSION\", versionCode: $VCODE_NOW, channel: \"t-9p-d\" }" > "$VERSION_FILE"

echo ""
echo "=========================================="
echo "  All ${total} channels built!"
echo "=========================================="
echo ""
ls -lh "$RELEASE_DIR/"
echo ""
echo "Total RPKs: $(ls "$RELEASE_DIR"/*.rpk 2>/dev/null | wc -l)"