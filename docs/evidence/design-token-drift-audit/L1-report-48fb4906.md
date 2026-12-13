# Design-token drift audit: first scan report (L1, by hand)

| | |
|---|---|
| Story | `product_experience.CAP.design_token_drift_audit.L1-BY-HAND` |
| Definition | `docs/definitions/design_token_drift_audit.R0.md` (signed 2026-11-13, decisions 2026-11-17); Aleem's rulings 11:43 PM CST 2026-12-11 (1 B, 2 A, 3 C) |
| Platform | `ColaberryIntern/ColaberryEnterprise_AI_LeadershipAccelerator` `main` at `48fb4906af0a737bcaa9101ce4d411645f5adaa7` (1:06 PM CST 2026-12-12) |
| Scope | 1,423 in-scope files scanned (D1 admin import closure), 1 skipped, 0 unreadable |
| Classified by | Mihret Netsereab, one decision per distinct value (ruling 1 B, J11); counting and tracing by throwaway helpers, cited in the run log, not committed |
| Coverage | **Light theme only. Dark theme: not classified in this pass.** |
| Date | 2026-12-13 (CST) |

Colour inventory: **3,874 literal occurrences** of 936 distinct values (246 of 1,423 files). 9 MetricTile `color="blue|green|yellow"` occurrences were removed after verification: they are values of the component's enum prop (`MetricTile.tsx:8`, mapped at `:13-17` to `var(--orch-accent-*)`), not colour literals. 262 `var(--token, #hex)` fallbacks are reported separately (§3.1). Spacing inventory: 3,342 occurrences of 72 distinct values.

Every distinct value carries one recorded decision: colour in `decisions/colour-batch-01.md` and `decisions/colour-reading-*.md` (569 values decided; 366 with nothing decidable, listed in `colour-reading-none-needed.md`), spacing in `decisions/spacing-reading-01.md` (72).

## 1. For Aleem first: gaps and open items

Aleem decides each gap under D7. Nothing below is substituted, and no new token is proposed.

### 1a. Colour gaps (ratcheted line)

420 distinct values; 1,407 findings across 168 of 1,423 in-scope files scanned.

