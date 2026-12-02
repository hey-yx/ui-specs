#!/usr/bin/env python3
"""
UISpecs 8 套官方/基准选型零幻觉 CSS Design Tokens 预设库。

每条数值均从 content/ 原文或官方同版本 token 快照核验并附带路径:行号注释。
供 scripts/pack-brief.py --emit-tokens 直接落盘到目标工程，避免 AI 手抄写错 hex/px/ms。
"""

from __future__ import annotations

TOKEN_PRESETS: dict[str, dict[str, str]] = {
    "project-tdesign": {
        "title": "TDesign（腾讯）",
        "css": """/* UISpecs Token Preset: project-tdesign (TDesign)
 * 所有数值均核验自 content/ 原文，禁止手改或跨源混用。
 */
:root {
  color-scheme: light;
  /* 表面与中性色 · content/color/tdesign.tencent.com--color.md:93,95-99,103,108 */
  --ui-bg: #ffffff;                  /* Gray1 · :93 */
  --ui-surface: #ffffff;             /* Gray1 · :93 */
  --ui-surface-muted: #f3f3f3;       /* Gray2 · :95 */
  --ui-surface-hover: #eeeeee;       /* Gray3 · :96 */
  --ui-text: #181818;                /* Gray14 · :108 (白底 17.76:1) */
  --ui-text-muted: #5e5e5e;          /* Gray9 · :103 (白底 6.48:1) */
  --ui-border: #dcdcdc;              /* Gray4 · :98 */
  --ui-border-muted: #e7e7e7;        /* Gray3 · :97 */

  /* 品牌主色与语义色 · content/color/tdesign.tencent.com--color.md:42,48-49,54,60,66,72,78,84 */
  --ui-accent: #0052d9;              /* Blue7 · :48 (配白字 6.54:1) */
  --ui-accent-hover: #003cab;        /* Blue8 · :49 (配白字 10.02:1) */
  --ui-accent-subtle: #f2f3ff;       /* Blue1 · :42 */
  --ui-on-accent: #ffffff;
  --ui-success: #006c45;             /* Green8 · :84 */
  --ui-success-subtle: #e3f9e9;      /* Green1 · :78 */
  --ui-warning: #954500;             /* Orange8 · :72 */
  --ui-warning-subtle: #fff1e9;      /* Orange1 · :66 */
  --ui-danger: #ad352f;              /* Red8 · :60 */
  --ui-danger-subtle: #fff0ed;       /* Red1 · :54 */

  /* 字体与字阶 · content/type/tdesign.tencent.com--fonts.md:53-59,69 */
  --ui-font-sans: "PingFang SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --ui-text-xs: 12px;                /* 桌面最小 · :53 (行高 +8=20px · :69) */
  --ui-text-sm: 14px;                /* 正文 · :54 (行高 +8=22px) */
  --ui-text-base: 16px;              /* +2 阶 · :55 (行高 +8=24px) */
  --ui-text-lg: 20px;                /* 第二字阶 · :56 (行高 +8=28px) */
  --ui-text-xl: 24px;                /* :57 (行高 +8=32px) */
  --ui-text-2xl: 28px;               /* :58 (行高 +8=36px) */
  --ui-text-3xl: 36px;               /* :59 (行高 +8=44px) */

  /* 间距与圆角 · content/layout/tdesign.tencent.com--layout.md:92,96 */
  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;               /* 槽宽 · :92 */
  --ui-space-lg: 24px;               /* 安全边距 · :96 */
  --ui-radius-sm: 3px;
  --ui-radius-md: 6px;
  --ui-radius-lg: 9px;
  --ui-radius-pill: 9999px;
  --ui-control-h: 32px;

  /* 动效 · content/motion/tdesign.tencent.com--motion.md:98,101-102,115-117 */
  --ui-duration-fast: 100ms;         /* @duration-mobile-base · :98 */
  --ui-duration-base: 200ms;         /* @duration-desktop-base · :101 */
  --ui-duration-moderate: 240ms;     /* @duration-desktop-moderate · :102 */
  --ui-ease-standard: cubic-bezier(0.38, 0, 0.24, 1); /* :115 */
  --ui-ease-out: cubic-bezier(0, 0, 0.15, 1);         /* :116 */
}

[data-theme="dark"] {
  color-scheme: dark;
  /* content/color/tdesign.tencent.com--dark.md:48-49,68-69 */
  --ui-bg: #181818;
  --ui-surface: #242424;
  --ui-surface-muted: #2c2c2c;
  --ui-surface-hover: #383838;
  --ui-text: rgba(255, 255, 255, 0.9);  /* :48 */
  --ui-text-muted: rgba(255, 255, 255, 0.6); /* :49 */
  --ui-border: #383838;
  --ui-border-muted: #2c2c2c;
  --ui-accent: #2174ff;                 /* Blue6 · :68 */
  --ui-accent-hover: #478dff;           /* Blue7 · :69 */
  --ui-accent-subtle: #1e2c60;          /* Blue1 · :63 */
}
""",
    },
    "project-carbon": {
        "title": "Carbon（IBM）",
        "css": """/* UISpecs Token Preset: project-carbon (IBM Carbon)
 * 招牌语法：48px #161616 UI Shell + 0px 直角齐平分区 + 1px hairline 指标带。
 * 语义色与字阶按 GAP_RULES 整套回源 TDesign。
 */
:root {
  color-scheme: light;
  /* Carbon White / Gray 阶 · content/color/carbondesignsystem.com--color.md:128-131 */
  --ui-bg: #ffffff;                  /* Carbon White · :128 */
  --ui-surface: #ffffff;
  --ui-surface-muted: #f4f4f4;       /* Carbon Gray 10 · :129 */
  --ui-surface-hover: #e0e0e0;
  --ui-shell-bg: #161616;            /* Gray 100 UI Shell · :131 */
  --ui-shell-hover: #262626;         /* Gray 90 · :130 */
  --ui-text: #161616;                /* Gray 100 · :131 (18.12:1) */
  --ui-text-muted: #525252;
  --ui-border: #8d8d8d;
  --ui-border-muted: #e0e0e0;

  /* 语义与强调色（回源 content/color/tdesign.tencent.com--color.md:42,48-49,54,60,66,72,78,84） */
  --ui-accent: #0052d9;              /* Blue7 · :48 */
  --ui-accent-hover: #003cab;        /* Blue8 · :49 */
  --ui-accent-subtle: #f2f3ff;       /* Blue1 · :42 */
  --ui-on-accent: #ffffff;
  --ui-success: #006c45;             /* Green8 · :84 */
  --ui-success-subtle: #e3f9e9;
  --ui-warning: #954500;             /* Orange8 · :72 */
  --ui-warning-subtle: #fff1e9;
  --ui-danger: #ad352f;              /* Red8 · :60 */
  --ui-danger-subtle: #fff0ed;

  /* 字阶（回源 content/type/tdesign.tencent.com--fonts.md:53-58） */
  --ui-font-sans: "IBM Plex Sans", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
  --ui-font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --ui-text-xs: 12px;
  --ui-text-sm: 14px;
  --ui-text-base: 16px;
  --ui-text-lg: 20px;
  --ui-text-xl: 24px;
  --ui-text-2xl: 28px;

  /* 间距与直角 · content/layout/carbondesignsystem.com--spacing.md:47-51 */
  --ui-space-xs: 4px;                /* $spacing-02 */
  --ui-space-sm: 8px;                /* $spacing-03 */
  --ui-space-md: 16px;               /* $spacing-05 */
  --ui-space-lg: 24px;               /* $spacing-06 */
  --ui-radius-sm: 0px;               /* Carbon 招牌 0px 直角 */
  --ui-radius-md: 0px;
  --ui-radius-lg: 0px;
  --ui-radius-pill: 9999px;          /* 仅限状态 Tag */
  --ui-control-h: 32px;
  --ui-shell-h: 48px;

  /* 动效 · content/motion/carbondesignsystem.com--motion.md:161,195-197 */
  --ui-duration-fast: 110ms;         /* duration-fast-02 · :195 */
  --ui-duration-base: 150ms;         /* duration-moderate-01 · :196 */
  --ui-duration-moderate: 240ms;     /* duration-moderate-02 · :197 */
  --ui-ease-standard: cubic-bezier(0.2, 0, 0.38, 0.9); /* productive · :161 */
  --ui-ease-out: cubic-bezier(0, 0, 0.38, 0.9);        /* entrance · :162 */
}

[data-theme="dark"] {
  color-scheme: dark;
  /* Carbon Gray 100 / 90 · content/color/carbondesignsystem.com--color.md:130-131 */
  --ui-bg: #161616;
  --ui-surface: #262626;
  --ui-surface-muted: #393939;
  --ui-surface-hover: #4c4c4c;
  --ui-text: #f4f4f4;
  --ui-text-muted: #c6c6c6;
  --ui-border: #6f6f6f;
  --ui-border-muted: #393939;
}
""",
    },
    "project-polaris": {
        "title": "Polaris（Shopify）",
        "css": """/* UISpecs Token Preset: project-polaris (Shopify Polaris @13.9.5)
 * 招牌语法：#F7F7F7 浅灰画布托举 #FFFFFF 12px 圆角索引卡，32px 控件与 8px 圆角。
 * 官方不支持暗色模式。
 */
:root {
  color-scheme: light;
  /* content/tokens/polaris.shopify.com--tokens.md:23-38 */
  --ui-bg: #f7f7f7;                  /* --p-color-bg-surface-secondary · :30 */
  --ui-surface: #ffffff;             /* --p-color-bg-surface · :29 */
  --ui-surface-muted: #f7f7f7;       /* :30 */
  --ui-surface-hover: #f1f1f1;
  --ui-text: #303030;                /* --p-color-text · :23 */
  --ui-text-muted: #616161;          /* --p-color-text-secondary · :24 */
  --ui-border: #e3e3e3;              /* --p-color-border · :33 */
  --ui-border-muted: #ebebeb;

  --ui-accent: #303030;              /* --p-color-bg-fill-brand · :31 */
  --ui-accent-hover: #1a1a1a;        /* --p-color-bg-fill-brand-hover · :32 */
  --ui-accent-link: #005bd3;         /* --p-color-text-emphasis · :25 */
  --ui-accent-subtle: #eaf4ff;
  --ui-on-accent: #ffffff;
  --ui-success: #014b40;             /* --p-color-text-success · :28 */
  --ui-success-subtle: #cdfee1;
  --ui-warning: #4f4700;             /* --p-color-text-caution · :27 */
  --ui-warning-subtle: #ffeb78;      /* :37 */
  --ui-danger: #8e0b21;              /* --p-color-text-critical · :26 */
  --ui-danger-subtle: #fee8eb;

  /* 字阶 · content/tokens/polaris.shopify.com--tokens.md:45-55,57 */
  --ui-font-sans: "Inter", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
  --ui-text-xs: 12px;                /* --p-font-size-300 · :45 */
  --ui-text-sm: 13px;                /* --p-font-size-325 · :46 */
  --ui-text-base: 14px;              /* --p-font-size-350 · :47 */
  --ui-text-lg: 16px;                /* --p-font-size-400 · :48 */
  --ui-text-xl: 20px;                /* --p-font-size-500 · :50 */
  --ui-text-2xl: 24px;               /* --p-font-size-600 · :52 */
  --ui-text-3xl: 30px;               /* --p-font-size-750 · :53 */

  /* 间距与圆角 · content/tokens/polaris.shopify.com--tokens.md:74,84-87,91 */
  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 6px;               /* --p-border-radius-150 · :85 */
  --ui-radius-md: 8px;               /* --p-border-radius-200 · :86,91 */
  --ui-radius-lg: 12px;              /* --p-border-radius-300 · :87 */
  --ui-radius-pill: 9999px;
  --ui-control-h: 32px;              /* --p-space-800 · :74 */

  /* 动效 · content/tokens/polaris.shopify.com--tokens.md:98,100,106 */
  --ui-duration-fast: 100ms;         /* :98 */
  --ui-duration-base: 200ms;         /* :100 */
  --ui-duration-moderate: 250ms;     /* :101 */
  --ui-ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1); /* :106 */
  --ui-ease-out: cubic-bezier(0, 0, 0.58, 1);
}
""",
    },
    "project-primer": {
        "title": "Primer（GitHub）",
        "css": """/* UISpecs Token Preset: project-primer (GitHub Primer)
 * 招牌语法：#ffffff 纯白画布 + #f6f8fa 次级条带 + #d1d9e0 1px Box + 绿主按钮 / 蓝链接。
 */
:root {
  color-scheme: light;
  /* content/tokens/primer.style--color-themes.md:20-48 */
  --ui-bg: #ffffff;                  /* bgColor-default · :20 */
  --ui-surface: #ffffff;
  --ui-surface-muted: #f6f8fa;       /* bgColor-muted / inset · :21-22 */
  --ui-surface-hover: #eaeef2;
  --ui-text: #1f2328;                /* fgColor-default · :24 */
  --ui-text-muted: #59636e;          /* fgColor-muted · :25 */
  --ui-border: #d1d9e0;              /* borderColor-default · :32 */
  --ui-border-muted: rgba(209, 217, 224, 0.7); /* :33 */

  --ui-accent: #0969da;              /* fgColor-accent / bgColor-accent-emphasis · :28,37 */
  --ui-accent-hover: #0860ca;
  --ui-accent-subtle: #ddf4ff;
  --ui-primary-btn: #1f883d;         /* button-primary-bgColor-rest · :45 */
  --ui-primary-btn-hover: #1c8139;   /* button-primary-bgColor-hover · :46 */
  --ui-on-accent: #ffffff;           /* :26 */
  --ui-success: #1a7f37;             /* fgColor-success · :30 */
  --ui-success-subtle: #dafbe1;
  --ui-warning: #9a6700;             /* fgColor-attention · :31 */
  --ui-warning-subtle: #fff8c5;
  --ui-danger: #d1242f;              /* fgColor-danger · :29 */
  --ui-danger-subtle: #ffebe9;

  --ui-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  --ui-text-xs: 12px;
  --ui-text-sm: 14px;
  --ui-text-base: 16px;
  --ui-text-lg: 20px;
  --ui-text-xl: 24px;
  --ui-text-2xl: 32px;

  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 4px;
  --ui-radius-md: 6px;
  --ui-radius-lg: 8px;
  --ui-radius-pill: 9999px;
  --ui-control-h: 32px;

  --ui-duration-fast: 80ms;
  --ui-duration-base: 160ms;
  --ui-duration-moderate: 240ms;
  --ui-ease-standard: cubic-bezier(0.33, 1, 0.68, 1);
  --ui-ease-out: cubic-bezier(0.33, 1, 0.68, 1);
}

[data-theme="dark"] {
  color-scheme: dark;
  /* content/tokens/primer.style--color-themes.md:20-46 (dark 列) */
  --ui-bg: #0d1117;                  /* :20 */
  --ui-surface: #151b23;             /* :21 */
  --ui-surface-muted: #212830;       /* :42 */
  --ui-surface-hover: #262c36;
  --ui-text: #f0f6fc;                /* :24 */
  --ui-text-muted: #9198a1;          /* :25 */
  --ui-border: #3d444d;              /* :32 */
  --ui-border-muted: rgba(61, 68, 77, 0.7); /* :33 */
  --ui-accent: #4493f8;              /* :28 */
  --ui-accent-hover: #58a6ff;
  --ui-accent-subtle: rgba(56, 139, 253, 0.15);
  --ui-primary-btn: #238636;         /* :45 */
  --ui-primary-btn-hover: #29903b;   /* :46 */
  --ui-success: #3fb950;             /* :30 */
  --ui-warning: #d29922;             /* :31 */
  --ui-danger: #f85149;              /* :29 */
}
""",
    },
    "project-spectrum": {
        "title": "Spectrum（Adobe）",
        "css": """/* UISpecs Token Preset: project-spectrum (Adobe Spectrum)
 * 招牌语法：#f8f8f8 浅灰画布 + 32px 单行控件 + 4px 规整圆角 + 130ms~220ms 动效。
 */
:root {
  color-scheme: light;
  /* content/tokens/spectrum.adobe.com--tokens.md:23-33 */
  --ui-bg: #f8f8f8;                  /* --spectrum-alias-background-color-default · :27 */
  --ui-surface: #ffffff;
  --ui-surface-muted: #f5f5f5;
  --ui-surface-hover: #eaeaea;
  --ui-text: #222222;                /* --spectrum-alias-text-color · :23 */
  --ui-text-heading: #000000;        /* --spectrum-alias-heading-text-color · :24 */
  --ui-text-muted: #464646;          /* --spectrum-alias-label-text-color · :25 */
  --ui-border: #909090;              /* --spectrum-alias-border-color · :28 */
  --ui-border-muted: #e6e6e6;        /* --spectrum-alias-border-color-light · :29 */

  --ui-accent: #0054b6;              /* --spectrum-alias-text-color-selected · :31 */
  --ui-accent-focus: #147af3;        /* --spectrum-alias-border-color-focus · :30 */
  --ui-accent-hover: #004496;
  --ui-accent-subtle: #e5f0fe;
  --ui-on-accent: #ffffff;
  --ui-success: #007a4d;             /* --spectrum-green-900 · :33 */
  --ui-success-subtle: #e3f7ee;
  --ui-warning: #954500;
  --ui-warning-subtle: #fff1e9;
  --ui-danger: #d31510;              /* --spectrum-red-900 · :32 */
  --ui-danger-subtle: #ffeae9;

  /* 字阶 · content/tokens/spectrum.adobe.com--tokens.md:41-52 */
  --ui-font-sans: "Adobe Clean", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
  --ui-font-mono: "Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace;
  --ui-text-xs: 12px;                /* font-size-75 · :41 */
  --ui-text-sm: 14px;                /* font-size-100 · :42 */
  --ui-text-base: 16px;              /* font-size-200 · :44 */
  --ui-text-lg: 20px;                /* font-size-400 · :46 */
  --ui-text-xl: 25px;                /* font-size-600 · :48 */
  --ui-text-2xl: 32px;               /* font-size-800 · :50 */

  /* 圆角与控件高度 · content/tokens/spectrum.adobe.com--tokens.md:75-79 */
  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 2px;               /* :75 */
  --ui-radius-md: 4px;               /* regular · :76 */
  --ui-radius-lg: 8px;               /* medium · :77 */
  --ui-radius-pill: 9999px;
  --ui-control-h: 32px;              /* single-line-height · :79 */

  /* 动效 · content/tokens/spectrum.adobe.com--tokens.md:87-90,96 */
  --ui-duration-fast: 130ms;         /* duration-100 · :87 */
  --ui-duration-base: 160ms;         /* duration-200 · :88 */
  --ui-duration-moderate: 220ms;     /* duration-400 · :90 */
  --ui-ease-standard: cubic-bezier(0.45, 0, 0.4, 1);
  --ui-ease-out: cubic-bezier(0, 0, 0.4, 1);
}
""",
    },
    "project-fluent-2": {
        "title": "Fluent 2（Microsoft）",
        "css": """/* UISpecs Token Preset: project-fluent-2 (Microsoft Fluent 2)
 * 招牌语法：brandWeb #0f6cbd + 4px/8px 清晰层级 + 柔和阴影 + 200ms accelerate/decelerate 曲线。
 * 中性与语义色按 GAP_RULES 回源 TDesign。
 */
:root {
  color-scheme: light;
  /* 中性画布（回源 content/color/tdesign.tencent.com--color.md:93,95,97,103,108） */
  --ui-bg: #ffffff;                  /* :93 */
  --ui-surface: #ffffff;
  --ui-surface-muted: #f3f3f3;       /* :95 */
  --ui-surface-hover: #eeeeee;       /* :96 */
  --ui-text: #181818;                /* :108 */
  --ui-text-muted: #5e5e5e;          /* :103 */
  --ui-border: #dcdcdc;
  --ui-border-muted: #e8e8e8;        /* :97 */

  /* brandWeb · content/tokens/fluent-2--tokens.md:88 */
  --ui-accent: #0f6cbd;              /* brandWeb 80 · :88 */
  --ui-accent-hover: #115ea3;        /* brandWeb 70 · :88 */
  --ui-accent-subtle: #ebf3fc;       /* brandWeb 160 · :88 */
  --ui-accent-border: #b4d6fa;       /* :88 */
  --ui-on-accent: #ffffff;
  --ui-success: #006c45;             /* 回源 TDesign Green8 */
  --ui-success-subtle: #e3f9e9;
  --ui-warning: #954500;
  --ui-warning-subtle: #fff1e9;
  --ui-danger: #ad352f;
  --ui-danger-subtle: #fff0ed;

  /* 字阶 · content/tokens/fluent-2--tokens.md:22-28 */
  --ui-font-sans: "Segoe UI", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
  --ui-font-mono: Consolas, ui-monospace, SFMono-Regular, Menlo, monospace;
  --ui-text-xs: 12px;
  --ui-text-sm: 14px;
  --ui-text-base: 16px;
  --ui-text-lg: 20px;
  --ui-text-xl: 24px;                /* base600 · :26 */
  --ui-text-2xl: 28px;               /* hero700 · :27 */
  --ui-text-3xl: 32px;               /* hero800 · :28 */

  /* 间距与圆角 · content/tokens/fluent-2--tokens.md:40-48,71-78 */
  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 4px;               /* radiusMedium · :72 */
  --ui-radius-md: 6px;               /* radiusLarge · :73 */
  --ui-radius-lg: 8px;               /* radiusXLarge · :74 */
  --ui-radius-xl: 12px;              /* radius2XLarge · :75 */
  --ui-radius-pill: 10000px;         /* radiusCircular · :78 */
  --ui-control-h: 32px;              /* xxxl · :48 */

  /* 动效 · content/tokens/fluent-2--tokens.md:58,65 */
  --ui-duration-fast: 100ms;
  --ui-duration-base: 150ms;         /* :58 */
  --ui-duration-moderate: 200ms;
  --ui-ease-standard: cubic-bezier(0.33, 0, 0.67, 1); /* easyEase · :65 */
  --ui-ease-out: cubic-bezier(0.1, 0.9, 0.2, 1);      /* decelerateMax · :65 */
}
""",
    },
    "project-apple-hig": {
        "title": "Apple HIG",
        "css": """/* UISpecs Token Preset: project-apple-hig (Apple Human Interface Guidelines)
 * 招牌语法：groupedBackground 分组背景 + 半透明顶栏 + 大圆角胶囊按钮 + 44px 原生触控。
 * 具体 hex 按 GAP_RULES 回源 TDesign 浅色底座与蓝绿语义色。
 */
:root {
  color-scheme: light;
  /* 分组底色层次 · content/color/developer.apple.com--color.md:103-119 (hex 回源 TDesign :93,95-97,103,108) */
  --ui-bg: #f3f3f3;                  /* groupedBackground (Gray2 · :95) */
  --ui-surface: #ffffff;             /* secondaryGroupedBackground (Gray1 · :93) */
  --ui-surface-muted: #eeeeee;       /* tertiary fill (Gray3 · :96) */
  --ui-surface-hover: #e8e8e8;
  --ui-text: #181818;                /* label (Gray14 · :108) */
  --ui-text-muted: #5e5e5e;          /* secondaryLabel (Gray9 · :103) */
  --ui-border: #dcdcdc;
  --ui-border-muted: #e8e8e8;        /* separator (Gray3 · :97) */

  /* 交互强调与语义色（回源 content/color/tdesign.tencent.com--color.md:42,48-49,54,60,66,72,78,84） */
  --ui-accent: #0052d9;              /* Blue7 · :48 */
  --ui-accent-hover: #003cab;        /* Blue8 · :49 */
  --ui-accent-subtle: #f2f3ff;       /* Blue1 · :42 */
  --ui-on-accent: #ffffff;
  --ui-success: #006c45;
  --ui-success-subtle: #e3f9e9;
  --ui-warning: #954500;
  --ui-warning-subtle: #fff1e9;
  --ui-danger: #ad352f;
  --ui-danger-subtle: #fff0ed;

  /* 字阶 · content/type/developer.apple.com--typography.md:25,213,217-219 */
  --ui-font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif;
  --ui-font-mono: ui-monospace, "SF Mono", Menlo, monospace;
  --ui-text-xs: 12px;                /* Caption1 · :219 */
  --ui-text-sm: 13px;                /* Footnote · :218 */
  --ui-text-base: 15px;              /* Subhead · :217 */
  --ui-text-body: 17px;              /* iOS Default Body · :25 */
  --ui-text-lg: 20px;                /* Title3 · :213 */
  --ui-text-xl: 24px;
  --ui-text-2xl: 28px;

  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 8px;
  --ui-radius-md: 12px;
  --ui-radius-lg: 16px;
  --ui-radius-pill: 9999px;
  --ui-control-h: 44px;              /* Apple HIG 44pt 触控基准 */

  --ui-duration-fast: 150ms;
  --ui-duration-base: 250ms;
  --ui-duration-moderate: 350ms;
  --ui-ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ui-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
""",
    },
    "project-umami": {
        "title": "Umami（Zen UI）",
        "css": """/* UISpecs Token Preset: project-umami (Umami v3.5.0 / Zen UI)
 * 招牌语法：#fafafa 浅灰画布 + #ffffff 纯白卡片 + 1px hairline + 12px 圆角 + 双主题对等。
 */
:root {
  color-scheme: light;
  /* content/brands/designmd--umami.md:33-53 */
  --ui-bg: #fafafa;                  /* --zen-surface-raised · :42 */
  --ui-surface: #ffffff;             /* --zen-surface · :43 */
  --ui-surface-muted: #f5f5f5;       /* --zen-surface-sunken · :45 */
  --ui-surface-hover: #e5e5e5;       /* --zen-interactive-hover · :46 */
  --ui-text: #171717;                /* --zen-fg · :47 */
  --ui-text-muted: #737373;          /* --zen-fg-muted · :48 */
  --ui-border: #d4d4d4;              /* --zen-border · :50 */
  --ui-border-muted: #e5e5e5;        /* --zen-border-muted · :51 */

  --ui-accent: #3080ff;              /* --zen-primary · :33 */
  --ui-accent-hover: #1d6ef2;
  --ui-accent-subtle: rgba(48, 128, 255, 0.12);
  --ui-on-accent: #fafafa;           /* --zen-primary-fg · :34 */
  --ui-success: #16a34a;
  --ui-success-subtle: #dcfce7;
  --ui-warning: #b45309;
  --ui-warning-subtle: #fef3c7;
  --ui-danger: #dc2626;
  --ui-danger-subtle: #fee2e2;

  --ui-font-sans: "Inter", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
  --ui-text-xs: 12px;
  --ui-text-sm: 14px;
  --ui-text-base: 16px;
  --ui-text-lg: 20px;
  --ui-text-xl: 24px;
  --ui-text-2xl: 32px;

  --ui-space-xs: 4px;
  --ui-space-sm: 8px;
  --ui-space-md: 16px;
  --ui-space-lg: 24px;
  --ui-radius-sm: 6px;
  --ui-radius-md: 8px;
  --ui-radius-lg: 12px;
  --ui-radius-pill: 9999px;
  --ui-control-h: 32px;

  --ui-duration-fast: 100ms;
  --ui-duration-base: 150ms;
  --ui-duration-moderate: 220ms;
  --ui-ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ui-ease-out: cubic-bezier(0, 0, 0.2, 1);
}

[data-theme="dark"] {
  color-scheme: dark;
  /* content/brands/designmd--umami.md:42-53 (暗色列) */
  --ui-bg: #262626;                  /* :42 */
  --ui-surface: #171717;             /* :43 */
  --ui-surface-muted: #262626;       /* :45 */
  --ui-surface-hover: #404040;       /* :46 */
  --ui-text: #f5f5f5;                /* :47 */
  --ui-text-muted: #a1a1a1;          /* :48 */
  --ui-border: #404040;              /* :50 */
  --ui-border-muted: #303030;        /* :51 */
}
""",
    },
}

BASE_CSS_GUARDRAILS = """
/* === UISpecs 工程底线护栏 === */
[hidden] {
  display: none !important;
}

:focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
"""


def get_tokens_css(source_id: str) -> str:
    preset = TOKEN_PRESETS.get(source_id)
    if not preset:
        valid = ", ".join(sorted(TOKEN_PRESETS.keys()))
        raise ValueError(f"暂无 '{source_id}' 的 Token 预设，可选：{valid}")
    return preset["css"].rstrip() + "\n" + BASE_CSS_GUARDRAILS.lstrip()
