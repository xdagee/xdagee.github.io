"""Staged live-site technical SEO patcher for xdagee.github.io.

SAFE BY DEFAULT: runs in --dry-run mode unless --apply is explicitly passed.
Never modifies root production files until the user approves cutover.
"""
import argparse
import json
import re
import shutil
from pathlib import Path

ROOT = Path(r"d:\Documents\GitHub\xdagee.github.io")
STAGING = ROOT / "preview" / "seo-staging"
OG_SRC = ROOT / "preview" / "assets" / "og"
ORIGIN = "https://xdagee.github.io"

PERSON_NODE = {
    "@type": "Person",
    "@id": f"{ORIGIN}/#person",
    "name": "Prince Boateng Asare",
    "url": f"{ORIGIN}/",
    "email": "mailto:maprincegee@gmail.com",
    "image": f"{ORIGIN}/images/og/home.png",
    "jobTitle": "AI Technical Fellow & UI/UX Specialist",
    "worksFor": {"@type": "Organization", "name": "STEMAIDE Africa"},
    "sameAs": [
        "https://github.com/xdagee",
        "https://www.linkedin.com/in/prince-boateng-asare",
        "https://x.com/iamprinceba",
        "https://www.instagram.com/iamprinceba",
        "https://www.facebook.com/iamprinceba",
    ],
}

