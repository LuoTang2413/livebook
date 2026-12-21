#!/usr/bin/env bash
# 把文件夹里的改动推到 GitHub；Vercel 会监听 main 分支自动上线。
# 用法：npm run publish -- "更新说明"
set -euo pipefail
cd "$(dirname "$0")/.."

message="${1:-更新内容 $(date '+%Y-%m-%d %H:%M')}"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "当前文件夹还不是 git 仓库。"
  echo "先运行 README 里的「首次发布」步骤：git init / git remote add origin / git push -u origin main"
  exit 1
fi

branch="$(git symbolic-ref --short HEAD 2>/dev/null || echo main)"

if [ -z "$(git remote)" ]; then
  echo "还没有配置远程仓库。"
  echo "请先创建 GitHub 仓库，然后运行："
  echo "  git remote add origin git@github.com:<用户名>/<仓库名>.git"
  echo "  git push -u origin main"
  exit 1
fi

if ! git config user.name >/dev/null 2>&1 || ! git config user.email >/dev/null 2>&1; then
  echo "还没有配置 git 提交身份。请运行："
  echo "  git config user.name \"你的名字\""
  echo "  git config user.email \"you@example.com\""
  exit 1
fi

git add -A

if git diff --cached --quiet; then
  echo "没有新的改动需要提交，检查是否需要推送本地提交……"
else
  git commit -m "$message"
  echo "已提交：$message"
fi

echo "正在推送到 origin/$branch ……"
git push -u origin "$branch"

if [ "$branch" = "main" ]; then
  echo "已推送。Vercel 会在约 1 分钟内自动构建并上线。"
else
  echo "已推送。注意：当前分支是 $branch；只有推送到 main 才会触发 Vercel 的正式部署。"
fi
