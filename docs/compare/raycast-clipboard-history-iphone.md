---
title: Raycast 剪贴板历史能同步到 iPhone 吗？
description: Raycast 的剪贴板历史保存在 Mac 本地；iOS App 可访问 AI 对话、Notes、Snippets 与 Quicklinks（同步需 Pro），但不包括剪贴板历史。了解保留时间、隐私和把复制内容带到 iPhone 的做法。
faq:
  - question: Raycast 会把剪贴板历史同步到 iPhone 吗？
    answer: 官方没有把剪贴板历史列为 iOS 可用内容。iOS 同步的是 AI 对话、Notes、Snippets 与 Quicklinks，并需要 Pro。
  - question: Raycast 剪贴板历史能保存多久？
    answer: 免费版最多保留 3 个月；Pro 提供更长保留时间和无限历史，更长的保留时间不会自动开启。
  - question: 能在 iPhone 上打开 Raycast 的剪贴板历史吗？
    answer: Raycast 的剪贴板、iOS 和价格页面都没有说明这个入口。
  - question: PasteQ 能导入 Raycast 的剪贴板历史吗？
    answer: 不能。PasteQ 只记录它运行期间 Mac 上新的复制内容，并同步这些记录；不导入 Raycast 的历史、扩展或设置。
  - question: PasteQ 会记录 iPhone 上复制的所有内容吗？
    answer: 不会。iOS 上需要你运行 PasteQ 快捷指令或触发轻点背面，才会收集当前内容；复制动作本身不会启动持续后台记录。
---

# Raycast 剪贴板历史能同步到 iPhone 吗？

> **简短回答：** 不能。Raycast 的剪贴板历史保存在 Mac 上。Raycast 的 iOS App 可以访问 AI 对话、Notes、Snippets 与 Quicklinks，同步需要 Raycast Pro，但官方没有把剪贴板历史列为 iPhone 可用的内容。想传递刚复制的一条，可以用苹果通用剪贴板；想复用保存的文本，可以用 Snippets；想查找复制记录，可以用 PasteQ 这类通过 iCloud 同步记录的剪贴板管理器。

按 Raycast 官方说明（核对日期 **2026-12-11**），剪贴板历史是 Mac 上的功能：复制内容保存在电脑本地，并在本地硬盘加密。在 iPhone 上打开 Raycast，不会看到 Mac 上复制过的那些记录。

## Raycast 剪贴板历史能保存多久？

Raycast 的 Mac 剪贴板历史会保存文本、图片、颜色和链接。你可以搜索列表、固定条目、按内容类型筛选，再把某一条粘贴回来。免费版最多保留 3 个月；Raycast Pro 提供更长保留时间和无限剪贴板历史。更长的保留时间不会自动开启。

这份历史属于 Mac 功能。Raycast 的剪贴板页面写明，复制内容不会离开你的电脑，并在本地硬盘加密。页面没有说明怎样在 iPhone 上打开这份历史。

## Raycast 剪贴板历史的隐私边界是什么？

Raycast 说复制内容保存在本地，并在硬盘加密。密码等临时数据默认跳过，也可以在 Disabled Applications 中添加不记录的应用。

本地保存也解释了为什么剪贴板历史不会跟着你到 iPhone：它没有被列进 Raycast 的 iOS 同步内容。

## 为什么 Raycast 的剪贴板历史没有出现在 iPhone 上？

Raycast 会同步几类内容，但它们不是同一件事：

| 内容 | 是什么 | iPhone 上能用吗 |
| --- | --- | --- |
| 剪贴板历史 | Mac 上记录的复制内容 | 官方未列为可用 |
| 通用剪贴板 | 苹果在附近设备间传递的当前剪贴板 | 仅当前一条，短暂保留 |
| Snippets | 保存的常用文本 | 可以，需 Raycast Pro 同步 |
| Quicklinks | 保存的链接 | 可以，需 Raycast Pro 同步 |
| Notes 与 AI 对话 | 保存的笔记和对话 | 可以，需 Raycast Pro 同步 |

这就是为什么“Raycast 有 iPhone App”或“Raycast Pro 包含 Cloud Sync”，不等于 Mac 上的每一条复制记录都会出现在手机上。Raycast Pro 包含 Cloud Sync，但 iOS 页面列出的同步内容没有剪贴板历史。依赖同步前，先确认是哪一类内容。

## 把复制内容带到 iPhone 的三种做法

### 1. 用通用剪贴板传递刚复制的一条

两台设备使用同一 Apple 账户、打开蓝牙和 Wi-Fi，并放在附近，就可以在 Mac 上复制，再到 iPhone 上粘贴。苹果说明内容会保留片刻，或者直到你在任一设备上复制了其他内容。它适合传递当前一条，不适合找回上周的复制记录。