| ID | Value | Occ | Shared | Roles |
|---|---|---|---|---|
| C0005 | `#718096` | 42 | 0 | background, border, fill/stroke,chart, text, text,background,border, text,border |
| C0011 | `#000000 a=0.5` | 39 | 1 | background |
| C0006 | `#E53E3E` | 36 | 0 | background, background,border, border, fill/stroke, fill/stroke,chart, text, text,background, text,background,border, text,border |
| C0010 | `#D69E2E` | 36 | 0 | background, background,border, background,fill/stroke, border, fill/stroke, fill/stroke,chart, text, text,background, text,border |
| C0007 | `#38A169` | 35 | 1 | background, background,border, border, fill/stroke, fill/stroke,chart, text, text,background, text,background,border, text,border |
| C0009 | `#2B6CB0` | 28 | 0 | background, background,fill/stroke, border, fill/stroke, fill/stroke,chart, text, text,background, text,background,border |
| C0016 | `#E2E8F0` | 25 | 16 | background, border, text |
| C0017 | `#1A365D` | 24 | 0 | background, border, fill/stroke, fill/stroke,chart, text, text,background,border |
| C0020 | `#805AD5` | 24 | 0 | background, border, fill/stroke, fill/stroke,chart, text, text,background, text,background,border |
| C0021 | `#94A3B8` | 23 | 14 | background, border, text, text,background |
| C0024 | `#1E293B` | 23 | 22 | background, text |
| C0018 | `#DD6B20` | 22 | 0 | background, background,border, border, fill/stroke, fill/stroke,chart, text, text,background, text,background,border |
| C0025 | `#8FC7DB` | 21 | 21 | background, border, text |
| C0027 | `#64748B` | 21 | 15 | background, background,border, text |
| C0022 | `#10B981` | 20 | 19 | background, border, text |
| C0030 | `#15803D` | 19 | 4 | background, border, fill/stroke, text, text,background |
| C0019 | `#A0AEC0` | 17 | 0 | background, background,border, border, text, text,background,border |
| C0034 | `#475569` | 17 | 17 | background, text, text,background |
| C0032 | `#F59E0B` | 16 | 12 | background, border, text |
| C0040 | `#047857` | 15 | 15 | text |
| C0049 | `#ECFDF5` | 12 | 11 | background |
| C0051 | `#FB2832 a=0.08` | 11 | 11 | background |
| C0052 | `#FB2832 a=0.25` | 11 | 11 | border |
| C0057 | `#FDE68A` | 11 | 9 | border |
| C0026 | `#3C7A26` | 10 | 0 | background, text |
| C0037 | `#000000 a=0.4` | 10 | 2 | background |
| C0058 | `#FFFFFF a=0.1` | 10 | 7 | background, border |
| C0064 | `#A7F3D0` | 10 | 9 | border |
| C0066 | `#FFFBEB` | 10 | 7 | background |
| C0036 | `#6C757D` | 9 | 1 | background, background,border |
| C0042 | `#319795` | 9 | 0 | background, text, text,background, text,background,border |
| C0043 | `#6F42C1` | 9 | 1 | background, background,border, border, fill/stroke,chart, text |
| C0054 | `#9FBCC7` | 9 | 9 | text |
| C0069 | `#2E7D5B` | 9 | 0 | background |
| C0071 | `#78350F` | 9 | 6 | background, border, text |
| C0033 | `#2D3748` | 8 | 5 | background, text |
| C0041 | `#198754` | 8 | 1 | background, background,border, border, fill/stroke,chart |
| C0073 | `#86EFAC` | 8 | 0 | border, text |
| C0076 | `#DCFCE7` | 8 | 1 | background |
| C0083 | `#B45309` | 8 | 2 | text, text,background |
| C0091 | `#EF4444` | 8 | 8 | border, text |
| C0086 | `#D97706` | 7 | 3 | text, text,background, text,background,border |
| C0096 | `#367895 a=0.1` | 7 | 7 | background |
| C0098 | `#A8690F` | 7 | 0 | background, border |
| C0104 | `#FCD34D` | 7 | 0 | border, text |
| C0070 | `#3182CE` | 6 | 0 | background, background,border |
| C0082 | `#FFFFFF a=0.95` | 6 | 6 | background |
| C0108 | `#FFC107` | 6 | 1 | background, background,border, border, fill/stroke,chart |
| C0114 | `#1A365D a=0.03` | 6 | 0 | background |
| C0116 | `#33415C` | 6 | 6 | text |
| C0118 | `#555555` | 6 | 2 | text |
| C0120 | `#6D28D9` | 6 | 3 | text, text,background,border |
| C0131 | `#FFFFFF a=0.08` | 6 | 6 | background, fill/stroke |
| C0053 | `#0D6EFD` | 5 | 1 | background, background,border, fill/stroke,chart |
| C0119 | `#6B7280` | 5 | 0 | background, text |
| C0125 | `#C4B5FD` | 5 | 2 | border, text |
| C0134 | `#065F46` | 5 | 3 | border, text |
| C0135 | `#0A66C2` | 5 | 0 | background, text |
| C0141 | `#E7EEFC` | 5 | 5 | text |
| C0147 | `#FECACA` | 5 | 5 | border |
| C0149 | `#FFFFFF a=0.051` | 5 | 5 | background |
| C0044 | `#F0FFF4` | 4 | 0 | background |
| C0079 | `#FAF5FF` | 4 | 1 | background |
| C0087 | `#D97757` | 4 | 4 | background, background,border |
| C0088 | `#DC3545` | 4 | 0 | background, border |
| C0092 | `#F5FAFB` | 4 | 0 | background |
| C0093 | `#FD7E14` | 4 | 1 | background, background,border, fill/stroke,chart |
| C0095 | `#0DCAF0` | 4 | 1 | background, background,border, fill/stroke,chart |
| C0102 | `#E7F5E9` | 4 | 0 | background |
| C0132 | `#000000 a=0.04` | 4 | 0 | border |
| C0142 | `#EAFAF1` | 4 | 4 | background |
| C0150 | `#FFFFFF a=0.62` | 4 | 4 | text |
| C0155 | `#0E1A20 a=0.6` | 4 | 4 | background |
| C0157 | `#1A365D a=0.04` | 4 | 1 | background |
| C0158 | `#1D4ED8` | 4 | 3 | text, text,background |
| C0164 | `#565D63` | 4 | 0 | background, border, text |
| C0166 | `#5C636A` | 4 | 0 | background, border, text |
| C0177 | `#E2E8F2` | 4 | 0 | border |
| C0183 | `#EFF6FF` | 4 | 2 | background |
| C0191 | `#FEFCE8` | 4 | 4 | background |
| C0193 | `#FFFFFF a=0.06` | 4 | 4 | background, border |
| C0194 | `#FFFFFF a=0.125` | 4 | 4 | border |
| C0195 | `#FFFFFF a=0.4` | 4 | 4 | text |
| C0048 | `#EBF4FF` | 3 | 0 | background |
| C0067 | `#000000 a=0.06` | 3 | 2 | background |
| C0078 | `#EBF8FF` | 3 | 0 | background |
| C0080 | `#FFF5F5` | 3 | 0 | background |
| C0097 | `#4A5568` | 3 | 1 | background, text |
| C0100 | `#C4633A` | 3 | 3 | background |
| C0110 | `#000000 a=0.1` | 3 | 3 | background |
| C0112 | `#0B2B4A` | 3 | 3 | text |
| C0117 | `#4299E1` | 3 | 0 | background, text,background |
| C0163 | `#3B82F6` | 3 | 2 | text, text,background |
| C0170 | `#8A979D` | 3 | 0 | text |
| C0174 | `#BFE6CD` | 3 | 3 | border |
| C0176 | `#C53030` | 3 | 2 | background, border, text |
| C0179 | `#E5E7EB` | 3 | 1 | background, border |
| C0198 | `#000000 a=0.55` | 3 | 0 | background |
| C0209 | `#0F1F3D a=0.55` | 3 | 2 | background |
| C0214 | `#14532D a=0.333` | 3 | 0 | background |
| C0216 | `#16A34A` | 3 | 0 | text, text,background |
| C0217 | `#1A365D a=0.08` | 3 | 0 | background, border |
| C0221 | `#1F5FD0` | 3 | 0 | background, text |
| C0227 | `#2B6CB0 a=0.06` | 3 | 0 | background, border |
| C0228 | `#333344` | 3 | 0 | text |
| C0238 | `#5C4A1A` | 3 | 3 | text |
| C0241 | `#6D4520` | 3 | 3 | text |
| C0246 | `#A21CAF` | 3 | 3 | background, text,background |
| C0248 | `#ADB5BD` | 3 | 0 | background |
| C0249 | `#B23A3A` | 3 | 0 | background |
| C0250 | `#B42318` | 3 | 1 | text |
| C0253 | `#BAE6FD` | 3 | 3 | background, border |
| C0257 | `#C2410C` | 3 | 3 | background, text,background |
| C0260 | `#CC0000` | 3 | 0 | text |
| C0262 | `#E2E8F0 a=0.5` | 3 | 1 | border |
| C0264 | `#E3E2DC` | 3 | 0 | border |
| C0269 | `#EDE9FE` | 3 | 2 | background |
| C0273 | `#F3DDC7` | 3 | 3 | border |
| C0279 | `#FEE2E2` | 3 | 1 | background |
| C0282 | `#FF7A00` | 3 | 0 | background, border |
| C0284 | `#FFE0A3` | 3 | 3 | border |
| C0286 | `#FFF8F2` | 3 | 3 | background |
| C0288 | `#FFFFFF a=0.05` | 3 | 2 | background |
| C0289 | `#FFFFFF a=0.078` | 3 | 3 | border |
| C0290 | `#FFFFFF a=0.18` | 3 | 3 | background, border |
| C0292 | `#FFFFFF a=0.25` | 3 | 0 | border |
| C0293 | `#FFFFFF a=0.85` | 3 | 0 | text |
| C0060 | `#000000 a=0.35` | 2 | 1 | background |
| C0081 | `#FFFFFF a=0.14` | 2 | 1 | background, border |
| C0089 | `#E6FFFA` | 2 | 0 | background |
| C0130 | `#FFFAF0` | 2 | 0 | background |
| C0145 | `#F7F4EE` | 2 | 0 | background |
| C0204 | `#0E1A20` | 2 | 2 | text |
| C0205 | `#0E6B54` | 2 | 2 | text |
| C0207 | `#0F172A a=0.55` | 2 | 1 | background, border |
| C0212 | `#14181B a=0.78` | 2 | 1 | background |
| C0223 | `#20C997` | 2 | 0 | background |
| C0240 | `#6C5CE7` | 2 | 2 | background,border, text |
| C0244 | `#9F7AEA` | 2 | 0 | background |
| C0251 | `#B4302A` | 2 | 0 | background |
| C0255 | `#BEE3F8` | 2 | 0 | background |
| C0258 | `#CBD2D8` | 2 | 0 | background, border |
| C0259 | `#CBD5E1` | 2 | 1 | background, border |
| C0275 | `#FB2832 a=0.2` | 2 | 1 | background, border |
| C0276 | `#FBBF24` | 2 | 2 | border |
| C0283 | `#FF7A80` | 2 | 2 | border |
| C0291 | `#FFFFFF a=0.2` | 2 | 2 | border |
| C0294 | `#FFFFFF a=0.96` | 2 | 1 | background |
| C0299 | `#000000 a=0.72` | 2 | 2 | background |
| C0300 | `#0078D4` | 2 | 0 | background |
| C0301 | `#0284C7` | 2 | 2 | text |
| C0302 | `#0369A1` | 2 | 2 | text |
| C0303 | `#0B1220` | 2 | 1 | background, border |
| C0305 | `#0EA5E9` | 2 | 1 | background, text,background |
| C0306 | `#0F172A a=0.45` | 2 | 0 | background |
| C0311 | `#14181B a=0.66` | 2 | 2 | background |
| C0316 | `#1877F2` | 2 | 0 | background |
| C0319 | `#1A365D a=0.06` | 2 | 0 | background, border |
| C0324 | `#1E3A8A a=0.2` | 2 | 0 | background |
| C0325 | `#1E40AF` | 2 | 1 | text |
| C0329 | `#284A2C` | 2 | 0 | text |
| C0330 | `#2B3648` | 2 | 2 | text |
| C0332 | `#2B6CB0 a=0.03` | 2 | 0 | background |
| C0335 | `#332A6B` | 2 | 2 | text |
| C0338 | `#37474F` | 2 | 0 | text |
| C0339 | `#38A169 a=0.04` | 2 | 0 | background |
| C0340 | `#38A169 a=0.12` | 2 | 0 | border |
| C0341 | `#3A475C` | 2 | 2 | text |
| C0342 | `#3F7320` | 2 | 0 | text |
| C0345 | `#42506A` | 2 | 2 | text |
| C0346 | `#4A4270` | 2 | 2 | text |
| C0347 | `#4ADE80` | 2 | 2 | text |
| C0348 | `#4C1D95` | 2 | 1 | border, text |
| C0350 | `#5B6B72` | 2 | 0 | text |
| C0352 | `#5E7A88` | 2 | 0 | text |
| C0353 | `#5FB0CC` | 2 | 2 | fill/stroke |
| C0355 | `#63B3ED` | 2 | 0 | background |
| C0358 | `#78350F a=0.133` | 2 | 0 | background |
| C0359 | `#78350F a=0.333` | 2 | 0 | background |
| C0360 | `#7D8B92` | 2 | 0 | text |
| C0362 | `#808080 a=0.1` | 2 | 2 | background |
| C0365 | `#93C5FD` | 2 | 0 | text |
| C0371 | `#BEE0BE` | 2 | 0 | border |
| C0374 | `#CBD5DA` | 2 | 0 | border |
| C0380 | `#DDD6FE` | 2 | 2 | border |
| C0381 | `#E0F2FE` | 2 | 2 | background |
| C0383 | `#E53E3E a=0.04` | 2 | 0 | background |
| C0384 | `#E53E3E a=0.1` | 2 | 0 | border |
| C0386 | `#ECE9FB` | 2 | 2 | border |
| C0391 | `#F2B544` | 2 | 2 | border, text |
| C0393 | `#F5C6C2` | 2 | 2 | border |
| C0396 | `#FB2832 a=0.06` | 2 | 0 | background |
| C0397 | `#FB2832 a=0.07` | 2 | 1 | background |
| C0399 | `#FCA5A5` | 2 | 0 | border, text |
| C0403 | `#FF4500` | 2 | 0 | background |
| C0404 | `#FFCE8A` | 2 | 2 | text |
| C0407 | `#FFFFFF a=0.07` | 2 | 0 | background, border |
| C0408 | `#FFFFFF a=0.141` | 2 | 2 | border |
| C0409 | `#FFFFFF a=0.149` | 2 | 2 | border |
| C0410 | `#FFFFFF a=0.15` | 2 | 0 | border |
| C0411 | `#FFFFFF a=0.16` | 2 | 2 | background, border |
| C0412 | `#FFFFFF a=0.24` | 2 | 2 | background |
| C0414 | `#FFFFFF a=0.7` | 2 | 1 | text |
| C0415 | `#FFFFFF a=0.82` | 2 | 2 | text |
| C0416 | `#FFFFFF a=0.92` | 2 | 2 | background, text |
| C0029 | `#FFFFFF a=0.9` | 1 | 1 | text |
| C0074 | `#A0A0A0` | 1 | 0 | text |
| C0111 | `#000000 a=0.3` | 1 | 1 | background |
| C0121 | `#8256B5` | 1 | 0 | text,background |
| C0148 | `#FEFCBF` | 1 | 0 | background |
| C0151 | `#000000 a=0.18` | 1 | 1 | background |
| C0154 | `#059669` | 1 | 0 | text,background,border |
| C0197 | `#000000 a=0.2` | 1 | 0 | background |
| C0201 | `#0A1A22` | 1 | 1 | background |
| C0206 | `#0F172A` | 1 | 0 | background |
| C0211 | `#111827` | 1 | 0 | background |
| C0230 | `#367895 a=0.12` | 1 | 0 | background |
| C0263 | `#E2E8F0 a=0.6` | 1 | 1 | border |
| C0287 | `#FFFFF0` | 1 | 0 | background |
| C0304 | `#0B6E3F` | 1 | 1 | text |
| C0308 | `#101828 a=0.55` | 1 | 0 | background |
| C0313 | `#14532D` | 1 | 0 | background |
| C0317 | `#1A0F0A` | 1 | 1 | text |
| C0320 | `#1A365D a=0.1` | 1 | 0 | border |
| C0327 | `#2563EB` | 1 | 0 | text,background,border |
| C0336 | `#367895 a=0.14` | 1 | 1 | background |
| C0356 | `#6B46C1` | 1 | 0 | text |
| C0363 | `#8A4B00` | 1 | 0 | text |
| C0370 | `#B3261E` | 1 | 1 | text |
| C0375 | `#CBD5E0` | 1 | 0 | background |
| C0387 | `#EDF7EE` | 1 | 0 | background |
| C0413 | `#FFFFFF a=0.6` | 1 | 1 | text |
| C0420 | `#000000 a=0.122` | 1 | 1 | background |
| C0425 | `#000000 a=0.7` | 1 | 1 | background |
| C0426 | `#0085FF` | 1 | 0 | background |
| C0427 | `#00AB6C` | 1 | 0 | background |
| C0428 | `#027A48` | 1 | 0 | text |
| C0429 | `#064E3B a=0.2` | 1 | 0 | background |
| C0431 | `#0A0E12 a=0.5` | 1 | 0 | background |
| C0438 | `#0B1519` | 1 | 1 | background |
| C0441 | `#0C4A6E` | 1 | 1 | text |
| C0442 | `#0D6EFD a=0.08` | 1 | 1 | background |
| C0443 | `#0D6EFD a=0.4` | 1 | 1 | border |
| C0452 | `#0F172A a=0.15` | 1 | 1 | border |
| C0455 | `#0F766E` | 1 | 1 | background |
| C0459 | `#101A2E a=0.55` | 1 | 0 | background |
| C0466 | `#117A52` | 1 | 1 | background,border |
| C0473 | `#14181B a=0.46` | 1 | 1 | background |
| C0476 | `#141A2E` | 1 | 1 | background |
| C0489 | `#164A93` | 1 | 0 | background |
| C0490 | `#166534` | 1 | 1 | text |
| C0498 | `#1A1A1A a=0.72` | 1 | 1 | background |
| C0501 | `#1A365D a=0.12` | 1 | 0 | border |
| C0505 | `#1A365D a=0.78` | 1 | 1 | background |
| C0512 | `#1D1503` | 1 | 0 | text |
| C0514 | `#1DA1F2` | 1 | 0 | background |
| C0517 | `#1E2429` | 1 | 1 | background |
| C0518 | `#1E3A5F` | 1 | 1 | text |
| C0519 | `#1E3A8A a=0.333` | 1 | 0 | background |
| C0522 | `#1F6FEB` | 1 | 1 | background,border |
| C0523 | `#1F7A8C` | 1 | 0 | background |
| C0524 | `#217346` | 1 | 1 | background |
| C0525 | `#222222` | 1 | 1 | text |
| C0537 | `#276749` | 1 | 0 | text |
| C0538 | `#28A745` | 1 | 0 | background |
| C0539 | `#2962FF` | 1 | 0 | background |
| C0542 | `#2B579A` | 1 | 1 | background |
| C0544 | `#2B6CB0 a=0.02` | 1 | 1 | background |
| C0545 | `#2B6CB0 a=0.08` | 1 | 0 | background |
| C0546 | `#2B6CB0 a=0.15` | 1 | 0 | border |
| C0547 | `#2B6CB0 a=0.2` | 1 | 0 | border |
| C0554 | `#2C7A7B` | 1 | 0 | text |
| C0556 | `#2D3748 a=0.84` | 1 | 1 | background |
| C0557 | `#2D3748 a=0.9` | 1 | 1 | background |
| C0559 | `#2E7D5B a=0.06` | 1 | 0 | background |
| C0561 | `#2F6FC8` | 1 | 0 | background |
| C0564 | `#333333` | 1 | 1 | text |
| C0566 | `#334455` | 1 | 0 | background |
| C0568 | `#34A853` | 1 | 0 | background |
| C0576 | `#38A169 a=0.06` | 1 | 0 | background |
| C0579 | `#3A1416` | 1 | 1 | background |
| C0582 | `#3A2A05` | 1 | 0 | background |
| C0590 | `#3B82F6 a=0.3` | 1 | 1 | border |
| C0593 | `#4299E1 a=0.15` | 1 | 0 | background |
| C0597 | `#4A5C64` | 1 | 0 | text |
| C0602 | `#4C1D95 a=0.333` | 1 | 0 | background |
| C0606 | `#553C9A` | 1 | 0 | text |
| C0609 | `#5A6B72` | 1 | 0 | text |
| C0610 | `#5A8DEE` | 1 | 1 | border |
| C0615 | `#5BA63C a=0.12` | 1 | 1 | background |
| C0616 | `#5BA63C a=0.14` | 1 | 1 | background |
| C0617 | `#5BA63C a=0.149` | 1 | 1 | background |
| C0618 | `#5BA63C a=0.3` | 1 | 1 | border |
| C0624 | `#5E8C5E` | 1 | 0 | text |
| C0635 | `#6B4FBB` | 1 | 1 | background |
| C0637 | `#6F9FDD` | 1 | 0 | background |
| C0639 | `#713F12` | 1 | 1 | text |
| C0641 | `#744210` | 1 | 0 | text |
| C0642 | `#77BB4A a=0.08` | 1 | 0 | background |
| C0643 | `#77BB4A a=0.15` | 1 | 0 | background |
| C0644 | `#78350F a=0.2` | 1 | 0 | background |
| C0645 | `#7A2A2E` | 1 | 1 | border |
| C0648 | `#7C6A1E` | 1 | 0 | text |
| C0651 | `#7DD3FC` | 1 | 1 | border |
| C0653 | `#7F1D1D a=0.2` | 1 | 0 | background |
| C0654 | `#808080 a=0.12` | 1 | 1 | background |
| C0655 | `#808080 a=0.14` | 1 | 1 | background |
| C0656 | `#808080 a=0.18` | 1 | 1 | border |
| C0657 | `#808080 a=0.28` | 1 | 1 | border |
| C0658 | `#808080 a=0.35` | 1 | 1 | border |
| C0659 | `#854D0E` | 1 | 1 | text |
| C0660 | `#8A4B16` | 1 | 1 | text |
| C0662 | `#8A5A08` | 1 | 1 | text |
| C0664 | `#8A6D1F` | 1 | 0 | text |
| C0665 | `#8A6D3B` | 1 | 0 | background |
| C0669 | `#8B5CF6` | 1 | 0 | background |
| C0670 | `#8B7BF0` | 1 | 1 | background |
| C0673 | `#8DB88D` | 1 | 0 | text |
| C0674 | `#8F8E88` | 1 | 0 | text |
| C0675 | `#8FC7DB a=0.149` | 1 | 1 | background |
| C0676 | `#8FC7DB a=0.333` | 1 | 1 | border |
| C0678 | `#8FD28A` | 1 | 1 | text |
| C0679 | `#8FD473 a=0.4` | 1 | 1 | border |
| C0680 | `#8FE06A` | 1 | 0 | text |
| C0681 | `#90CDF4` | 1 | 0 | background |
| C0685 | `#999999` | 1 | 1 | border |
| C0688 | `#9AA0A6` | 1 | 0 | text |
| C0690 | `#9AC79A` | 1 | 0 | text |
| C0692 | `#9C4221` | 1 | 0 | text |
| C0695 | `#9FB3C8` | 1 | 0 | text |
| C0702 | `#A8D6E6` | 1 | 1 | background |
| C0703 | `#A9C6EC` | 1 | 0 | background |
| C0704 | `#AAAAAA` | 1 | 1 | text |
| C0708 | `#B54708` | 1 | 0 | text |
| C0709 | `#B7791F` | 1 | 1 | background |
| C0710 | `#B7860B` | 1 | 0 | text,background,border |
| C0711 | `#B7860B a=0.12` | 1 | 0 | background |
| C0714 | `#B92B27` | 1 | 0 | background |
| C0716 | `#BBF7D0` | 1 | 1 | border |
| C0717 | `#BE123C` | 1 | 1 | text |
| C0719 | `#BFDBFE` | 1 | 1 | border |
| C0722 | `#C4302B` | 1 | 1 | background |
| C0724 | `#C4C4C4` | 1 | 0 | text |
| C0726 | `#C8C8C8` | 1 | 0 | background |
| C0732 | `#C9F2B4` | 1 | 1 | text |
| C0733 | `#CA8A04` | 1 | 1 | text |
| C0734 | `#CDD8DC` | 1 | 0 | border |
| C0735 | `#CDE9D0` | 1 | 0 | border |
| C0736 | `#CFD8E6` | 1 | 1 | border |
| C0738 | `#D4760A` | 1 | 1 | background,border |
| C0739 | `#D4DEE2` | 1 | 0 | text |
| C0740 | `#D4E2F6` | 1 | 0 | background |
| C0742 | `#D69E2E a=0.06` | 1 | 0 | background |
| C0743 | `#D69E2E a=0.08` | 1 | 0 | background |
| C0744 | `#D69E2E a=0.15` | 1 | 0 | border |
| C0749 | `#DA552F` | 1 | 0 | background |
| C0750 | `#DB2777` | 1 | 0 | text,background,border |
| C0751 | `#DBEAFE` | 1 | 0 | background |
| C0754 | `#DCE9EE` | 1 | 1 | text |
| C0757 | `#DD6B20 a=0.05` | 1 | 0 | background |
| C0758 | `#DD6B20 a=0.15` | 1 | 0 | border |
| C0760 | `#DDE3E6` | 1 | 0 | border |
| C0763 | `#DEE2E6` | 1 | 0 | background |
| C0765 | `#E0A800` | 1 | 0 | background |
| C0766 | `#E0EDFF` | 1 | 1 | background |
| C0769 | `#E3B982` | 1 | 0 | border |
| C0772 | `#E4B4B4` | 1 | 0 | border |
| C0776 | `#E4F1F5` | 1 | 0 | background |
| C0777 | `#E53E3E a=0.05` | 1 | 0 | background |
| C0778 | `#E53E3E a=0.08` | 1 | 0 | background |
| C0780 | `#E53E3E a=0.2` | 1 | 0 | border |
| C0784 | `#E67E22` | 1 | 0 | background |
| C0793 | `#E7EEF6` | 1 | 0 | text |
| C0794 | `#E7F4E7` | 1 | 0 | background |
| C0796 | `#E8920C a=0.16` | 1 | 1 | background |
| C0805 | `#EA4335` | 1 | 0 | background |
| C0810 | `#ED8936 a=0.18` | 1 | 0 | background |
| C0828 | `#F0FDF4` | 1 | 1 | background |
| C0832 | `#F2B544 a=0.09` | 1 | 1 | background |
| C0833 | `#F2B544 a=0.12` | 1 | 1 | background |
| C0834 | `#F2B544 a=0.38` | 1 | 1 | border |
| C0835 | `#F2B544 a=0.42` | 1 | 1 | border |
| C0836 | `#F2EDE9` | 1 | 1 | background |
| C0837 | `#F2FBF6` | 1 | 1 | background |
| C0840 | `#F3ECDD` | 1 | 0 | background |
| C0847 | `#F5C25B` | 1 | 0 | text |
| C0848 | `#F5C542` | 1 | 0 | border |
| C0863 | `#F7FAFC a=0.93` | 1 | 1 | background |
| C0868 | `#FAF9FF` | 1 | 1 | background |
| C0871 | `#FB2832 a=0.1` | 1 | 0 | background |
| C0872 | `#FB2832 a=0.14` | 1 | 0 | background |
| C0873 | `#FB2832 a=0.16` | 1 | 1 | background |
| C0874 | `#FB2832 a=0.24` | 1 | 1 | border |
| C0876 | `#FB2832 a=0.3` | 1 | 0 | border |
| C0882 | `#FBFFFD` | 1 | 1 | background |
| C0891 | `#FED7AA` | 1 | 1 | border |
| C0892 | `#FF0000` | 1 | 0 | background |
| C0894 | `#FF6600` | 1 | 0 | background |
| C0896 | `#FF6B6B` | 1 | 0 | text |
| C0897 | `#FF7A81` | 1 | 0 | text |
| C0901 | `#FFC23D` | 1 | 0 | text |
| C0904 | `#FFE4E6` | 1 | 1 | background |
| C0907 | `#FFE9D2` | 1 | 1 | fill/stroke |
| C0910 | `#FFF3C4` | 1 | 0 | text |
| C0914 | `#FFFAF7` | 1 | 1 | background |
| C0916 | `#FFFFFF a=0.04` | 1 | 0 | background |
| C0917 | `#FFFFFF a=0.059` | 1 | 1 | background |
| C0918 | `#FFFFFF a=0.063` | 1 | 1 | background |
| C0919 | `#FFFFFF a=0.071` | 1 | 1 | background |
| C0920 | `#FFFFFF a=0.102` | 1 | 1 | border |
| C0921 | `#FFFFFF a=0.11` | 1 | 1 | background |
| C0922 | `#FFFFFF a=0.12` | 1 | 0 | border |
| C0923 | `#FFFFFF a=0.169` | 1 | 1 | border |
| C0924 | `#FFFFFF a=0.22` | 1 | 1 | border |
| C0925 | `#FFFFFF a=0.26` | 1 | 1 | text |
| C0927 | `#FFFFFF a=0.35` | 1 | 1 | text |
| C0930 | `#FFFFFF a=0.72` | 1 | 0 | text |
| C0932 | `#FFFFFF a=0.75` | 1 | 1 | text |
| C0933 | `hsl(${h % 360} 48% 42%)` | 1 | 1 | background |
| C0938 | `rgba(255,255,255,${isFullscreen ? 0.4 : 0.3})` | 1 | 0 | border |

