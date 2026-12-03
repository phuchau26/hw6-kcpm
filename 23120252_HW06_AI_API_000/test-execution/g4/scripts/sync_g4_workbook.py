"""Safely reconcile the HW06 workbook with the authoritative G4 ledger.

The script first preserves an untouched timestamped backup.  It repairs the
missing OOXML relationship for the pre-existing "G4 Final Execution" sheet,
then uses openpyxl only for targeted execution/summary cells.  It does not
modify AI-generated baseline or Human Audit decision fields.
"""

from __future__ import annotations

import argparse
import shutil
import sys
import tempfile
import zipfile
from datetime import datetime
from pathlib import Path
from xml.etree import ElementTree as ET

import openpyxl


REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"
REL_TAG = f"{{{REL_NS}}}Relationship"
WORKBOOK_RELS = "xl/_rels/workbook.xml.rels"
WORKSHEET_REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet"

TOTALS = {
    "PASS": 57,
    "FAIL": 16,
    "EXPLORATORY": 45,
    "DUPLICATE/CROSS-MAPPED": 2,
    "BLOCKED": 1,
    "TOTAL": 121,
}


def repair_missing_sheet_relationship(path: Path) -> bool:
    """Add only rId29 -> sheet27 when the known malformed relation exists."""
    with zipfile.ZipFile(path, "r") as source:
        rels = ET.fromstring(source.read(WORKBOOK_RELS))
        identifiers = {node.attrib.get("Id") for node in rels.findall(REL_TAG)}
        if "rId29" in identifiers:
            return False
        if "xl/worksheets/sheet27.xml" not in source.namelist():
            raise RuntimeError("Expected worksheet sheet27.xml is missing; aborting repair.")
        ET.SubElement(
            rels,
            REL_TAG,
            {
                "Id": "rId29",
                "Type": WORKSHEET_REL,
                "Target": "worksheets/sheet27.xml",
            },
        )
        repaired_rels = ET.tostring(rels, encoding="utf-8", xml_declaration=True)
        with tempfile.NamedTemporaryFile(delete=False, suffix=".xlsx", dir=path.parent) as temp:
            temp_path = Path(temp.name)
        try:
            with zipfile.ZipFile(temp_path, "w", zipfile.ZIP_DEFLATED) as output:
                for member in source.infolist():
                    output.writestr(member, repaired_rels if member.filename == WORKBOOK_RELS else source.read(member.filename))
            shutil.move(str(temp_path), str(path))
        finally:
            temp_path.unlink(missing_ok=True)
    return True


def find_header_row(ws, required: set[str]) -> tuple[int, dict[str, int]] | None:
    for row in ws.iter_rows():
        header = {str(cell.value).strip(): cell.column for cell in row if cell.value is not None}
        if required.issubset(header):
            return row[0].row, header
    return None


def update_c_rem_04(ws) -> int:
    found = find_header_row(ws, {"Test Case ID"})
    if not found:
        return 0
    header_row, header = found
    updated = 0
    for row in ws.iter_rows(min_row=header_row + 1):
        if str(row[header["Test Case ID"] - 1].value).strip() != "C-REM-04":
            continue
        values = {
            "Execution Status": "FAIL",
            "Actual Result": (
                "Actual fixture marker was rendered as HTML formatting in Admin UI; "
                "the literal <b> tags were not displayed."
            ),
            "Evidence Reference": (
                "test-execution/g4/evidence/local-c-rem-04-fixture.json; "
                "test-execution/g4/evidence/screenshots/c_rem_04_ui_safe_rendering.png; "
                "frontend-admin/src/App.jsx:801"
            ),
            "Bug ID": "GitHub Issue #7",
        }
        for label, value in values.items():
            if label in header:
                ws.cell(row=row[0].row, column=header[label]).value = value
        updated += 1
    return updated


def update_summary_totals(ws) -> int:
    """Change only adjacent numeric cells for explicit disposition labels."""
    changed = 0
    for row in ws.iter_rows():
        for cell in row:
            if not isinstance(cell.value, str):
                continue
            normalized = cell.value.strip().upper().replace(" ", "")
            key = None
            if normalized == "PASS":
                key = "PASS"
            elif normalized == "FAIL":
                key = "FAIL"
            elif normalized in {"EXPLORATORY", "EXPLORATORY/OBSERVATIONAL", "EXPLORATORYOBSERVATION", "EXPLORATORY/OBSERVATION"}:
                key = "EXPLORATORY"
            elif normalized in {"DUPLICATE/CROSS-MAPPED", "DUPLICATE/CROSSMAPPED"}:
                key = "DUPLICATE/CROSS-MAPPED"
            elif normalized == "BLOCKED":
                key = "BLOCKED"
            elif normalized in {"TOTAL", "TOTALRECORDS", "TOTALTESTRECORDS"}:
                key = "TOTAL"
            if key is None:
                continue
            neighbor = ws.cell(row=cell.row, column=cell.column + 1)
            if isinstance(neighbor.value, (int, float)) or (isinstance(neighbor.value, str) and neighbor.value.strip().isdigit()):
                if neighbor.value != TOTALS[key]:
                    neighbor.value = TOTALS[key]
                    changed += 1
    return changed


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("workbook", type=Path)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    workbook = args.workbook.resolve()
    if not workbook.is_file():
        raise FileNotFoundError(workbook)

    if args.apply:
        backup_dir = workbook.parent / "backups"
        backup_dir.mkdir(exist_ok=True)
        backup = backup_dir / f"{workbook.stem}.pre_g4_evidence_{datetime.now():%Y%m%d-%H%M%S}{workbook.suffix}"
        shutil.copy2(workbook, backup)
        print(f"BACKUP={backup}")
        repaired = repair_missing_sheet_relationship(workbook)
        print(f"RELATIONSHIP_REPAIRED={repaired}")

    wb = openpyxl.load_workbook(workbook, data_only=False)
    print(f"SHEETS={len(wb.sheetnames)}")
    print("SHEET_NAMES=" + " | ".join(wb.sheetnames))
    c_rem_updated = sum(update_c_rem_04(ws) for ws in wb.worksheets) if args.apply else 0
    summary_updated = sum(update_summary_totals(ws) for ws in wb.worksheets) if args.apply else 0
    if args.apply:
        wb.save(workbook)
    wb.close()
    print(f"C_REM_04_ROWS_UPDATED={c_rem_updated}")
    print(f"SUMMARY_CELLS_UPDATED={summary_updated}")

    # Re-open after save: verifies ZIP integrity and the exact workbook structure.
    check = openpyxl.load_workbook(workbook, data_only=False, read_only=True)
    print(f"REOPEN_OK=True; SHEETS={len(check.sheetnames)}")
    formula_count = 0
    c_rem_locations = []
    for ws in check.worksheets:
        for row in ws.iter_rows():
            for cell in row:
                if isinstance(cell.value, str) and cell.value.startswith("="):
                    formula_count += 1
                if str(cell.value).strip() == "C-REM-04":
                    c_rem_locations.append(f"{ws.title}!{cell.coordinate}")
    print(f"FORMULA_CELLS_RETAINED={formula_count}")
    print("C_REM_04_LOCATIONS=" + "; ".join(c_rem_locations))
    check.close()
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:
        print(f"ERROR: {error}", file=sys.stderr)
        raise
