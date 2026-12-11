---
title: Does Raycast Clipboard History Sync to iPhone?
description: Raycast keeps clipboard history on your Mac. Its iOS app syncs AI chats, Notes, Snippets and Quicklinks with Pro, not clipboard history. See retention, privacy and how to get copied text onto iPhone.
faq:
  - question: Does Raycast sync clipboard history to iPhone?
    answer: Raycast does not list clipboard history as available on iOS. Its iOS sync covers AI chats, Notes, Snippets and Quicklinks, and requires Pro.
  - question: How long does Raycast keep clipboard history?
    answer: The free plan keeps it for up to 3 months. Pro adds longer retention and unlimited clipboard history; longer retention is not enabled automatically.
  - question: Can I open Raycast's clipboard history on iPhone?
    answer: No official option is described in Raycast's clipboard, iOS or pricing pages.
  - question: Can PasteQ import my Raycast clipboard history?
    answer: No. PasteQ records new copies on Mac while it runs and can sync those records; it does not import Raycast history, extensions or settings.
  - question: Does PasteQ record everything I copy on iPhone?
    answer: No. On iOS, capture happens when you run the PasteQ shortcut or trigger Back Tap. Copying alone does not start continuous background recording.
---

# Does Raycast Clipboard History Sync to iPhone?

> **Short answer:** No. Raycast stores clipboard history on your Mac. The Raycast iOS app can access AI chats, Notes, Snippets and Quicklinks with Raycast Pro, but Raycast does not list clipboard history as available on iPhone. For the item you just copied, use Apple's Universal Clipboard; for saved text, use Snippets; for a searchable record of copies, use a clipboard manager such as PasteQ.

Raycast's official documentation, checked on **2026-12-11**, describes Clipboard History as a Mac feature stored locally and encrypted on your computer. Opening Raycast on your phone will not show the entries you copied on your Mac.

## How long does Raycast keep clipboard history?

Raycast's Mac Clipboard History stores text, images, colors and links. You can search the list, pin entries, filter by content type and paste an item back. The free plan keeps history for up to 3 months; Raycast Pro adds longer retention and unlimited clipboard history. Longer retention is not enabled automatically.

This history is a Mac feature. Raycast's clipboard page says copied content never leaves your computer and is encrypted on your local hard drive. It does not describe a way to open that history on iPhone.

## Is Raycast clipboard history private?

Raycast says copied content stays local and is encrypted on your hard drive. Passwords copied from password managers and other temporary data are skipped by default, and you can add apps under Disabled Applications so their clipboard changes are not recorded.

Local storage is also the reason clipboard history does not follow you to iPhone. The content is not listed as part of Raycast's iOS sync.

## Why doesn't Raycast clipboard history appear on iPhone?

Raycast syncs several kinds of content, but they are not the same thing:

| Content | What it is | Available on iPhone? |
| --- | --- | --- |
| Clipboard History | Copies recorded on your Mac | Not listed as available |
| Universal Clipboard | Apple's current clipboard item shared between nearby devices | Current item only, briefly |
| Snippets | Saved reusable text | Yes, with Raycast Pro sync |
| Quicklinks | Saved links | Yes, with Raycast Pro sync |
| Notes and AI chats | Saved notes and conversations | Yes, with Raycast Pro sync |

That is why "Raycast has an iPhone app" or "Raycast Pro includes Cloud Sync" does not mean every copy from your Mac is on your phone. Raycast Pro includes Cloud Sync, but the iOS page's list of synced content does not include clipboard history. Check the exact content type before relying on it.

## Three ways to get copied text onto iPhone

### 1. Use Universal Clipboard for the item you just copied

If both devices use the same Apple Account, have Bluetooth and Wi-Fi turned on, and are near each other, copy on Mac and paste on iPhone while the item is current. Apple says the content stays briefly, or until you copy something else. This is convenient for one item, not for finding last week's copy.