### 1b. Dataviz gaps (A1, no chart token; tagged dataviz, not ratcheted)

15 distinct values; 42 findings across 9 of 1,423 in-scope files scanned.

| ID | Value | Occ | Shared | Roles |
|---|---|---|---|---|
| C0009 | `#2B6CB0` | 7 | 0 | chart |
| C0006 | `#E53E3E` | 6 | 0 | chart |
| C0007 | `#38A169` | 4 | 0 | chart |
| C0017 | `#1A365D` | 4 | 0 | chart |
| C0018 | `#DD6B20` | 4 | 0 | chart |
| C0010 | `#D69E2E` | 3 | 0 | chart |
| C0063 | `#8C8C8C` | 3 | 0 | chart |
| C0041 | `#198754` | 2 | 0 | chart |
| C0053 | `#0D6EFD` | 2 | 0 | chart |
| C0095 | `#0DCAF0` | 2 | 0 | chart |
| C0001 | `#FFFFFF` | 1 | 0 | chart |
| C0043 | `#6F42C1` | 1 | 0 | chart |
| C0045 | `#B4B4B4` | 1 | 0 | chart |
| C0088 | `#DC3545` | 1 | 0 | chart |
| C0093 | `#FD7E14` | 1 | 0 | chart |

### 1c. Preview-string gaps (D6 line, not ratcheted)