### 2. 把常用文本保存为 Raycast Snippet

如果这段文字以后还会用，例如回复、地址或链接，可以保存成 Snippet。配合 Raycast Pro 同步，Raycast 的 iOS 键盘可以取用 Snippets。它保存的是常用文本，不是剪贴板历史。

### 3. 想在 iPhone 查看剪贴板记录，可以用 PasteQ

PasteQ 是 Mac 剪贴板管理器，也有 iPhone 和 iPad App。Mac 上的 PasteQ 在运行时记录复制内容；在两端开启 iCloud 同步并打开 iPhone 上的 PasteQ，就能查看这些记录。

1. 在 Mac 上复制要留下的文本，在 PasteQ 剪贴板窗口中找到它。默认快捷键是 `Option + C`。
2. 在 Mac 与 iPhone 上使用同一 Apple 账户，开启 [PasteQ 的 iCloud 同步](/guide/multi-device-sync)。打开 iPhone 上的 PasteQ，确认这条记录已经出现。
3. 想在输入时复用短文本，添加 [PasteQ 键盘](/guide/iphone-keyboard)，从 Pin 或已启用分组中点选。想在 iPhone 收集当前复制内容，配置 [PasteQ 快捷指令或轻点背面](/guide/back-tap-clipboard)，每条主动触发一次。

<picture class="product-overview">
  <source media="(max-width: 639px)" srcset="/images/screenshots/mac-iphone-overview-mobile-zh.webp" width="990" height="2151">
  <img src="/images/screenshots/mac-iphone-overview-zh.webp" alt="PasteQ 在 Mac 记录剪贴板内容，通过 iCloud 同步，并在 iPhone 上复用保存的文本" width="1920" height="1200" loading="lazy" decoding="async">
</picture>

PasteQ 不会在 iOS 后台持续记录你复制的所有内容，键盘也不会自行拉取完整的 Mac 历史。图片、文件和加密记录不能通过键盘直接插入。PasteQ 也不导入 Raycast 的历史记录、扩展或设置。

## 什么情况下继续用 Raycast 更合适

- **你依赖扩展、AI 或统一的命令入口。** 已经连接日常工具的流程，优先保留。
- **你只需要 Mac 上的剪贴板历史。** Raycast 的本地加密历史可能已经够用。
- **常用文本已经在 Snippets 里。** 如果 Raycast Pro 同步已经覆盖你在 iPhone 上要复用的文本，再增加一套剪贴板流程未必值得。

重点不是哪个 App 整体更好，而是你需不需要在手机上继续使用复制过的内容。

## 常见问题

**Raycast 会把剪贴板历史同步到 iPhone 吗？** 官方没有把剪贴板历史列为 iOS 可用内容。iOS 同步的是 AI 对话、Notes、Snippets 与 Quicklinks，并需要 Pro。

**Raycast 剪贴板历史能保存多久？** 免费版最多保留 3 个月；Pro 提供更长保留时间和无限历史，更长的保留时间不会自动开启。

**能在 iPhone 上打开 Raycast 的剪贴板历史吗？** Raycast 的剪贴板、iOS 和价格页面都没有说明这个入口。

**PasteQ 能导入 Raycast 的剪贴板历史吗？** 不能。PasteQ 只记录它运行期间 Mac 上新的复制内容，并同步这些记录；不导入 Raycast 的历史、扩展或设置。

**PasteQ 会记录 iPhone 上复制的所有内容吗？** 不会。iOS 上需要你运行 PasteQ 快捷指令或触发轻点背面，才会收集当前内容；复制动作本身不会启动持续后台记录。

## 官方来源

- [Raycast — 剪贴板历史](https://www.raycast.com/core-features/clipboard-history)
- [Raycast 手册 — Clipboard History](https://manual.raycast.com/clipboard-history)
- [Raycast — iOS App 与同步条件](https://www.raycast.com/ios)
- [Raycast — 价格与剪贴板历史限制](https://www.raycast.com/pricing)
- [Apple 支持 — 使用通用剪贴板](https://support.apple.com/zh-cn/102430)

延伸阅读：[iPhone 剪贴板历史](/guide/iphone-clipboard-history) · [PasteQ 与 Raycast](/compare/raycast) · [多设备同步](/guide/multi-device-sync)

PasteQ 在运行时记录 Mac 剪贴板历史；只有开启 iCloud 同步后，记录才会同步。大部分功能免费，部分高级功能收费。

[从 App Store 免费下载 PasteQ →](https://apps.apple.com/cn/app/id6443971843)
