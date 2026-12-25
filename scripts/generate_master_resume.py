"""Generate the comprehensive ATS-friendly Master Resume PDF directly from src/data/portfolioData.ts
and validate that 100% of portfolio skills and core records appear in the PDF's selectable text.
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

ROOT_DIR = Path(__file__).resolve().parent.parent
PORTFOLIO_TS = ROOT_DIR / "src" / "data" / "portfolioData.ts"
OUTPUT_PDF = ROOT_DIR / "public" / "Teju_Priya_Kukkala_Resume.pdf"


def load_portfolio_data() -> dict:
    """Import src/data/portfolioData.ts using Node's native TypeScript support so the PDF
    uses the exact same single source of truth as the React application."""
    node_script = (
        f"import({json.dumps(PORTFOLIO_TS.as_uri())})"
        ".then(m => process.stdout.write(JSON.stringify(m)))"
    )
    res = subprocess.run(
        ["node", "--experimental-strip-types", "-e", node_script],
        cwd=ROOT_DIR,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def draw_page_footer(canvas, doc) -> None:
    """Render clean ATS-friendly page numbering on multi-page Master Resume."""
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#64748B"))
    footer_text = f"Teju Priya Kukkala — Comprehensive Master Resume  |  Page {doc.page}"
    canvas.drawRightString(A4[0] - 15 * mm, 9 * mm, footer_text)
    canvas.restoreState()


def normalize_text(text: str) -> str:
    """Normalize dashes, whitespace, and punctuation for resilient ATS text verification."""
    text = text.replace("\u2013", "-").replace("\u2014", "-").replace("\u2011", "-")
    return re.sub(r"\s+", " ", text).strip().lower()


def build_master_resume_pdf(data: dict, output_path: Path) -> None:
    profile = data["PROFILE"]
    education = data["EDUCATION"]
    experiences = data["EXPERIENCES"]
    projects = data["PROJECTS"]
    skill_groups = data["SKILL_GROUPS"]
    leadership_items = data["LEADERSHIP_ITEMS"]
    cert_categories = data["CERTIFICATION_CATEGORIES"]

    doc = SimpleDocTemplate(
        str(output_path),
        pagesize=A4,
        leftMargin=15 * mm,
        rightMargin=15 * mm,
        topMargin=14 * mm,
        bottomMargin=15 * mm,
        title=f"{profile['name']} - Comprehensive Master Resume",
        author=profile["name"],
        subject=profile["positioningTitle"],
    )

    styles = getSampleStyleSheet()
    navy = colors.HexColor("#1E3A8A")
    slate = colors.HexColor("#0F172A")
    muted = colors.HexColor("#475569")
    rule_light = colors.HexColor("#CBD5E1")

    s_name = ParagraphStyle(
        "Name",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=18,
        leading=22,
        textColor=slate,
    )
    s_tagline = ParagraphStyle(
        "Tagline",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.8,
        leading=13,
        textColor=navy,
        spaceAfter=3,
    )
    s_contact = ParagraphStyle(
        "Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9,
        leading=12.5,
        textColor=muted,
        spaceAfter=6,
    )
    s_section = ParagraphStyle(
        "Section",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10.8,
        leading=14,
        textColor=navy,
        spaceBefore=10,
        spaceAfter=3,
        keepWithNext=True,
    )
    s_entry_title = ParagraphStyle(
        "EntryTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.6,
        leading=13,
        textColor=slate,
        spaceBefore=4,
        spaceAfter=1.5,
        keepWithNext=True,
    )
    s_entry_meta = ParagraphStyle(
        "EntryMeta",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.8,
        leading=12,
        textColor=muted,
        spaceAfter=2,
        keepWithNext=True,
    )
    s_body = ParagraphStyle(
        "Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.3,
        leading=13,
        textColor=slate,
        spaceAfter=3.5,
    )
    s_bullet = ParagraphStyle(
        "Bullet",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.1,
        leading=12.6,
        textColor=slate,
        leftIndent=11,
        firstLineIndent=-7,
        spaceAfter=2,
    )

    story = []

    # Header
    story.append(Paragraph(escape(profile["name"].upper()), s_name))
    story.append(Paragraph(escape(profile["positioningTitle"]), s_tagline))
    contact_line = (
        f"{escape(profile['location'])} &nbsp;|&nbsp; "
        f"{escape(profile['email'])} &nbsp;|&nbsp; "
        f"LinkedIn: linkedin.com/in/tejupriya &nbsp;|&nbsp; "
        f"GitHub: github.com/tejupriyakukkala-creator &nbsp;|&nbsp; "
        f"Portfolio: {escape(profile['portfolioUrl'].replace('https://', ''))}"
    )
    story.append(Paragraph(contact_line, s_contact))
    story.append(HRFlowable(width="100%", thickness=1.4, color=navy, spaceAfter=6))

    # Professional Summary
    story.append(Paragraph("PROFESSIONAL SUMMARY", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    story.append(
        Paragraph(
            "Final-year B.Tech (Artificial Intelligence and Machine Learning) student building practical "
            "AI-powered applications, self-correcting agentic coding and RAG workflows, backend REST APIs, "
            "and full-stack web applications. Experienced across internships, research-track summer programmes, "
            "and structured data and behavioral security pipelines, with strong foundations in debugging, "
            "verification, and system delivery. Comprehensive Master Resume spanning all verified disciplines.",
            s_body,
        )
    )

    # Education
    story.append(Paragraph("EDUCATION", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    edu_block = [
        Paragraph(
            f"<b>{escape(education['institution'])}</b> — {escape(education['period'])}",
            s_entry_title,
        ),
        Paragraph(
            f"{escape(education['degree'])} | CGPA: {escape(education['cgpa'])} "
            f"({escape(education['cgpaNote'])}) | {escape(education['periodNote'])}",
            s_entry_meta,
        ),
    ]
    for hl in education["highlights"]:
        edu_block.append(Paragraph(f"&bull; {escape(hl)}", s_bullet))
    story.append(KeepTogether(edu_block))

    # Comprehensive Technical Skills (dynamically emitted from SKILL_GROUPS)
    story.append(Paragraph("TECHNICAL SKILLS", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    for group in skill_groups:
        items_joined = ", ".join(escape(item) for item in group["items"])
        story.append(
            Paragraph(
                f"<b>{escape(group['title'])}:</b> {items_joined}",
                s_body,
            )
        )

    # Internships, Selected Roles & Technical Programs
    story.append(Paragraph("INTERNSHIPS, SELECTED ROLES &amp; TECHNICAL PROGRAMS", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    for exp in experiences:
        block = [
            Paragraph(
                f"<b>{escape(exp['organization'])}</b> — {escape(exp['roleTitle'])}",
                s_entry_title,
            ),
            Paragraph(
                f"Category: {escape(exp['category'])} | {escape(exp['period'])}"
                + (f" | {escape(exp['trackNote'])}" if exp.get("trackNote") else ""),
                s_entry_meta,
            ),
            Paragraph(escape(exp["description"]), s_body),
        ]
        for hl in exp["highlights"]:
            block.append(Paragraph(f"&bull; {escape(hl)}", s_bullet))
        block.append(
            Paragraph(
                f"<i>Technologies &amp; Focus:</i> {escape(', '.join(exp['technologies']))}",
                s_body,
            )
        )
        block.append(Spacer(1, 2))
        story.append(KeepTogether(block))

    # Technical Projects
    story.append(Paragraph("TECHNICAL PROJECTS", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    for proj in projects:
        repo_part = (
            f"Repository: {escape(proj['githubUrl'].replace('https://', ''))}"
            if proj.get("githubUrl")
            else escape(proj["githubNote"])
        )
        block = [
            Paragraph(
                f"<b>{escape(proj['title'])}</b> — {escape(proj['category'])}",
                s_entry_title,
            ),
            Paragraph(
                f"Status: {escape(proj['status'])} | {repo_part}",
                s_entry_meta,
            ),
            Paragraph(
                f"<b>Problem:</b> {escape(proj['shortProblem'])} {escape(proj['description'])}",
                s_body,
            ),
            Paragraph(
                f"<i>Technologies:</i> {escape(', '.join(proj['technologies']))}",
                s_body,
            ),
            Spacer(1, 2),
        ]
        story.append(KeepTogether(block))

    # Leadership & Community
    story.append(Paragraph("LEADERSHIP &amp; COMMUNITY", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    for item in leadership_items:
        story.append(
            Paragraph(
                f"&bull; <b>{escape(item['title'])}</b> ({escape(item['type'])}): {escape(item['description'])}",
                s_bullet,
            )
        )

    # Certifications & Technical Learning
    story.append(Paragraph("CERTIFICATIONS &amp; TECHNICAL LEARNING", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=rule_light, spaceAfter=4))
    for cat in cert_categories:
        cert_entries = "; ".join(
            f"{it['name']} ({it['issuer']} — {it['details']})"
            for it in cat["items"]
        )
        story.append(
            Paragraph(
                f"<b>{escape(cat['category'])}:</b> {escape(cert_entries)}",
                s_body,
            )
        )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    doc.build(story, onFirstPage=draw_page_footer, onLaterPages=draw_page_footer)


def validate_pdf_against_data(data: dict, pdf_path: Path) -> bool:
    """Extract selectable text from the generated PDF and confirm every skill in SKILL_GROUPS,
    every experience organization, every project title, leadership item, and certification item
    appears without omissions."""
    reader = PdfReader(str(pdf_path))
    extracted_pages = [page.extract_text() or "" for page in reader.pages]
    full_pdf_text = normalize_text("\n".join(extracted_pages))

    all_skills = [item for group in data["SKILL_GROUPS"] for item in group["items"]]
    missing_skills = [
        skill for skill in all_skills if normalize_text(skill) not in full_pdf_text
    ]

    missing_tech_tags = []
    for tag in sorted(
        {
            *(t for e in data["EXPERIENCES"] for t in e["technologies"]),
            *(t for p in data["PROJECTS"] for t in p["technologies"]),
        }
    ):
        if normalize_text(tag) not in full_pdf_text:
            missing_tech_tags.append(tag)

    missing_orgs = [
        exp["organization"]
        for exp in data["EXPERIENCES"]
        if normalize_text(exp["organization"]) not in full_pdf_text
    ]
    missing_projects = [
        proj["title"]
        for proj in data["PROJECTS"]
        if normalize_text(proj["title"]) not in full_pdf_text
    ]
    missing_leadership = [
        item["title"]
        for item in data["LEADERSHIP_ITEMS"]
        if normalize_text(item["title"]) not in full_pdf_text
    ]
    missing_certs = [
        it["name"]
        for cat in data["CERTIFICATION_CATEGORIES"]
        for it in cat["items"]
        if normalize_text(it["name"]) not in full_pdf_text
    ]

    print(f"Generated PDF: {pdf_path} ({pdf_path.stat().st_size} bytes, {len(reader.pages)} pages)")
    print(f"Skill categories checked: {len(data['SKILL_GROUPS'])} | Total skills checked: {len(all_skills)}")
    print(f"Missing SKILL_GROUPS items ({len(missing_skills)}): {missing_skills}")
    print(f"Missing Experience/Project tech tags ({len(missing_tech_tags)}): {missing_tech_tags}")
    print(f"Missing Organizations ({len(missing_orgs)}): {missing_orgs}")
    print(f"Missing Projects ({len(missing_projects)}): {missing_projects}")
    print(f"Missing Leadership items ({len(missing_leadership)}): {missing_leadership}")
    print(f"Missing Certifications ({len(missing_certs)}): {missing_certs}")

    return not any(
        [
            missing_skills,
            missing_tech_tags,
            missing_orgs,
            missing_projects,
            missing_leadership,
            missing_certs,
        ]
    )


def main() -> int:
    data = load_portfolio_data()
    build_master_resume_pdf(data, OUTPUT_PDF)
    ok = validate_pdf_against_data(data, OUTPUT_PDF)
    if not ok:
        print("ERROR: Master Resume PDF validation detected missing items.", file=sys.stderr)
        return 1
    print("VALIDATION PASSED: 100% of skills, projects, experiences, leadership, and certifications included.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