24 distinct values; 47 findings across 3 of 1,423 in-scope files scanned.

| ID | Value | Occ | Shared | Roles |
|---|---|---|---|---|
| C0074 | `#A0A0A0` | 8 | 0 | text |
| C0026 | `#3C7A26` | 7 | 0 | border, text |
| C0092 | `#F5FAFB` | 4 | 0 | background |
| C0102 | `#E7F5E9` | 3 | 0 | background |
| C0237 | `#5A5A5A` | 3 | 0 | text |
| C0256 | `#C0C0C0` | 3 | 0 | text |
| C0376 | `#CBD9DE` | 2 | 0 | border |
| C0009 | `#2B6CB0` | 1 | 0 | text |
| C0017 | `#1A365D` | 1 | 0 | text |
| C0033 | `#2D3748` | 1 | 0 | text |
| C0037 | `#000000 a=0.4` | 1 | 0 | background |
| C0041 | `#198754` | 1 | 0 | border |
| C0162 | `#367895 a=0.55` | 1 | 0 | background |
| C0212 | `#14181B a=0.78` | 1 | 0 | background |
| C0258 | `#CBD2D8` | 1 | 0 | border |
| C0294 | `#FFFFFF a=0.96` | 1 | 0 | background |
| C0377 | `#D1E7DD` | 1 | 0 | background |
| C0387 | `#EDF7EE` | 1 | 0 | background |
| C0636 | `#6B8A99` | 1 | 0 | text |
| C0666 | `#8A97A2` | 1 | 0 | text |
| C0713 | `#B8E0BE` | 1 | 0 | border |
| C0745 | `#D6B23C` | 1 | 0 | text |
| C0817 | `#EEF8EE` | 1 | 0 | background |
| C0913 | `#FFF9E9` | 1 | 0 | background |