PAGE_PATCHES = {
    "index.html": {
        "canonical": f"{ORIGIN}/",
        "title": "Prince Boateng Asare | Creative Directing Reformer",
        "description": "Portfolio of Prince Boateng Asare — AI Technical Fellow, CEO of STEMAIDE Africa, and 3x founder organizing chaos into logical systems.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/home.png",
        "og_image_alt": "Prince Boateng Asare — Creative Directing Reformer, 7+ years ICT and UX, 500+ youth trained, AAA+ accessibility craft",
        "fix_h1_space": True,
        "schema": {
            "@context": "https://schema.org",
            "@graph": [
                PERSON_NODE,
                {
                    "@type": "WebSite",
                    "@id": f"{ORIGIN}/#website",
                    "url": f"{ORIGIN}/",
                    "name": "Prince Boateng Asare",
                    "publisher": {"@id": f"{ORIGIN}/#person"},
                },
            ],
        },
    },
    "about.html": {
        "canonical": f"{ORIGIN}/about",
        "title": "About Prince Boateng Asare — AI Fellow, UX Lead & 3x Founder",
        "description": "Curriculum vitae of Prince Boateng Asare — AI Technical Fellow In-Residence, CEO of STEMAIDE Africa, UX specialist, and 3x founder across Africa.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/home.png",
        "og_image_alt": "Prince Boateng Asare CV and background — AI Technical Fellow, CEO of STEMAIDE Africa, 3x founder",
    },
    "contact.html": {
        "canonical": f"{ORIGIN}/contact",
        "title": "Contact Prince Boateng Asare — UX & Engineering Consulting",
        "description": "Get in touch with Prince Boateng Asare for web applications, Flutter mobile apps, UX research, or technical consulting. Typical response: 24-48 hours.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/home.png",
        "og_image_alt": "Contact Prince Boateng Asare for UX design and engineering consulting",
    },
    "projects.html": {
        "canonical": f"{ORIGIN}/projects",
        "title": "Projects & Case Studies | Prince Boateng Asare",
        "description": "Selected UX design, mobile app, enterprise engineering, and R&D case studies by Prince Boateng Asare with measurable outcomes.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/home.png",
        "og_image_alt": "Selected UX and engineering case studies by Prince Boateng Asare",
    },
    "projects/rawsrc-commodities-marketplace.html": {
        "canonical": f"{ORIGIN}/projects/rawsrc-commodities-marketplace",
        "title": "rawsrc UX Case Study (AAA+ A11y) | Prince Boateng Asare",
        "description": "Transparent commodities marketplace achieving 100% POST CTA conversion, 80% user agreeability, and WebAIM AAA+ accessibility.",
        "og_type": "article",
        "og_image": f"{ORIGIN}/images/og/rawsrc.png",
        "og_image_alt": "rawsrc commodities marketplace case study — 100% CTA conversion, AAA+ color contrast, 80% user agreeability",
    },
    "projects/payall-payment-app.html": {
        "canonical": f"{ORIGIN}/projects/payall-payment-app",
        "title": "payall Mobile Payment App UX | Prince Boateng Asare",
        "description": "Mobile payment app uniting local shop lookup, price comparison, and checkout around Efficiency, Convenience, and Less Hustle.",
        "og_type": "article",
        "og_image": f"{ORIGIN}/images/og/payall.png",
        "og_image_alt": "payall mobile payment app UX case study — Locate, Compare, and Pay flow for Flutter",
    },
    "projects/wenotek-training-platform.html": {
        "canonical": f"{ORIGIN}/projects/wenotek-training-platform",
        "title": "WENOTEK Training Platform | Prince Boateng Asare",
        "description": "Enterprise software delivery, technical writing, and Flutter mentorship training 300 youth in mobile development at WENOTEK.",
        "og_type": "article",
        "og_image": f"{ORIGIN}/images/og/wenotek.png",
        "og_image_alt": "WENOTEK Training Platform case study — 300 youth trained in Flutter across Build, Teach, and Write pillars",
    },
    "projects/aiti-kace-rd.html": {
        "canonical": f"{ORIGIN}/projects/aiti-kace-rd",
        "title": "AITI-KACE R&D Case Study | Prince Boateng Asare",
        "description": "National ICT capacity building, eTransform/World Bank teacher training, HR systems engineering, and UX research at AITI-KACE.",
        "og_type": "article",
        "og_image": f"{ORIGIN}/images/og-image.png",
        "og_image_alt": "AITI-KACE Research and Development case study by Prince Boateng Asare",
    },
    "design-lab.html": {
        "canonical": f"{ORIGIN}/design-lab",
        "title": "Identity Design Lab | Prince Boateng Asare",
        "description": "Three programmed SVG brand identity philosophies — Structural Reformer, Absolute Clarity (selected Swiss style), and Digital Architect.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/identity-design-lab.png",
        "og_image_alt": "Identity Design Lab — three PB monogram concepts with Absolute Clarity selected",
    },
    "projects/identity-design-lab.html": {
        "canonical": f"{ORIGIN}/design-lab",
        "robots_override": "noindex, follow",
        "meta_refresh": f"0; url={ORIGIN}/design-lab",
    },
    "insights.html": {
        "canonical": f"{ORIGIN}/insights",
        "title": "Insights & Strategy | Prince Boateng Asare",
        "description": "Essays on design systems, software architecture, and bridging executive strategy with technical precision.",
        "og_type": "website",
        "og_image": f"{ORIGIN}/images/og/home.png",
        "og_image_alt": "Insights on design systems and software architecture by Prince Boateng Asare",
    },
    "insights/architecture-of-dual-personality.html": {
        "canonical": f"{ORIGIN}/insights/architecture-of-dual-personality",
        "title": "Architecture of a Dual Personality | Prince Boateng Asare",
        "description": "How one state-driven mode switch lets a senior engineer's portfolio serve both Executive ROI outcomes and Technical code architecture.",
        "og_type": "article",
        "article_published": "2026-02-06",
        "article_section": "Design Systems",
        "og_image": f"{ORIGIN}/images/og/dual-personality.png",
        "og_image_alt": "The Architecture of a Dual Personality — Executive ROI mode vs Technical code and tokens mode",
        "schema": {
            "@context": "https://schema.org",
            "@graph": [
                PERSON_NODE,
                {
                    "@type": "TechArticle",
                    "headline": "The Architecture of a Dual Personality",
                    "datePublished": "2026-02-06",
                    "dateModified": "2026-02-06",
                    "author": {"@id": f"{ORIGIN}/#person"},
                    "publisher": {"@id": f"{ORIGIN}/#person"},
                    "image": f"{ORIGIN}/images/og/dual-personality.png",
                    "mainEntityOfPage": f"{ORIGIN}/insights/architecture-of-dual-personality",
                },
            ],
        },
    },
    "404.html": {"robots_override": "noindex, nofollow"},
    "_not-found.html": {"robots_override": "noindex, nofollow"},
}


