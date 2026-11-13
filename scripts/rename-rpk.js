var fs = require("fs")
var path = require("path")

var distDir = path.join(__dirname, "..", "dist")
var version = require(path.join(__dirname, "..", "src", "data", "version"))

// ⚠️ 铁律：严禁把 debug 包伪装成 release 包发布到线上。
//    debug 包（enableJsc=false，明文 JS，文件名含 ".debug."）在真机/渠道无法独立渲染，
//    项目明确禁止发布。rename-rpk 只处理「非 debug」包；一旦 dist/ 里混入 *.debug.*.rpk，
//    立即报错退出，绝不允许它被重命名为
//    com.application.watch.classschedule.release.<ver>.rpk 或 ev-v<ver>-*.rpk。
if (!fs.existsSync(distDir)) {
  console.log("dist/ not found, nothing to rename")
  process.exit(0)
}

var allRpk = fs.readdirSync(distDir).filter(function (f) {
  return f.endsWith(".rpk")
})

var debugRpk = allRpk.filter(function (f) {
  return /\.debug\./.test(f)
})

if (debugRpk.length > 0) {
  console.error("")
  console.error("🚫 [rename-rpk] 检测到 dist/ 中存在 DEBUG 包，已拒绝重命名为 release 发布包：")
  debugRpk.forEach(function (f) {
    console.error("   - " + f)
  })
  console.error("   说明：debug 包不可发布。请重新用 `npm run build`（release）或 `npm run release` 构建；")
  console.error("   调试用途请走 `npm run build:dev`，但其产物禁止发布。")
  console.error("")
  process.exit(1)
}

var files = allRpk
  .filter(function (f) {
    return !f.startsWith("ev-") && !/\.debug\./.test(f)
  })
  .sort()

if (files.length === 0) {
  console.log("No (non-debug) RPK found to rename")
  process.exit(0)
}

var src = path.join(distDir, files[files.length - 1])
var dst = path.join(distDir, "ev-v" + version.versionName + "-" + version.channel + ".rpk")

// Rename original file (remove "debug" naming from aiot output)
var cleanName = "com.application.watch.classschedule.release." + version.versionName + ".rpk"
var cleanPath = path.join(distDir, cleanName)
fs.renameSync(src, cleanPath)
console.log("Renamed: " + files[files.length - 1] + " -> " + cleanName)

fs.copyFileSync(cleanPath, dst)
console.log("Channel package: ev-v" + version.versionName + "-" + version.channel + ".rpk")