### 1d. Spacing gaps (reported, not ratcheted, no new spacing token)

60 distinct values; 1,598 findings across 190 of 1,423 in-scope files scanned. Largest: 6px (323), 10px (321), 2px (146), 14px (139), 18px (101). Full list with IDs: `decisions/spacing-reading-01.md`.

### 1e. Other items for Aleem

- **A2 candidate (not allow-listed until Aleem confirms):** `frontend/src/components/portal/CoryMark.tsx` (shared): `#2D3748` (line 11, fill), `#EAEEF4`.
- **Flagged DS tokens (ruling 3 C):** `--action-bg` and `--action-green-bg` are out of date against DS PR #1. `#5BA63C` background matches `--action-green-bg` (25 role uses) and is held under EX-5.
- **Bridge literals left open:** 7 `--bs-btn-*-color` literals in `brand-bridge.css` (R0 §2.2 gives no D3 role).
- **Unresolved occurrences:** §4 below, by exception ID.

## 2. Drift count (copy-lint baseline shape)

**Ratcheted colour line: 2,154** (2,154 findings across 209 of 1,423 in-scope files scanned; 929 shared, 1,225 admin-only).

| Outcome | Occurrences | Files |
|---|---|---|
| exact | 21 | 9 |
| exact-ambiguous | 513 | 111 |
| near | 211 | 55 |
| gap | 1,407 | 168 |
| unclassified | 2 | 2 |
| **total** | **2,154** | **209** |