def patch_html(html: str, cfg: dict) -> tuple[str, list[str]]:
    changes = []
    if "robots_override" in cfg:
        new_html = re.sub(r'<meta\s+name="robots"\s+content="[^"]*"\s*/?>', "", html, flags=re.I)
        new_html = new_html.replace(
            "</head>",
            f'<meta name="robots" content="{cfg["robots_override"]}"/></head>',
            1,
        )
        if new_html != html:
            changes.append(f'robots -> "{cfg["robots_override"]}"')
            html = new_html

    if "meta_refresh" in cfg and "http-equiv=\"refresh\"" not in html.lower():
        html = html.replace(
            "</head>",
            f'<meta http-equiv="refresh" content="{cfg["meta_refresh"]}"/></head>',
            1,
        )
        changes.append(f'meta-refresh -> "{cfg["meta_refresh"]}"')

    if "title" in cfg:
        html = re.sub(r"<title>[^<]*</title>", f"<title>{cfg['title']}</title>", html, count=1)
        html = re.sub(
            r'<meta\s+property="og:title"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:title" content="{cfg["title"]}"/>',
            html,
            count=1,
        )
        html = re.sub(
            r'<meta\s+name="twitter:title"\s+content="[^"]*"\s*/?>',
            f'<meta name="twitter:title" content="{cfg["title"]}"/>',
            html,
            count=1,
        )
        changes.append(f'title/og/tw -> "{cfg["title"]}"')

    if "description" in cfg:
        html = re.sub(
            r'<meta\s+name="description"\s+content="[^"]*"\s*/?>',
            f'<meta name="description" content="{cfg["description"]}"/>',
            html,
            count=1,
        )
        html = re.sub(
            r'<meta\s+property="og:description"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:description" content="{cfg["description"]}"/>',
            html,
            count=1,
        )
        html = re.sub(
            r'<meta\s+name="twitter:description"\s+content="[^"]*"\s*/?>',
            f'<meta name="twitter:description" content="{cfg["description"]}"/>',
            html,
            count=1,
        )
        changes.append("description/og/tw updated")

    if "canonical" in cfg:
        if 'property="og:url"' in html:
            html = re.sub(
                r'<meta\s+property="og:url"\s+content="[^"]*"\s*/?>',
                f'<meta property="og:url" content="{cfg["canonical"]}"/>',
                html,
                count=1,
            )
        else:
            html = html.replace(
                "</head>",
                f'<meta property="og:url" content="{cfg["canonical"]}"/></head>',
                1,
            )
        changes.append(f'og:url -> "{cfg["canonical"]}"')

    if "og_type" in cfg:
        html = re.sub(
            r'<meta\s+property="og:type"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:type" content="{cfg["og_type"]}"/>',
            html,
            count=1,
        )
        changes.append(f'og:type -> "{cfg["og_type"]}"')

    if "article_published" in cfg and 'property="article:published_time"' not in html:
        extra = (
            f'<meta property="article:published_time" content="{cfg["article_published"]}"/>'
            f'<meta property="article:author" content="Prince Boateng Asare"/>'
            f'<meta property="article:section" content="{cfg["article_section"]}"/>'
        )
        html = html.replace("</head>", extra + "</head>", 1)
        changes.append("added article:* meta")

    if "og_image" in cfg:
        html = re.sub(
            r'<meta\s+property="og:image"\s+content="[^"]*"\s*/?>',
            f'<meta property="og:image" content="{cfg["og_image"]}"/>',
            html,
            count=1,
        )
        html = re.sub(
            r'<meta\s+name="twitter:image"\s+content="[^"]*"\s*/?>',
            f'<meta name="twitter:image" content="{cfg["og_image"]}"/>',
            html,
            count=1,
        )
        for pat in (
            r'<meta\s+property="og:image:type"\s+content="[^"]*"\s*/?>',
            r'<meta\s+property="og:image:alt"\s+content="[^"]*"\s*/?>',
            r'<meta\s+name="twitter:site"\s+content="[^"]*"\s*/?>',
            r'<meta\s+name="twitter:creator"\s+content="[^"]*"\s*/?>',
            r'<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*/?>',
        ):
            html = re.sub(pat, "", html, flags=re.I)
        extras = (
            f'<meta property="og:image:type" content="image/png"/>'
            f'<meta property="og:image:alt" content="{cfg["og_image_alt"]}"/>'
            f'<meta name="twitter:site" content="@iamprinceba"/>'
            f'<meta name="twitter:creator" content="@iamprinceba"/>'
            f'<meta name="twitter:image:alt" content="{cfg["og_image_alt"]}"/>'
        )
        html = html.replace("</head>", extras + "</head>", 1)
        changes.append(f'og/tw image -> "{cfg["og_image"]}" + alt/creator')

    if cfg.get("fix_h1_space"):
        html = html.replace("Prince Boateng<br/>", "Prince Boateng <br/>")
        changes.append("fixed H1 space before <br/>")

    if "schema" in cfg:
        ld = json.dumps(cfg["schema"], separators=(",", ":"))
        html = re.sub(
            r'<script type="application/ld\+json">.*?</script>',
            f'<script type="application/ld+json">{ld}</script>',
            html,
            count=1,
            flags=re.S,
        )
        changes.append("upgraded JSON-LD @graph")

    return html, changes


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true", help="Write changes to root production files.")
    args = parser.parse_args()

    mode = "APPLY" if args.apply else "DRY-RUN"
    print(f"=== Live SEO Patch Plan ({mode}) ===")
    for rel, cfg in PAGE_PATCHES.items():
        path = ROOT / rel
        if not path.exists():
            print(f"[MISSING] {rel}")
            continue
        original = path.read_text(encoding="utf-8", errors="replace")
        updated, changes = patch_html(original, cfg)
        print(f"  {rel}: {', '.join(changes)}")
        if args.apply:
            path.write_text(updated, encoding="utf-8")

    print(f"  robots.txt: copy {STAGING / 'robots.txt'} -> {ROOT / 'robots.txt'}")
    print(f"  sitemap.xml: copy {STAGING / 'sitemap.xml'} -> {ROOT / 'sitemap.xml'}")
    print(f"  images/og/*.png: copy 6 cards from {OG_SRC} -> {ROOT / 'images' / 'og'}")
    print(f"  apple-touch-icon.png: copy -> {ROOT / 'apple-touch-icon.png'}")
    print(f"  site.webmanifest: copy -> {ROOT / 'site.webmanifest'}")

    if args.apply:
        shutil.copy2(STAGING / "robots.txt", ROOT / "robots.txt")
        shutil.copy2(STAGING / "sitemap.xml", ROOT / "sitemap.xml")
        shutil.copy2(STAGING / "site.webmanifest", ROOT / "site.webmanifest")
        shutil.copy2(ROOT / "preview" / "apple-touch-icon.png", ROOT / "apple-touch-icon.png")
        dest_og = ROOT / "images" / "og"
        dest_og.mkdir(parents=True, exist_ok=True)
        for png in OG_SRC.glob("*.png"):
            shutil.copy2(png, dest_og / png.name)
        print("Applied all staged live-site SEO fixes.")
    else:
        print("\nDry-run complete. Zero root production files were modified.")


if __name__ == "__main__":
    main()
