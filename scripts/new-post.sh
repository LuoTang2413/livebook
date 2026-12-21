#!/usr/bin/env bash
# 新建一篇更新：npm run new -- "标题" "可选-url-slug"
set -euo pipefail
cd "$(dirname "$0")/.."

title="${1:-}"
slug="${2:-}"

if [ -z "$title" ]; then
  echo "用法：npm run new -- \"标题\" [\"url-slug\"]"
  echo "例子：npm run new -- \"今天想记下的一件事\" \"a-note-today\""
  exit 1
fi

# 标题里不能有换行，双引号与反斜杠按 YAML 规则转义
if printf '%s' "$title" | grep -q $'\n'; then
  echo "标题不能包含换行。"
  exit 1
fi
yaml_title="$(printf '%s' "$title" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g')"

if [ -z "$slug" ]; then
  slug="$(printf '%s' "$title" | tr '[:upper:]' '[:lower:]' \
    | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')"
fi
slug="$(printf '%s' "$slug" | tr '[:upper:]' '[:lower:]' \
  | sed -E 's/[^a-z0-9-]+/-/g; s/^-+//; s/-+$//')"

if [ -z "$slug" ]; then
  slug="update-$(date +%Y%m%d-%H%M%S)"
fi

dir="content/posts"
file="$dir/$slug.md"
mkdir -p "$dir"

if [ -e "$file" ]; then
  echo "文件已存在：$file"
  echo "换一个 slug，或者直接编辑已有文件。"
  exit 1
fi

today="$(date +%Y-%m-%d)"

cat > "$file" <<EOF
---
title: "$yaml_title"
summary: "用一句话说清这一期写了什么。"
date: $today
tags: ["随笔"]
accent: "ember"
pinned: false
draft: true
---

正文从这里开始……

## 第一个小标题

把这一期想说的话写在这里。

EOF

echo "已创建 $file"
echo "写完后把 draft 改成 false，然后运行："
echo "  npm run publish -- \"添加：$title\""