Multi-role occurrences are counted once, under the least-resolved of their roles (gap before near before exact-ambiguous before exact). `unclassified` is C0417, a computed `hsl()` (R0 §3.2).

Reported, not ratcheted:

| Line | Count | Denominator |
|---|---|---|
| Spacing (OQ7) | 3,342: exact `--space-N` 1,469, A6 zero 275, gap 1,598 | across 233 of 1,423 files |
| Dark-only | 18 | 18 findings across 2 of 1,423 in-scope files scanned |
| Dataviz (A1) | 52: exact chart token 10, gap 42 | 52 findings across 9 of 1,423 in-scope files scanned |
| Preview strings (D6) | 215: exact 19, exact-ambiguous 68, near 81, gap 47 | 215 findings across 4 of 1,423 in-scope files scanned |
| Legacy references (D9) | 1,129 `var()` reads of 93 legacy-only names | in 104 of 1,423 files |
| Allow-listed (A3 comments) | 70 | 70 findings across 22 of 1,423 in-scope files scanned |
| Open: bridge literals | 7 | 7 findings across 1 of 1,423 in-scope files scanned |

## 3. Substitution patch (exact, admin-only, live colour line only)

`L1-substitution-patch-48fb4906.diff`: 17 substitutions in 6 files. **Not applied, committed to the platform, or pushed.** Each replaces the literal with the single D3 token the rule names. Held back: exact matches on `--border-focus`, `--action-*` (EX-5/EX-9), dataviz, D6 preview strings, shared files and spacing (report-only).