### 2. Save reusable text as a Raycast Snippet

If the text is something you will paste again, such as a reply, address or link, save it as a Snippet. With Raycast Pro sync, the Raycast iOS keyboard can access Snippets. This is saved text, not your clipboard history.

### 3. Use PasteQ when you want clipboard records on iPhone

PasteQ is a Mac clipboard manager with an iPhone and iPad app. It records copied content on Mac while the app is running. If you enable iCloud sync on both devices and open PasteQ on iPhone, those records can be viewed there.

1. On Mac, copy the text you want to keep and find it in PasteQ's clipboard window. The default shortcut is `Option + C`.
2. Enable [PasteQ's iCloud sync](/en/guide/multi-device-sync) on Mac and iPhone with the same Apple Account. Open PasteQ on iPhone and confirm that the record has arrived.
3. To reuse short text while typing, add the [PasteQ keyboard](/en/guide/iphone-keyboard) and pick pinned or grouped text. To capture something you copy on iPhone, set up the [PasteQ shortcut or Back Tap](/en/guide/back-tap-clipboard) and trigger it for each item.

<picture class="product-overview">
  <source media="(max-width: 639px)" srcset="/images/screenshots/mac-iphone-overview-mobile-en.webp" width="990" height="2151">
  <img src="/images/screenshots/mac-iphone-overview-en.webp" alt="PasteQ records clipboard content on Mac, syncs through iCloud and lets you reuse saved text on iPhone" width="1920" height="1200" loading="lazy" decoding="async">
</picture>

PasteQ does not continuously record everything you copy on iPhone, and the keyboard does not fetch your full Mac history by itself. Images, files and encrypted records are not inserted from the keyboard. PasteQ also does not import Raycast history, extensions or settings.

## When Raycast is the better fit

- **You rely on extensions, AI or one command launcher.** Keep the workflow that already connects your tools.
- **You only need clipboard history on Mac.** Raycast's local, encrypted history may be all you need.
- **Your saved text already lives in Snippets.** If Raycast Pro sync covers the text you reuse on iPhone, a separate clipboard workflow may not add enough.

The question is not which app is better overall. It is whether you need copied content to be available on your phone.

## Quick answers

**Does Raycast sync clipboard history to iPhone?** Raycast does not list clipboard history as available on iOS. Its iOS sync covers AI chats, Notes, Snippets and Quicklinks, and requires Pro.

**How long does Raycast keep clipboard history?** The free plan keeps it for up to 3 months. Pro adds longer retention and unlimited clipboard history; longer retention is not enabled automatically.

**Can I open Raycast's clipboard history on iPhone?** No official option is described in Raycast's clipboard, iOS or pricing pages.

**Can PasteQ import my Raycast clipboard history?** No. PasteQ records new copies on Mac while it runs and can sync those records; it does not import Raycast history, extensions or settings.

**Does PasteQ record everything I copy on iPhone?** No. On iOS, capture happens when you run the PasteQ shortcut or trigger Back Tap. Copying alone does not start continuous background recording.

## Official sources

- [Raycast — Clipboard History](https://www.raycast.com/core-features/clipboard-history)
- [Raycast Manual — Clipboard History](https://manual.raycast.com/clipboard-history)
- [Raycast — iOS app and sync requirements](https://www.raycast.com/ios)
- [Raycast — Pricing and clipboard history limits](https://www.raycast.com/pricing)
- [Apple Support — Use Universal Clipboard](https://support.apple.com/en-us/102430)

Related reading: [iPhone clipboard history](/en/guide/iphone-clipboard-history) · [PasteQ vs Raycast](/en/compare/raycast) · [Multi-device sync](/en/guide/multi-device-sync)

PasteQ records clipboard history on Mac while it is running and syncs records only when you enable iCloud sync. Most features are free; some advanced features are paid.

[Download PasteQ for free from the App Store →](https://apps.apple.com/app/id6443971843)
