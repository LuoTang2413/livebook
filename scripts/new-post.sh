#!/usr/bin/env bash
# 新建一篇更新：npm run new -- "标题" "可选-url-slug"
set -euo pipefail
cd "$(dirname "$0")/.."

title="${1:-}"
slug="${2:-}"

if [ -z "$title" ]; then
  echo "用法：npm run new -- \"标题\" [\"url-slug\"]"
  echo "例子：npm run new -- \"项目名：本次更新说明\" \"project-update\""
  exit 1
fi

# 标题里不能有换行，双引号与反斜杠按 YAML 规则转义
if [[ "$title" == *$'\n'* ]]; then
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
summary: "一至两句话说明对象、核心变化和必要的限制条件。"
date: $today
tags: ["更新"]
accent: "ember"
pinned: false
draft: true
---

> 用一句话概括本期核心事实。

## 概览

说明对象、来源与时间截点。

## 主要信息

分点列出已核实的事实。

## 适用范围与限制

说明平台、版本、许可证、隐私或当前已知限制。

## 获取与参考

- 官方仓库：
- 官方文档：

> 来源说明：本文依据官方文档与公开信息撰写，资料截至 $today；未在真机验证；以官方最新信息为准。
EOF

echo "已创建 $file"
echo "写完后阅读 docs/editorial-style.md、把 draft 改成 false，然后运行："
echo "  npm run publish -- \"$title\""