Needs a hand edit (the literal appears more than once on the line):

- frontend/src/pages/admin/orchestration/TimelineEditorTab.tsx:1107 `#1A1A1A` → `var(--surface-inverse)` (literal appears 2× on the line)

## 4. Unresolved (held for Aleem, not classified)

1,358 findings across 93 of 1,423 in-scope files scanned. Kept under their exception IDs (`exception-register.md`); not counted as drift until decided.

| Exception | Occurrences | Files |
|---|---|---|
| EX-1a | 446 | 20 |
| EX-2 | 313 | 14 |
| EX-6 | 201 | 1 |
| EX-7 | 119 | 33 |
| EX-8 | 103 | 18 |
| EX-1b | 60 | 7 |
| EX-5 | 53 | 14 |
| EX-11 | 40 | 4 |
| EX-3 | 19 | 12 |
| EX-5/EX-9 | 4 | 3 |

## 5. Reconciliation (R0 §3.7)

Names in an authored layer and in the vendored DS with different values: 9, all radius, shadow or font (EX-10). **No colour token differs.** Copy-drift candidates (legacy-only colour within ΔE 3 of a DS value): `--amber-bg` and `--status-partial-bg` `#FDF4E6` vs `#FCF1DD` (2.35); `--heat-0` `#EEF1F5` vs `#EAF2F6` (2.28); `--track-project` `#DC2626` vs `#E5121D` (1.82). Detail: `independent-outputs.json`.

## 6. Contract snapshot and §7.1 change report

`contract-snapshot.json`: 4 layers in load order (legacy `tokens.css` 101, vendored DS 210, `colaberry-platform-tokens.css` 5, `brand-bridge.css :root` 43), 330 names, every effective light value. The signed R0 describes three layers; the fourth appeared between sign-off and scan, with no colour value changed. Comparison baseline is the vendored DS copy (ruling 3 C, D0); the DS sync source is a separate discrepancy and was not used.

## 7. Files in this evidence set

| File | Content |
|---|---|
| `L1-inventory-48fb4906.csv` | Ranked inventory: every occurrence with file, line, raw, normalised value, line, outcome, roles, candidates, layer, admin-only/shared, exception ID |
| `L1-substitution-patch-48fb4906.diff` | Substitution patch, not applied |
| `decisions/` | One decision per distinct value (colour and spacing) |
| `exception-register.md` | EX-1a to EX-11 |
| `contract-snapshot.json, independent-outputs.json` | Contract snapshot, fallbacks, reconciliation, A2, D9 |
| `L1-run-log.md` | Steps, time, judgment calls, workflow differences |

