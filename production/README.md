# TÀN THƯ / The Lost Manuscript — Commercial foundation
Status: pre-production, no UE build verified. Working title only; perform title/trademark clearance before release.
## Product
PC single-player cinematic historical mystery. Premium purchase model; Windows/Steam first is a target, not an approved store listing. Long-term 10–20 h, Vietnamese first, English and Chinese localization planned. Original fictional setting and cast; no Kim Dung characters, adapted plot or imported assets from other games in the commercial build. The existing web prototype is a mechanical reference, not a commercial release.
## Milestone 1: vertical slice
15–30 minutes; one original venue, 4 principal characters, 3 inspectable clues, one deduction board, 2 failed investigations, 3 chapter resolutions; save, restore, rewind and controller/mouse UI. Do not build all chapters before this is playable.
## Technical
UE5 C++ gameplay state + Blueprint/UMG presentation, Sequencer for dialogue camera, Lumen/Nanite where suitable, Niagara weather. Author original assets or use assets with verified commercial redistribution terms. Windows PC first; no MacBook-specific performance budget. Define minimum and recommended PC specs from measured vertical slice rather than promise AAA fidelity. Maintain version control and use Git LFS for eligible binary assets before adding them. Do not commit third-party restricted source assets or credentials.
## Gates
1. Clean editor build and launch on supported UE5 toolchain.
2. Greybox venue and complete deduction loop.
3. Art benchmark scene with licensed or original assets.
4. Representative animation, VO, localization and accessibility.
5. QA, rights and store requirements review; then release planning.
## Rights and privacy
This repository is currently public. Keep sensitive plot, contracts, credentials and unreleased source assets outside it; a separate private production repository is recommended before confidential production. No license, ownership, trademark or distribution rights are assumed by these notes. Check Epic's current EULA and store contracts before shipping. For a minor founder, involve a parent/guardian in contracts, payments and publisher account setup.
References: https://www.unrealengine.com/license ; https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-subsystems-in-unreal-engine
