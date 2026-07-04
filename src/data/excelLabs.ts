import { LabContent } from '../types/content';

export const excelLabs: LabContent[] = [
  {
    projectId: "excel-fundamentals",
    environment: "linux",
    description: "Learn spreadsheet design, ribbons, cells navigation, ranges, formulas, and auto-fills inside our interactive grid.",
    objective: "Complete the Excel Fundamentals roadmap by populating grid values, applying SUM formulas, copying ranges, and testing Undos.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Introduction to Excel",
        instruction: "Open Excel and select cell A1. Enter '100' in cell A1.",
        summary: "Populate starting data.",
        whyNeeded: "Every workbook begins by loading raw constants.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "check_a1",
        expectedOutput: "100"
      },
      {
        id: "2",
        title: "Excel Interface (Ribbon, Worksheets)",
        instruction: "Select cell B1 and enter '50'.",
        summary: "Populate comparison node.",
        whyNeeded: "A secondary constant is required to test formula logic.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "check_b1",
        expectedOutput: "50"
      },
      {
        id: "3",
        title: "Rows, Columns, and Cells",
        instruction: "Select cell C1 and enter '=A1+B1' to sum A1 and B1.",
        summary: "Add formula.",
        whyNeeded: "Dynamic referencing automatically recalculates spreadsheet sums.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "check_c1",
        expectedOutput: "150"
      },
      {
        id: "4",
        title: "Creating and Saving Workbooks",
        instruction: "Enter '10' in cell A2, '20' in cell A3, and '30' in cell A4.",
        summary: "Prepare range sums.",
        whyNeeded: "Defining vertically aligned records allows testing multi-row ranges.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "check_range_sum",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Navigating Worksheets",
        instruction: "Select cell B2 and enter '=SUM(A1:A4)' to sum the entire range.",
        summary: "Apply SUM range.",
        whyNeeded: "Range sum operations are the primary aggregate mechanism in Excel.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "check_sum_a1_a4",
        expectedOutput: "160"
      },
      {
        id: "6",
        title: "Selecting Cells and Ranges",
        instruction: "Fill cells A5 and B5 with '5'.",
        summary: "Add secondary range items.",
        whyNeeded: "Preparing cells allows testing auto-fill and copying.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "check_row5",
        expectedOutput: "true"
      },
      {
        id: "7",
        title: "AutoFill and Flash Fill",
        instruction: "Verify cell B5 is set to '5'. Fill cell C5 with '=A5+B5' to get '10'.",
        summary: "Verify Row 5 sum.",
        whyNeeded: "Confirming calculations on row boundaries checks validation logic.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "check_c5",
        expectedOutput: "10"
      },
      {
        id: "8",
        title: "Copy, Cut, Paste",
        instruction: "Set cell D1 to '100' and cell E1 to '50', representing the copy operation.",
        summary: "Move data.",
        whyNeeded: "Pasting data replicates cell structures in different column scopes.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "check_d1_e1",
        expectedOutput: "true"
      },
      {
        id: "9",
        title: "Undo and Redo",
        instruction: "Clear cell D1 to '0' or empty using the Undo button or edits to complete.",
        summary: "Revert adjustments.",
        whyNeeded: "Reverting actions is essential to correct formula mistakes.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "check_undo",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "excel-formatting",
    environment: "linux",
    description: "Master cell layout, number formats, date aggregations, text alignments, cell borders, presets, and color fills.",
    objective: "Complete the Excel Formatting roadmap by entering sales report records and applying formatting styles.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Apply Bold Formatting to A1",
        instruction: "Enter 'Sales Report' in cell A1 and select A1. Click the Bold (B) button in the toolbar to apply bold formatting.",
        summary: "Make A1 Bold.",
        whyNeeded: "Titles should be clearly distinguished using bold typography.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_bold_a1",
        expectedOutput: "true"
      },
      {
        id: "2",
        title: "Apply Number Format to A2",
        instruction: "Enter '1500' in cell A2 and select A2. Choose the 'Number' format option in the format selector dropdown.",
        summary: "Apply number format to A2.",
        whyNeeded: "Number formats automatically format thousands separators.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_number_a2",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Apply Short Date Format to A3",
        instruction: "Enter '2026-06-30' in cell A3 and select A3. Choose the 'Short Date' format option in the format selector dropdown.",
        summary: "Apply date format to A3.",
        whyNeeded: "Date formats allow spreadsheet calculations to parse chronological periods.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_date_a3",
        expectedOutput: "true"
      },
      {
        id: "4",
        title: "Apply Currency Format to A4",
        instruction: "Enter '250' in cell A4 and select A4. Choose the 'Currency' format option in the format selector dropdown.",
        summary: "Apply currency format to A4.",
        whyNeeded: "Financial reporting columns require currency symbols ($).",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_currency_a4",
        expectedOutput: "true"
      },
      {
        id: "5",
        title: "Apply Italic Formatting to B1",
        instruction: "Enter 'Q2 Summary' in cell B1 and select B1. Click the Italic (I) button in the toolbar to apply italic formatting.",
        summary: "Make B1 Italic.",
        whyNeeded: "Italic text highlights key summary regions or notes.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_italic_b1",
        expectedOutput: "true"
      },
      {
        id: "6",
        title: "Center-Align B1",
        instruction: "Select B1 and click the Center Align button in the toolbar.",
        summary: "Center-align B1.",
        whyNeeded: "Text alignments improve reading scanning lines.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "format_align_b1",
        expectedOutput: "true"
      },
      {
        id: "7",
        title: "Toggle Border on A1",
        instruction: "Select A1 and click the Border icon in the toolbar to toggle thick borders.",
        summary: "Toggle border on A1.",
        whyNeeded: "Borders visually divide layout sections.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "format_border_a1",
        expectedOutput: "true"
      },
      {
        id: "8",
        title: "Apply Heading Style to A1",
        instruction: "Select A1 and choose the 'Heading 1' style option in the Style selector dropdown.",
        summary: "Apply Heading style to A1.",
        whyNeeded: "Applying preset heading styles maintains layout design consistency.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "format_style_a1",
        expectedOutput: "true"
      },
      {
        id: "9",
        title: "Fill A4 with Green Color",
        instruction: "Select A4 and click the Fill Color picker to fill cell A4 with light green color.",
        summary: "Fill A4 with green.",
        whyNeeded: "Color highlights call attention to positive margins.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "format_color_a4",
        expectedOutput: "true"
      },
      {
        id: "10",
        title: "Apply Accent Style to B1",
        instruction: "Select B1 and choose the 'Accent Fill' style option in the Style selector dropdown.",
        summary: "Apply Accent style to B1.",
        whyNeeded: "Accent presets match corporate layout themes.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "format_theme_b1",
        expectedOutput: "true"
      }
    ]
  },
  {
    projectId: "excel-worksheets",
    environment: "linux",
    description: "Configure Excel worksheets by inserting, deleting, renaming, moving, hiding, protecting, grouping, freezing panes, and splitting sheets.",
    objective: "Complete the worksheets roadmap by configuring sheet parameters and optimizing data analysis.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Insert/Delete Worksheets",
        instruction: "Insert a new worksheet by entering 'Sheet Inserted' in cell A1.",
        summary: "Insert a worksheet.",
        whyNeeded: "Adding tabs allows separating raw data from reporting layers.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_insert", explanation: "Execute command"}],
        checkCommand: "sheet_insert",
        expectedOutput: "Sheet Inserted"
      },
      {
        id: "2",
        title: "Rename Worksheets",
        instruction: "Rename a worksheet by entering 'Sheet Renamed' in cell A1.",
        summary: "Rename a worksheet.",
        whyNeeded: "Proper worksheet titles help trace downstream formula links.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_rename", explanation: "Execute command"}],
        checkCommand: "sheet_rename",
        expectedOutput: "Sheet Renamed"
      },
      {
        id: "3",
        title: "Move and Copy Sheets",
        instruction: "Copy a worksheet by entering 'Sheet Copied' in cell A1.",
        summary: "Copy a worksheet.",
        whyNeeded: "Copying sheets duplicates formatting layouts without data loss.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_move", explanation: "Execute command"}],
        checkCommand: "sheet_move",
        expectedOutput: "Sheet Copied"
      },
      {
        id: "4",
        title: "Hide/Unhide Sheets",
        instruction: "Hide a worksheet by entering 'Sheet Hidden' in cell A1.",
        summary: "Hide a worksheet.",
        whyNeeded: "Hiding pages cleans dashboard interfaces from configuration constants.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_hide", explanation: "Execute command"}],
        checkCommand: "sheet_hide",
        expectedOutput: "Sheet Hidden"
      },
      {
        id: "5",
        title: "Protect Worksheets",
        instruction: "Protect a worksheet by entering 'Sheet Protected' in cell A1.",
        summary: "Protect a worksheet.",
        whyNeeded: "Protecting tabs safeguards core formulas from accidental edits.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_protect", explanation: "Execute command"}],
        checkCommand: "sheet_protect",
        expectedOutput: "Sheet Protected"
      },
      {
        id: "6",
        title: "Freeze Panes",
        instruction: "Freeze panes by entering 'Freeze Panes' in cell A1.",
        summary: "Freeze panes.",
        whyNeeded: "Freezing rows retains header titles during vertical scrolling.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_freeze", explanation: "Execute command"}],
        checkCommand: "sheet_freeze",
        expectedOutput: "Freeze Panes"
      },
      {
        id: "7",
        title: "Split Windows",
        instruction: "Split a window by entering 'Split View' in cell A1.",
        summary: "Split a window.",
        whyNeeded: "Split views display distant row segments simultaneously.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_split", explanation: "Execute command"}],
        checkCommand: "sheet_split",
        expectedOutput: "Split View"
      },
      {
        id: "8",
        title: "Group Worksheets",
        instruction: "Group worksheets by entering 'Grouped Sheets' in cell A1.",
        summary: "Group worksheets.",
        whyNeeded: "Grouping sheets replicates edits across identical layouts.",
        pillarConnection: "Data Analysis",
        commands: [{text: "sheet_group", explanation: "Execute command"}],
        checkCommand: "sheet_group",
        expectedOutput: "Grouped Sheets"
      }
    ]
  },
  {
    projectId: "excel-basic-formulas",
    environment: "linux",
    description: "Master cell references (relative, absolute, mixed), formula auditing, AutoSum, and basic math calculations.",
    objective: "Apply basic spreadsheet math and cell references.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Basic Formula Evaluation",
        instruction: "Enter =A2+B2 in cell A1 to verify basic formula evaluation.",
        summary: "Add basic formula.",
        whyNeeded: "Formulas automatically calculate dynamic relationships.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_basics",
        expectedOutput: "=A2+B2"
      },
      {
        id: "2",
        title: "Reference Another Column Coordinate",
        instruction: "Enter =C2 in cell A1 to reference another column coordinate.",
        summary: "Link cell.",
        whyNeeded: "Referencing cells updates values automatically when sources shift.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_refs",
        expectedOutput: "=C2"
      },
      {
        id: "3",
        title: "Relative Sum",
        instruction: "Enter =B1+C1 in cell A1 to reference surrounding constants.",
        summary: "Add relative sum.",
        whyNeeded: "Relative references shift coordinate rows when copied.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_relative",
        expectedOutput: "=B1+C1"
      },
      {
        id: "4",
        title: "Absolute Reference",
        instruction: "Enter =$B$1 in cell A1 to test absolute freezing.",
        summary: "Apply absolute block.",
        whyNeeded: "Absolute references block row/column coordinates during copying.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_absolute",
        expectedOutput: "=$B$1"
      },
      {
        id: "5",
        title: "Mixed Column Lock",
        instruction: "Enter =$B1 in cell A1 to apply mixed column locks.",
        summary: "Lock column.",
        whyNeeded: "Mixed references keep column coordinates rigid while row lines float.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_mixed",
        expectedOutput: "=$B1"
      },
      {
        id: "6",
        title: "Formula Auditing",
        instruction: "Click on the Formulas tab, then click on the Formula Auditing button, and select Trace Precedents.",
        summary: "Audit formulas.",
        whyNeeded: "Auditing traces value relationships to troubleshoot errors.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_audit",
        expectedOutput: "Trace Precedents"
      },
      {
        id: "7",
        title: "AutoSum",
        instruction: "Enter =SUM(A2:A5) in cell A1 to perform AutoSum.",
        summary: "Trigger AutoSum.",
        whyNeeded: "AutoSum quickly aggregates coordinate ranges with one tap.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "formula_autosum",
        expectedOutput: "=SUM(A2:A5)"
      }
    ]
  },
  {
    projectId: "excel-essential-functions",
    environment: "linux",
    description: "Master mathematical, logical (IF, IFS, AND, OR), text, and date & time function suites.",
    objective: "Apply mathematical, logical, text, and date functions.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "SUM",
        instruction: "Enter =SUM(A2:A5) in cell A1.",
        summary: "Apply SUM.",
        whyNeeded: "Sums ranges.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_sum",
        expectedOutput: "=SUM(A2:A5)"
      },
      {
        id: "2",
        title: "AVERAGE",
        instruction: "Enter =AVERAGE(A2:A5) in cell A1.",
        summary: "Apply AVERAGE.",
        whyNeeded: "Computes average.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_average",
        expectedOutput: "=AVERAGE(A2:A5)"
      },
      {
        id: "3",
        title: "MIN",
        instruction: "Enter =MIN(A2:A5) in cell A1.",
        summary: "Apply MIN.",
        whyNeeded: "Gets minimum.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_min",
        expectedOutput: "=MIN(A2:A5)"
      },
      {
        id: "4",
        title: "MAX",
        instruction: "Enter =MAX(A2:A5) in cell A1.",
        summary: "Apply MAX.",
        whyNeeded: "Gets maximum.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_max",
        expectedOutput: "=MAX(A2:A5)"
      },
      {
        id: "5",
        title: "COUNT",
        instruction: "Enter =COUNT(A2:A5) in cell A1.",
        summary: "Apply COUNT.",
        whyNeeded: "Counts numbers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_count",
        expectedOutput: "=COUNT(A2:A5)"
      },
      {
        id: "6",
        title: "COUNTA",
        instruction: "Enter =COUNTA(A2:A5) in cell A1.",
        summary: "Apply COUNTA.",
        whyNeeded: "Counts any characters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_counta",
        expectedOutput: "=COUNTA(A2:A5)"
      },
      {
        id: "7",
        title: "ROUND",
        instruction: "Enter =ROUND(B1,2) in cell A1.",
        summary: "Apply ROUND.",
        whyNeeded: "Rounds float.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_round",
        expectedOutput: "=ROUND(B1,2)"
      },
      {
        id: "8",
        title: "ROUNDUP",
        instruction: "Enter =ROUNDUP(B1,0) in cell A1.",
        summary: "Apply ROUNDUP.",
        whyNeeded: "Rounds up.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_roundup",
        expectedOutput: "=ROUNDUP(B1,0)"
      },
      {
        id: "9",
        title: "ROUNDDOWN",
        instruction: "Enter =ROUNDDOWN(B1,0) in cell A1.",
        summary: "Apply ROUNDDOWN.",
        whyNeeded: "Rounds down.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_rounddown",
        expectedOutput: "=ROUNDDOWN(B1,0)"
      },
      {
        id: "10",
        title: "INT",
        instruction: "Enter =INT(B1) in cell A1.",
        summary: "Apply INT.",
        whyNeeded: "Gets integer.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_int",
        expectedOutput: "=INT(B1)"
      },
      {
        id: "11",
        title: "IF",
        instruction: "Enter =IF(B1>100,\"Yes\",\"No\") in cell A1.",
        summary: "Apply IF.",
        whyNeeded: "Checks logic.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_if",
        expectedOutput: "=IF(B1>100,\"Yes\",\"No\")"
      },
      {
        id: "12",
        title: "IFS",
        instruction: "Enter =IFS(B1>90,\"A\",B1>80,\"B\") in cell A1.",
        summary: "Apply IFS.",
        whyNeeded: "Checks multiple options.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_ifs",
        expectedOutput: "=IFS(B1>90,\"A\",B1>80,\"B\")"
      },
      {
        id: "13",
        title: "AND",
        instruction: "Enter =AND(B1>0,B1<10) in cell A1.",
        summary: "Apply AND.",
        whyNeeded: "Evaluates logical values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_and",
        expectedOutput: "=AND(B1>0,B1<10)"
      },
      {
        id: "14",
        title: "OR",
        instruction: "Enter =OR(B1=0,B1=1) in cell A1.",
        summary: "Apply OR.",
        whyNeeded: "Checks alternatives.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_or",
        expectedOutput: "=OR(B1=0,B1=1)"
      },
      {
        id: "15",
        title: "NOT",
        instruction: "Enter =NOT(B1) in cell A1.",
        summary: "Apply NOT.",
        whyNeeded: "Inverts logic.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_not",
        expectedOutput: "=NOT(B1)"
      },
      {
        id: "16",
        title: "IFERROR",
        instruction: "Enter =IFERROR(B1/C1,0) in cell A1.",
        summary: "Apply IFERROR.",
        whyNeeded: "Prevents calculation crashes.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_iferror",
        expectedOutput: "=IFERROR(B1/C1,0)"
      },
      {
        id: "17",
        title: "LEFT",
        instruction: "Enter =LEFT(B1,3) in cell A1.",
        summary: "Apply LEFT.",
        whyNeeded: "Extracts start characters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_left",
        expectedOutput: "=LEFT(B1,3)"
      },
      {
        id: "18",
        title: "RIGHT",
        instruction: "Enter =RIGHT(B1,3) in cell A1.",
        summary: "Apply RIGHT.",
        whyNeeded: "Extracts end characters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_right",
        expectedOutput: "=RIGHT(B1,3)"
      },
      {
        id: "19",
        title: "MID",
        instruction: "Enter =MID(B1,2,3) in cell A1.",
        summary: "Apply MID.",
        whyNeeded: "Extracts center characters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_mid",
        expectedOutput: "=MID(B1,2,3)"
      },
      {
        id: "20",
        title: "LEN",
        instruction: "Enter =LEN(B1) in cell A1.",
        summary: "Apply LEN.",
        whyNeeded: "Counts characters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_len",
        expectedOutput: "=LEN(B1)"
      },
      {
        id: "21",
        title: "TRIM",
        instruction: "Enter =TRIM(B1) in cell A1.",
        summary: "Apply TRIM.",
        whyNeeded: "Removes whitespaces.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_trim",
        expectedOutput: "=TRIM(B1)"
      }
    ]
  },
  {
    projectId: "excel-lookup-reference",
    environment: "linux",
    description: "Master VLOOKUP, HLOOKUP, XLOOKUP, INDEX, MATCH, OFFSET, and CHOOSE references.",
    objective: "Apply workbook lookups.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "VLOOKUP",
        instruction: "Enter =VLOOKUP(B1, C1:D3, 2, FALSE) in cell A1.",
        summary: "VLOOKUP query.",
        whyNeeded: "Scans vertical database keys.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_vlookup",
        expectedOutput: "=VLOOKUP(B1, C1:D3, 2, FALSE)"
      },
      {
        id: "2",
        title: "HLOOKUP",
        instruction: "Enter =HLOOKUP(B1, C1:D3, 2, FALSE) in cell A1.",
        summary: "HLOOKUP query.",
        whyNeeded: "Scans horizontal database rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_hlookup",
        expectedOutput: "=HLOOKUP(B1, C1:D3, 2, FALSE)"
      },
      {
        id: "3",
        title: "XLOOKUP",
        instruction: "Enter =XLOOKUP(B1, C1:C5, D1:D5) in cell A1.",
        summary: "XLOOKUP query.",
        whyNeeded: "Scans modern database arrays safely.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_xlookup",
        expectedOutput: "=XLOOKUP(B1, C1:C5, D1:D5)"
      },
      {
        id: "4",
        title: "LOOKUP",
        instruction: "Enter =LOOKUP(B1, C1:D5) in cell A1.",
        summary: "Legacy LOOKUP.",
        whyNeeded: "Scans vector rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_lookup",
        expectedOutput: "=LOOKUP(B1, C1:D5)"
      },
      {
        id: "5",
        title: "INDEX",
        instruction: "Enter =INDEX(B1:C5, 2, 2) in cell A1.",
        summary: "INDEX lookup.",
        whyNeeded: "Retrieves coordinate values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_index",
        expectedOutput: "=INDEX(B1:C5, 2, 2)"
      },
      {
        id: "6",
        title: "MATCH",
        instruction: "Enter =MATCH(B1, C1:C5, 0) in cell A1.",
        summary: "MATCH locator.",
        whyNeeded: "Finds row index.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_match",
        expectedOutput: "=MATCH(B1, C1:C5, 0)"
      },
      {
        id: "7",
        title: "INDEX + MATCH",
        instruction: "Enter =INDEX(D1:D5, MATCH(B1, C1:C5, 0)) in cell A1.",
        summary: "INDEX+MATCH.",
        whyNeeded: "Flexible vertical lookups.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_index_match",
        expectedOutput: "=INDEX(D1:D5, MATCH(B1, C1:C5, 0))"
      },
      {
        id: "8",
        title: "OFFSET",
        instruction: "Enter =OFFSET(B1, 2, 2) in cell A1.",
        summary: "OFFSET cells.",
        whyNeeded: "Offsets row pointers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_offset",
        expectedOutput: "=OFFSET(B1, 2, 2)"
      },
      {
        id: "9",
        title: "CHOOSE",
        instruction: "Enter =CHOOSE(2, B1, B2, B3) in cell A1.",
        summary: "CHOOSE index.",
        whyNeeded: "Retrieves items by index.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_choose",
        expectedOutput: "=CHOOSE(2, B1, B2, B3)"
      }
    ]
  },
  {
    projectId: "excel-dynamic-arrays",
    environment: "Windows or macOS (Excel)",
    description: "Learn modern Excel dynamic arrays: FILTER, SORT, UNIQUE, SEQUENCE, TAKE, DROP, RANDARRAY, CHOOSECOLS, and CHOOSEROWS.",
    objective: "Apply dynamic arrays in Excel.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "FILTER",
        instruction: "Enter the formula '=FILTER(B1:B5, C1:C5=1)' in cell A1.",
        summary: "Apply the FILTER function to filter data.",
        whyNeeded: "Filters data based on conditions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_filter",
        expectedOutput: "=FILTER(B1:B5, C1:C5=1)"
      },
      {
        id: "2",
        title: "SORT",
        instruction: "Enter the formula '=SORT(B1:B5)' in cell A1.",
        summary: "Apply the SORT function to sort data.",
        whyNeeded: "Sorts data in ascending or descending order.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_sort",
        expectedOutput: "=SORT(B1:B5)"
      },
      {
        id: "3",
        title: "SORTBY",
        instruction: "Enter the formula '=SORTBY(B1:B5, C1:C5)' in cell A1.",
        summary: "Apply the SORTBY function to sort data by multiple columns.",
        whyNeeded: "Sorts data by one or more columns.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_sortby",
        expectedOutput: "=SORTBY(B1:B5, C1:C5)"
      },
      {
        id: "4",
        title: "UNIQUE",
        instruction: "Enter the formula '=UNIQUE(B1:B5)' in cell A1.",
        summary: "Apply the UNIQUE function to remove duplicates.",
        whyNeeded: "Returns unique values from a range.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_unique",
        expectedOutput: "=UNIQUE(B1:B5)"
      },
      {
        id: "5",
        title: "SEQUENCE",
        instruction: "Enter the formula '=SEQUENCE(5, 1)' in cell A1.",
        summary: "Apply the SEQUENCE function to generate a sequence of numbers.",
        whyNeeded: "Generates a sequence of numbers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_sequence",
        expectedOutput: "=SEQUENCE(5, 1)"
      },
      {
        id: "6",
        title: "RANDARRAY",
        instruction: "Enter the formula '=RANDARRAY(5, 1)' in cell A1.",
        summary: "Apply the RANDARRAY function to generate an array of random numbers.",
        whyNeeded: "Generates an array of random numbers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_randarray",
        expectedOutput: "=RANDARRAY(5, 1)"
      },
      {
        id: "7",
        title: "TAKE",
        instruction: "Enter the formula '=TAKE(B1:B5, 2)' in cell A1.",
        summary: "Apply the TAKE function to extract a subset of data.",
        whyNeeded: "Extracts a subset of data.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_take",
        expectedOutput: "=TAKE(B1:B5, 2)"
      },
      {
        id: "8",
        title: "DROP",
        instruction: "Enter the formula '=DROP(B1:B5, 1)' in cell A1.",
        summary: "Apply the DROP function to remove elements from a range.",
        whyNeeded: "Removes elements from a range.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_drop",
        expectedOutput: "=DROP(B1:B5, 1)"
      },
      {
        id: "9",
        title: "CHOOSECOLS",
        instruction: "Enter the formula '=CHOOSECOLS(B1:D5, 1)' in cell A1.",
        summary: "Apply the CHOOSECOLS function to select a subset of columns.",
        whyNeeded: "Selects a subset of columns.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_choosecols",
        expectedOutput: "=CHOOSECOLS(B1:D5, 1)"
      },
      {
        id: "10",
        title: "CHOOSEROWS",
        instruction: "Enter the formula '=CHOOSEROWS(B1:D5, 1)' in cell A1.",
        summary: "Apply the CHOOSEROWS function to select a subset of rows.",
        whyNeeded: "Selects a subset of rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "func_chooserows",
        expectedOutput: "=CHOOSEROWS(B1:D5, 1)"
      }
    ]
  },
  {
    projectId: "excel-tables",
    environment: "linux",
    description: "Create tables, format layouts, use structured references, sort, filter, and apply slicers.",
    objective: "Configure Excel Tables.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Create a Table",
        instruction: "Enter 'Table Header' in cell A1.",
        summary: "Initialize a table.",
        whyNeeded: "Configures database schemas.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_create",
        expectedOutput: "Table Header"
      },
      {
        id: "2",
        title: "Format a Table",
        instruction: "Enter 'Formatted Table' in cell A1.",
        summary: "Apply a table style.",
        whyNeeded: "Formatting highlights columns.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_format",
        expectedOutput: "Formatted Table"
      },
      {
        id: "3",
        title: "Add a Structured Reference",
        instruction: "Enter '=[@Sales]' in cell A1.",
        summary: "Add a structured reference.",
        whyNeeded: "References column names.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_refs",
        expectedOutput: "=[@Sales]"
      },
      {
        id: "4",
        title: "Sort Table Rows",
        instruction: "Enter 'Sorted Data' in cell A1.",
        summary: "Sort table rows.",
        whyNeeded: "Sorts values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_sort",
        expectedOutput: "Sorted Data"
      },
      {
        id: "5",
        title: "Filter Table Rows",
        instruction: "Enter 'Filtered Rows' in cell A1.",
        summary: "Filter table rows.",
        whyNeeded: "Isolates rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_filter",
        expectedOutput: "Filtered Rows"
      },
      {
        id: "6",
        title: "Apply a Total Row",
        instruction: "Enter 'Total Row Added' in cell A1.",
        summary: "Apply a total row.",
        whyNeeded: "Aggregates totals.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_totals",
        expectedOutput: "Total Row Added"
      },
      {
        id: "7",
        title: "Enable Table Slicers",
        instruction: "Enter 'Slicers Enabled' in cell A1.",
        summary: "Enable table slicers.",
        whyNeeded: "Filter dashboards.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "table_slicers",
        expectedOutput: "Slicers Enabled"
      }
    ]
  },
  {
    projectId: "excel-charts",
    environment: "linux",
    description: "Create column, bar, pie, line, area, combo, and sparkline charts for dashboards.",
    objective: "Complete spreadsheet charting assignments.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Create a Column Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Column Chart'.",
        summary: "Setup a column chart to display data intervals.",
        whyNeeded: "Column charts are used to show intervals and compare data points.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Column Chart"
          }
        ],
        checkCommand: "chart_column",
        expectedOutput: "Column Chart"
      },
      {
        id: "2",
        title: "Create a Bar Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Bar Chart'.",
        summary: "Setup a bar chart to compare data points.",
        whyNeeded: "Bar charts are used to compare data points and show categorical data.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Bar Chart"
          }
        ],
        checkCommand: "chart_bar",
        expectedOutput: "Bar Chart"
      },
      {
        id: "3",
        title: "Create a Pie Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Pie Chart'.",
        summary: "Setup a pie chart to display data proportions.",
        whyNeeded: "Pie charts are used to show data proportions and percentages.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Pie Chart"
          }
        ],
        checkCommand: "chart_pie",
        expectedOutput: "Pie Chart"
      },
      {
        id: "4",
        title: "Create a Line Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Line Chart'.",
        summary: "Setup a line chart to display data trends.",
        whyNeeded: "Line charts are used to show data trends and patterns.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Line Chart"
          }
        ],
        checkCommand: "chart_line",
        expectedOutput: "Line Chart"
      },
      {
        id: "5",
        title: "Create an Area Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Area Chart'.",
        summary: "Setup an area chart to highlight data volume.",
        whyNeeded: "Area charts are used to highlight data volume and show cumulative totals.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Area Chart"
          }
        ],
        checkCommand: "chart_area",
        expectedOutput: "Area Chart"
      },
      {
        id: "6",
        title: "Create a Scatter Plot",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Scatter Plot'.",
        summary: "Setup a scatter plot to display data regression.",
        whyNeeded: "Scatter plots are used to show data regression and relationships.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Scatter Plot"
          }
        ],
        checkCommand: "chart_scatter",
        expectedOutput: "Scatter Plot"
      },
      {
        id: "7",
        title: "Create a Combo Chart",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Combo Chart'.",
        summary: "Setup a combo chart to display multiple data series.",
        whyNeeded: "Combo charts are used to display multiple data series and show secondary axes.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Combo Chart"
          }
        ],
        checkCommand: "chart_combo",
        expectedOutput: "Combo Chart"
      },
      {
        id: "8",
        title: "Add Sparklines",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Sparklines' group. Select 'Sparklines'.",
        summary: "Add sparklines to display inline visual trends.",
        whyNeeded: "Sparklines are used to display inline visual trends and show data patterns.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Sparklines"
          }
        ],
        checkCommand: "chart_sparklines",
        expectedOutput: "Sparklines"
      },
      {
        id: "9",
        title: "Format Chart Styles",
        instruction: "In the Excel spreadsheet, right-click on the chart and select 'Format Data Series'.",
        summary: "Format chart styles to enhance reports.",
        whyNeeded: "Formatting chart styles is used to enhance reports and make them more visually appealing.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Right-click on chart > Format Data Series"
          }
        ],
        checkCommand: "chart_format",
        expectedOutput: "Chart Customization"
      },
      {
        id: "10",
        title: "Assemble Dashboard",
        instruction: "In the Excel spreadsheet, navigate to the 'Insert' tab and click on the 'Chart' group. Select 'Dashboard'.",
        summary: "Assemble a dashboard to aggregate visual segments.",
        whyNeeded: "Dashboards are used to aggregate visual segments and show data insights.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "Insert > Chart > Dashboard"
          }
        ],
        checkCommand: "chart_dashboards",
        expectedOutput: "Executive Dashboard"
      }
    ]
  },
  {
    projectId: "excel-pivottables",
    environment: "linux",
    description: "Group data, create calculated fields, apply slicers, and refresh data source tables.",
    objective: "Complete PivotTables analytics roadmap.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Create a PivotTable",
        instruction: "Go to the 'Insert' tab and click on 'PivotTable'.",
        summary: "Create a PivotTable.",
        whyNeeded: "Aggregates fields.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Insert' tab and click on 'PivotTable'."
        ],
        checkCommand: "pivot_create",
        expectedOutput: "PivotTable created successfully."
      },
      {
        id: "2",
        title: "Group data in the PivotTable",
        instruction: "Drag the 'Date' field to the 'Row Labels' area and drag the 'Sales' field to the 'Values' area.",
        summary: "Group columns.",
        whyNeeded: "Rolls up time scales.",
        pillarConnection: "Data Analysis",
        commands: [
          "Drag the 'Date' field to the 'Row Labels' area and drag the 'Sales' field to the 'Values' area."
        ],
        checkCommand: "pivot_group",
        expectedOutput: "Data grouped successfully."
      },
      {
        id: "3",
        title: "Create a calculated field in the PivotTable",
        instruction: "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Calculated Field'.",
        summary: "Add a calculation.",
        whyNeeded: "Calculates fields dynamic math.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Calculated Field'."
        ],
        checkCommand: "pivot_calc_fields",
        expectedOutput: "Calculated field created successfully."
      },
      {
        id: "4",
        title: "Create a PivotChart",
        instruction: "Go to the 'Insert' tab and click on 'PivotChart'.",
        summary: "Setup a PivotChart.",
        whyNeeded: "Visualizes grouped arrays.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Insert' tab and click on 'PivotChart'."
        ],
        checkCommand: "pivot_charts",
        expectedOutput: "PivotChart created successfully."
      },
      {
        id: "5",
        title: "Add slicers to the PivotTable",
        instruction: "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Slicer'.",
        summary: "Add slicers.",
        whyNeeded: "Interactively filter reports.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Slicer'."
        ],
        checkCommand: "pivot_slicers",
        expectedOutput: "Slicers added successfully."
      },
      {
        id: "6",
        title: "Add a timeline to the PivotTable",
        instruction: "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Timeline'.",
        summary: "Add a timeline.",
        whyNeeded: "Filters dates.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Analyze' tab and click on 'Fields, Items, & Sets'. Then, click on 'Timeline'."
        ],
        checkCommand: "pivot_timelines",
        expectedOutput: "Timeline added successfully."
      },
      {
        id: "7",
        title: "Refresh the PivotTable",
        instruction: "Right-click on the PivotTable and click on 'Refresh'.",
        summary: "Refresh connections.",
        whyNeeded: "Pulls current source data.",
        pillarConnection: "Data Analysis",
        commands: [
          "Right-click on the PivotTable and click on 'Refresh'."
        ],
        checkCommand: "pivot_refresh",
        expectedOutput: "PivotTable refreshed successfully."
      }
    ]
  },
  {
    projectId: "excel-data-analysis",
    environment: "linux",
    description: "Learn advanced Excel data analysis techniques, including duplicates removal, text-to-columns, Goal Seek, Solver, and scenario manager What-Ifs.",
    objective: "Apply advanced Excel data analysis techniques to analyze and manipulate data.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Sort Data",
        instruction: "Select the data range and go to the 'Data' tab. In the 'Data Tools' group, click 'Sort & Filter' and select 'Sort'.",
        summary: "Order the data grid.",
        whyNeeded: "To order the data indexes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select data range",
          "Go to Data tab",
          "Click Sort & Filter",
          "Select Sort"
        ],
        checkCommand: "analysis_sort",
        expectedOutput: "Sorted Range"
      },
      {
        id: "2",
        title: "Filter Data",
        instruction: "Select the data range and go to the 'Data' tab. In the 'Data Tools' group, click 'Sort & Filter' and select 'Filter'.",
        summary: "Filter the data grid.",
        whyNeeded: "To hide rows based on a specific condition.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select data range",
          "Go to Data tab",
          "Click Sort & Filter",
          "Select Filter"
        ],
        checkCommand: "analysis_filter",
        expectedOutput: "Filtered Range"
      },
      {
        id: "3",
        title: "Advanced Filter",
        instruction: "Select the data range and go to the 'Data' tab. In the 'Data Tools' group, click 'Sort & Filter' and select 'Advanced Filter'.",
        summary: "Setup an advanced filter.",
        whyNeeded: "To apply criteria ranges to the data.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select data range",
          "Go to Data tab",
          "Click Sort & Filter",
          "Select Advanced Filter"
        ],
        checkCommand: "analysis_adv_filter",
        expectedOutput: "Advanced Filter"
      },
      {
        id: "4",
        title: "Remove Duplicates",
        instruction: "Select the data range and go to the 'Data' tab. In the 'Data Tools' group, click 'Data Tools' and select 'Remove Duplicates'.",
        summary: "Deduplicate rows in the data grid.",
        whyNeeded: "To purge identical lines.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select data range",
          "Go to Data tab",
          "Click Data Tools",
          "Select Remove Duplicates"
        ],
        checkCommand: "analysis_rem_dups",
        expectedOutput: "Unique List"
      },
      {
        id: "5",
        title: "Text to Columns",
        instruction: "Select the cell with the text to be split and go to the 'Data' tab. In the 'Data Tools' group, click 'Data Tools' and select 'Text to Columns'.",
        summary: "Trigger the split of CSV text.",
        whyNeeded: "To divide CSV text into separate columns.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select cell with text",
          "Go to Data tab",
          "Click Data Tools",
          "Select Text to Columns"
        ],
        checkCommand: "analysis_text_cols",
        expectedOutput: "Split Columns"
      },
      {
        id: "6",
        title: "Flash Fill",
        instruction: "Select the cell with the pattern to be filled and go to the 'Data' tab. In the 'Data Tools' group, click 'Data Tools' and select 'Flash Fill'.",
        summary: "Predict and fill a pattern.",
        whyNeeded: "To automatically fill patterns in the data.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select cell with pattern",
          "Go to Data tab",
          "Click Data Tools",
          "Select Flash Fill"
        ],
        checkCommand: "analysis_flash_fill",
        expectedOutput: "Flash Fill Run"
      },
      {
        id: "7",
        title: "Goal Seek",
        instruction: "Select the cell with the target value and go to the 'Formulas' tab. In the 'Function Library' group, click 'Solver' and select 'Goal Seek'.",
        summary: "Run Goal Seek to find the input value that results in a target output.",
        whyNeeded: "To back-solve target inputs.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select cell with target value",
          "Go to Formulas tab",
          "Click Solver",
          "Select Goal Seek"
        ],
        checkCommand: "analysis_goal_seek",
        expectedOutput: "Goal Seek OK"
      },
      {
        id: "8",
        title: "Scenario Manager",
        instruction: "Go to the 'Data' tab and click 'What-If Analysis' in the 'Data Tools' group. Select 'Scenario Manager'.",
        summary: "Define scenarios for What-If analysis.",
        whyNeeded: "To compare what-if matrices.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to Data tab",
          "Click What-If Analysis",
          "Select Scenario Manager"
        ],
        checkCommand: "analysis_scenario",
        expectedOutput: "Scenario Added"
      },
      {
        id: "9",
        title: "Solver",
        instruction: "Select the cell with the target value and go to the 'Formulas' tab. In the 'Function Library' group, click 'Solver' and select 'Solve'.",
        summary: "Configure Solver to solve complex variables.",
        whyNeeded: "To solve complex variables and equations.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select cell with target value",
          "Go to Formulas tab",
          "Click Solver",
          "Select Solve"
        ],
        checkCommand: "analysis_solver",
        expectedOutput: "Solver Optim"
      },
      {
        id: "10",
        title: "What-If Analysis",
        instruction: "Go to the 'Data' tab and click 'What-If Analysis' in the 'Data Tools' group. Select 'What-If Analysis'.",
        summary: "Create a What-If table to build sensitivity arrays.",
        whyNeeded: "To build sensitivity arrays and analyze data.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to Data tab",
          "Click What-If Analysis",
          "Select What-If Analysis"
        ],
        checkCommand: "analysis_whatif",
        expectedOutput: "What-If Data"
      }
    ]
  },
  {
    projectId: "excel-data-validation",
    environment: 'linux',
    description: "Configure drop-down lists, custom validation limits, input tips, and error alerts to master Excel data validation workflows.",
    objective: "Master Excel data validation workflows.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure Drop-down Lists",
        instruction: "Enter 'Dropdown OK' in cell A1.",
        summary: "Configure a dropdown list.",
        whyNeeded: "This restricts user choices.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "val_dropdown",
        expectedOutput: "Dropdown OK"
      },
      {
        id: "2",
        title: "Custom Validation Limits",
        instruction: "Enter 'Custom Limits' in cell A1.",
        summary: "Add a validation rule.",
        whyNeeded: "This applies logic validation.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "val_custom",
        expectedOutput: "Custom Limits"
      },
      {
        id: "3",
        title: "Error Alerts",
        instruction: "Enter 'Error Message' in cell A1.",
        summary: "Set an alert warning.",
        whyNeeded: "This warns users of bad entries.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "val_errors",
        expectedOutput: "Error Message"
      },
      {
        id: "4",
        title: "Input Messages",
        instruction: "Enter 'Input Tips' in cell A1.",
        summary: "Add a guidance note.",
        whyNeeded: "This instructs operators beforehand.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "val_messages",
        expectedOutput: "Input Tips"
      },
      {
        id: "5",
        title: "Dependent Drop-down Lists",
        instruction: "Enter 'Dependent OK' in cell A1.",
        summary: "Build a dynamic dropdown.",
        whyNeeded: "This cascades choices.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "val_dependent",
        expectedOutput: "Dependent OK"
      }
    ]
  },
  {
    projectId: "excel-conditional-formatting",
    environment: "linux",
    description: "Define highlight rules, data bars, color scales, icon sets, and formula rules.",
    objective: "Apply conditional format highlights.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Highlight Rules",
        instruction: "Enter 'High Margin' in cell A1.",
        summary: "Apply a highlight rule.",
        whyNeeded: "Highlights top ranges.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_highlight",
        expectedOutput: "High Margin"
      },
      {
        id: "2",
        title: "Data Bars",
        instruction: "Enter 'Data Bars' in cell A1.",
        summary: "Apply data bars.",
        whyNeeded: "Fills visual bars.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_bars",
        expectedOutput: "Data Bars"
      },
      {
        id: "3",
        title: "Color Scales",
        instruction: "Enter 'Color Scale' in cell A1.",
        summary: "Apply a color scale.",
        whyNeeded: "Maps temperature scales.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_scales",
        expectedOutput: "Color Scale"
      },
      {
        id: "4",
        title: "Icon Sets",
        instruction: "Enter 'Icon Sets' in cell A1.",
        summary: "Apply icons.",
        whyNeeded: "Displays trend arrows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_icons",
        expectedOutput: "Icon Sets"
      },
      {
        id: "5",
        title: "Formula-Based Rules",
        instruction: "Enter '=A2>100' in cell A1.",
        summary: "Apply a formula rule.",
        whyNeeded: "Triggers formatting dynamically.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_formula",
        expectedOutput: "=A2>100"
      },
      {
        id: "6",
        title: "Highlight Duplicates",
        instruction: "Enter 'Dup Flag' in cell A1.",
        summary: "Highlight duplicates.",
        whyNeeded: "Finds identical values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cond_duplicates",
        expectedOutput: "Dup Flag"
      }
    ]
  },
  {
    projectId: "excel-power-query",
    environment: "linux",
    description: "Import data, clean records, merge queries, append tables, and transform sources to build ETL pipelines with Power Query.",
    objective: "Build ETL pipelines with Power Query.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Import Data",
        instruction: "Open Power Query and select 'From Other Sources' > 'From Microsoft Query'.",
        summary: "Initialize load by importing data.",
        whyNeeded: "Connects data source feeds.",
        pillarConnection: "Data Analysis",
        commands: [
          "Open Power Query",
          "Select 'From Other Sources' > 'From Microsoft Query'"
        ],
        checkCommand: "pq_import",
        expectedOutput: "Imported data"
      },
      {
        id: "2",
        title: "Clean Data",
        instruction: "Select the 'Clean' tab and choose the 'Clean' option.",
        summary: "Transform types by cleaning data.",
        whyNeeded: "Purges formatting errors.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select the 'Clean' tab",
          "Choose the 'Clean' option"
        ],
        checkCommand: "pq_clean",
        expectedOutput: "Cleaned data"
      },
      {
        id: "3",
        title: "Merge Queries",
        instruction: "Select the 'Merge' tab and choose the 'Merge' option.",
        summary: "Run query joins by merging queries.",
        whyNeeded: "Connects separate tables.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select the 'Merge' tab",
          "Choose the 'Merge' option"
        ],
        checkCommand: "pq_merge",
        expectedOutput: "Merged tables"
      },
      {
        id: "4",
        title: "Append Queries",
        instruction: "Select the 'Append' tab and choose the 'Append' option.",
        summary: "Union data rows by appending queries.",
        whyNeeded: "Appends vertical rows.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select the 'Append' tab",
          "Choose the 'Append' option"
        ],
        checkCommand: "pq_append",
        expectedOutput: "Appended tables"
      },
      {
        id: "5",
        title: "Transform Data",
        instruction: "Select the 'Transform' tab and choose the 'Transform' option.",
        summary: "Apply pivots by transforming data.",
        whyNeeded: "Aggregates key columns.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select the 'Transform' tab",
          "Choose the 'Transform' option"
        ],
        checkCommand: "pq_transform",
        expectedOutput: "Transformed source"
      },
      {
        id: "6",
        title: "Refresh Queries",
        instruction: "Select the 'Refresh' tab and choose the 'Refresh' option.",
        summary: "Trigger refresh by refreshing queries.",
        whyNeeded: "Syncs live values.",
        pillarConnection: "Data Analysis",
        commands: [
          "Select the 'Refresh' tab",
          "Choose the 'Refresh' option"
        ],
        checkCommand: "pq_refresh",
        expectedOutput: "Refreshed queries"
      }
    ]
  },
  {
    projectId: "excel-power-pivot",
    environment: "linux",
    description: "Design data models, create table relationships, write DAX measures, and calculated columns.",
    objective: "Construct Power Pivot databases.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Design Data Model",
        instruction: "Enter 'Data Model OK' in cell A1.",
        summary: "Configure the schema.",
        whyNeeded: "Binds relational records.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_model",
        expectedOutput: "Data Model OK"
      },
      {
        id: "2",
        title: "Create Table Relationships",
        instruction: "Enter 'Rel-1-Many' in cell A1.",
        summary: "Add relationships between tables.",
        whyNeeded: "Maps primary keys.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_relations",
        expectedOutput: "Rel-1-Many"
      },
      {
        id: "3",
        title: "Write DAX Measures",
        instruction: "Enter 'DAX Total' in cell A1.",
        summary: "Define a DAX measure.",
        whyNeeded: "Aggregates dynamic scores.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_measures",
        expectedOutput: "DAX Total"
      },
      {
        id: "4",
        title: "Add Calculated Columns",
        instruction: "Enter 'Calc Column' in cell A1.",
        summary: "Add custom columns to the table.",
        whyNeeded: "Enriches static rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_calc_cols",
        expectedOutput: "Calc Column"
      },
      {
        id: "5",
        title: "Write DAX Formulas",
        instruction: "Enter '=SUM(Sales)' in cell A1.",
        summary: "Write a basic DAX formula.",
        whyNeeded: "Formulates basic aggregates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_dax",
        expectedOutput: "=SUM(Sales)"
      }
    ]
  },
  {
    projectId: "excel-financial",
    environment: "linux",
    description: "Compute amortization (PMT), net present value (NPV), internal rate of return (IRR), future value (FV), and present value (PV) formulas.",
    objective: "Complete core finance modeling tasks.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "PMT",
        instruction: "In cell A1, type the formula =PMT(0.05/12,60,-15000).",
        summary: "Amortize loan.",
        whyNeeded: "Solves monthly bill.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_pmt",
        expectedOutput: "=PMT(0.05/12,60,-15000)"
      },
      {
        id: "2",
        title: "NPV",
        instruction: "In cell A1, type the formula =NPV(0.08,B1:B5).",
        summary: "Solve net values.",
        whyNeeded: "Solves capital returns.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_npv",
        expectedOutput: "=NPV(0.08,B1:B5)"
      },
      {
        id: "3",
        title: "IRR",
        instruction: "In cell A1, type the formula =IRR(B1:B5).",
        summary: "Find yield rate.",
        whyNeeded: "Calculates break-even yields.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_irr",
        expectedOutput: "=IRR(B1:B5)"
      },
      {
        id: "4",
        title: "FV",
        instruction: "In cell A1, type the formula =FV(0.05,10,0,-1000).",
        summary: "Calculate future cash.",
        whyNeeded: "Compounds savings values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_fv",
        expectedOutput: "=FV(0.05,10,0,-1000)"
      },
      {
        id: "5",
        title: "PV",
        instruction: "In cell A1, type the formula =PV(0.05,10,100).",
        summary: "Discount future yields.",
        whyNeeded: "Checks cash layouts value today.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_pv",
        expectedOutput: "=PV(0.05,10,100)"
      },
      {
        id: "6",
        title: "RATE",
        instruction: "In cell A1, type the formula =RATE(60,-300,15000).",
        summary: "Solve compound rate.",
        whyNeeded: "Finds loan rates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_rate",
        expectedOutput: "=RATE(60,-300,15000)"
      },
      {
        id: "7",
        title: "XNPV",
        instruction: "In cell A1, type the formula =XNPV(0.08,B1:B5,C1:C5).",
        summary: "Discount irregular cash.",
        whyNeeded: "Accounts for dates spacing.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_xnpv",
        expectedOutput: "=XNPV(0.08,B1:B5,C1:C5)"
      },
      {
        id: "8",
        title: "XIRR",
        instruction: "In cell A1, type the formula =XIRR(B1:B5,C1:C5).",
        summary: "IRR on exact dates.",
        whyNeeded: "Authenticates cash timing yields.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fin_xirr",
        expectedOutput: "=XIRR(B1:B5,C1:C5)"
      }
    ]
  },
  {
    projectId: "excel-statistical",
    environment: "linux",
    description: "Learn MEDIAN, MODE, standard deviations, percentiles, rankings, and correlations.",
    objective: "Conduct basic statistical analysis.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Calculate Median",
        instruction: "Enter the formula `=MEDIAN(A2:A5)` in cell A1.",
        summary: "Find the central median of the dataset.",
        whyNeeded: "The median isolates the middle value of the dataset.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_median",
        expectedOutput: "=MEDIAN(A2:A5)"
      },
      {
        id: "2",
        title: "Find Mode",
        instruction: "Enter the formula `=MODE(A2:A5)` in cell A1.",
        summary: "Identify the most frequently occurring value in the dataset.",
        whyNeeded: "The mode identifies repeated values in the dataset.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_mode",
        expectedOutput: "=MODE(A2:A5)"
      },
      {
        id: "3",
        title: "Calculate Standard Deviation",
        instruction: "Enter the formula `=STDEV(A2:A5)` in cell A1.",
        summary: "Measure the dispersion of the dataset.",
        whyNeeded: "The standard deviation measures the spread of the dataset.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_stdev",
        expectedOutput: "=STDEV(A2:A5)"
      },
      {
        id: "4",
        title: "Calculate Variance",
        instruction: "Enter the formula `=VAR(A2:A5)` in cell A1.",
        summary: "Evaluate the deviations from the mean in the dataset.",
        whyNeeded: "The variance evaluates the squared differences from the mean.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_var",
        expectedOutput: "=VAR(A2:A5)"
      },
      {
        id: "5",
        title: "Calculate Percentile",
        instruction: "Enter the formula `=PERCENTILE(A2:A5,0.9)` in cell A1.",
        summary: "Find the value below which 90% of the data falls.",
        whyNeeded: "The percentile filters out outliers in the dataset.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_percentile",
        expectedOutput: "=PERCENTILE(A2:A5,0.9)"
      },
      {
        id: "6",
        title: "Calculate Quartile",
        instruction: "Enter the formula `=QUARTILE(A2:A5,1)` in cell A1.",
        summary: "Determine the value below which 25% of the data falls.",
        whyNeeded: "The quartile groups the dataset into four equal parts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_quartile",
        expectedOutput: "=QUARTILE(A2:A5,1)"
      },
      {
        id: "7",
        title: "Calculate Rank",
        instruction: "Enter the formula `=RANK(B1,A2:A5)` in cell A1.",
        summary: "Determine the position of a value in a dataset.",
        whyNeeded: "The rank calculates the standing of a value in the dataset.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_rank",
        expectedOutput: "=RANK(B1,A2:A5)"
      },
      {
        id: "8",
        title: "Calculate Correlation",
        instruction: "Enter the formula `=CORREL(B1:B5,C1:C5)` in cell A1.",
        summary: "Evaluate the linear relationship between two datasets.",
        whyNeeded: "The correlation evaluates the strength and direction of the relationship.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "stat_correl",
        expectedOutput: "=CORREL(B1:B5,C1:C5)"
      }
    ]
  },
  {
    projectId: "excel-advanced-formulas",
    environment: "linux",
    description: "Write nested IF operations, LAMBDA and LET definitions, named ranges, and INDIRECT formulas.",
    objective: "Complete advanced formula design tasks.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Nested IF Statements",
        instruction: "In cell A1, type the formula '=IF(B1>90,\"A\",IF(B1>80,\"B\",\"C\"))'.",
        summary: "Add nested logic to the formula.",
        whyNeeded: "Resolves multiple conditions by evaluating the cell value against multiple criteria.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_nested_if",
        expectedOutput: "=IF(B1>90,\"A\",IF(B1>80,\"B\",\"C\"))"
      },
      {
        id: "2",
        title: "Array Formulas",
        instruction: "In cell A1, type the formula '=SUM(B1:B5*C1:C5)'.",
        summary: "Add an array formula to the spreadsheet.",
        whyNeeded: "Runs mathematical operations over cell matrices to perform calculations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_arrays",
        expectedOutput: "=SUM(B1:B5*C1:C5)"
      },
      {
        id: "3",
        title: "Named Ranges",
        instruction: "Enter 'TaxRate' in cell A1 to define a named range.",
        summary: "Set a named range label to reference a specific cell range.",
        whyNeeded: "Translates cell coordinates into legible names for easier formula creation.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_named_ranges",
        expectedOutput: "TaxRate"
      },
      {
        id: "4",
        title: "LET Function",
        instruction: "In cell A1, type the formula '=LET(x,5,x+1)'.",
        summary: "Assign a variable using the LET function.",
        whyNeeded: "Reduces recalculation times by storing intermediate results in variables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_let",
        expectedOutput: "=LET(x,5,x+1)"
      },
      {
        id: "5",
        title: "LAMBDA Function",
        instruction: "In cell A1, type the formula '=LAMBDA(X,X+1)'.",
        summary: "Define a LAMBDA function to create modular spreadsheet code.",
        whyNeeded: "Makes spreadsheet code modular and reusable by encapsulating logic within a function.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_lambda",
        expectedOutput: "=LAMBDA(X,X+1)"
      },
      {
        id: "6",
        title: "INDIRECT Function",
        instruction: "In cell A1, type the formula '=INDIRECT(B1)'.",
        summary: "Add an indirect address to the formula.",
        whyNeeded: "Redirects formula references to other cells or ranges, allowing for dynamic formula creation.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_indirect",
        expectedOutput: "=INDIRECT(B1)"
      },
      {
        id: "7",
        title: "AGGREGATE Function",
        instruction: "In cell A1, type the formula '=AGGREGATE(9,6,B1:B5)'.",
        summary: "Run an aggregate sum using the AGGREGATE function.",
        whyNeeded: "Bypasses hidden lines or errors in the data by ignoring them during calculations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_aggregate",
        expectedOutput: "=AGGREGATE(9,6,B1:B5)"
      },
      {
        id: "8",
        title: "SUMPRODUCT Function",
        instruction: "In cell A1, type the formula '=SUMPRODUCT(B1:B5,C1:C5)'.",
        summary: "Sum the products of corresponding cells in two arrays.",
        whyNeeded: "Multiplies vectors to perform element-wise multiplication and summing.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "adv_sumproduct",
        expectedOutput: "=SUMPRODUCT(B1:B5,C1:C5)"
      }
    ]
  },
  {
    projectId: "excel-automation",
    environment: "linux",
    description: "Record macros, edit scripts, write VBA procedures, loops, variables, and user forms.",
    objective: "Master VBA and sheet automation controls.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Recording Macros",
        instruction: "To record a macro, navigate to the Developer tab, click 'Record Macro', and then select 'Use Relative References'.",
        summary: "Record a macro to capture UI flows.",
        whyNeeded: "Captures UI flows.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_record",
            arguments: {
              relative_references: true
            }
          }
        ],
        checkCommand: "macro_record",
        expectedOutput: "Macro Record"
      },
      {
        id: "2",
        title: "Editing Macros",
        instruction: "To edit a macro, open the Visual Basic Editor, navigate to the 'Modules' pane, and then modify the code.",
        summary: "Edit VBA code to clean scripts.",
        whyNeeded: "Cleans code scripts.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_edit",
            arguments: {}
          }
        ],
        checkCommand: "macro_edit",
        expectedOutput: "VBA Code Updated"
      },
      {
        id: "3",
        title: "VBA Basics",
        instruction: "To write a VBA module, open the Visual Basic Editor, navigate to the 'Modules' pane, and then create a new module.",
        summary: "Write a VBA module to start program routines.",
        whyNeeded: "Starts program routines.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_vba",
            arguments: {}
          }
        ],
        checkCommand: "macro_vba",
        expectedOutput: "Sub Run()"
      },
      {
        id: "4",
        title: "Loops",
        instruction: "To add a VBA loop, open the Visual Basic Editor, navigate to the 'Modules' pane, and then create a new loop using the 'For Each' statement.",
        summary: "Add a VBA loop to process ranges dynamically.",
        whyNeeded: "Processes ranges dynamically.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_loops",
            arguments: {}
          }
        ],
        checkCommand: "macro_loops",
        expectedOutput: "For Each Cell"
      },
      {
        id: "5",
        title: "Variables",
        instruction: "To declare a VBA variable, open the Visual Basic Editor, navigate to the 'Modules' pane, and then declare a new variable using the 'Dim' statement.",
        summary: "Declare a VBA variable to reserve system memory.",
        whyNeeded: "Reserves system memory.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_vars",
            arguments: {}
          }
        ],
        checkCommand: "macro_vars",
        expectedOutput: "Dim x As Integer"
      },
      {
        id: "6",
        title: "UserForms",
        instruction: "To create a user form, open the Visual Basic Editor, navigate to the 'Insert' menu, and then select 'User Form'.",
        summary: "Create a user form to build custom panels.",
        whyNeeded: "Builds custom panels.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_forms",
            arguments: {}
          }
        ],
        checkCommand: "macro_forms",
        expectedOutput: "Form Displayed"
      },
      {
        id: "7",
        title: "Event Procedures",
        instruction: "To define an event trigger, open the Visual Basic Editor, navigate to the 'Insert' menu, and then select 'Procedure'.",
        summary: "Define an event trigger to automate responses.",
        whyNeeded: "Automates responses.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            text: "macro_events",
            arguments: {}
          }
        ],
        checkCommand: "macro_events",
        expectedOutput: "SheetChange Event"
      }
    ]
  },
  {
    projectId: "excel-collaboration",
    environment: "linux",
    description: "Configure Excel workbook collaboration features, including comments, sharing rules, protection, and version history.",
    objective: "Coordinate workbook sharing and collaboration.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Add Comments",
        instruction: "Enter 'Feedback Added' in cell A1.",
        summary: "Add a comment to the workbook.",
        whyNeeded: "Log feedback and track changes.",
        pillarConnection: "Data Analysis",
        commands: [{text: "Open the Excel workbook in the Linux environment.", explanation: "Execute command"}],
        checkCommand: "collab_comments",
        expectedOutput: "Feedback Added"
      },
      {
        id: "2",
        title: "Configure Sharing Rules",
        instruction: "Enter 'Reference Note' in cell A1.",
        summary: "Share the workbook with others.",
        whyNeeded: "Invite remote editors and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'Share' button in the Excel ribbon."
        ],
        checkCommand: "collab_notes",
        expectedOutput: "Reference Note"
      },
      {
        id: "3",
        title: "Enable Co-authoring",
        instruction: "Enter 'Session Sync' in cell A1.",
        summary: "Enable co-authoring for real-time collaboration.",
        whyNeeded: "Save edits live and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'Co-authoring' button in the Excel ribbon."
        ],
        checkCommand: "collab_coauthor",
        expectedOutput: "Session Sync"
      },
      {
        id: "4",
        title: "Share Workbook",
        instruction: "Enter 'Link Shared' in cell A1.",
        summary: "Share the workbook with others via a link.",
        whyNeeded: "Invite remote editors and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'Share' button in the Excel ribbon and select 'Get a link'."
        ],
        checkCommand: "collab_share",
        expectedOutput: "Link Shared"
      },
      {
        id: "5",
        title: "View Version History",
        instruction: "Enter 'v1.2 Restored' in cell A1.",
        summary: "View the version history of the workbook.",
        whyNeeded: "Recover corrupt sheets and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'File' tab in the Excel ribbon and select 'Info'."
        ],
        checkCommand: "collab_version",
        expectedOutput: "v1.2 Restored"
      },
      {
        id: "6",
        title: "Protect Workbook",
        instruction: "Enter 'Structure Locked' in cell A1.",
        summary: "Protect the workbook from unauthorized changes.",
        whyNeeded: "Prevent tab deletions and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'Review' tab in the Excel ribbon and select 'Protect Workbook'."
        ],
        checkCommand: "collab_protect",
        expectedOutput: "Structure Locked"
      },
      {
        id: "7",
        title: "Track Changes",
        instruction: "Enter 'Changes Logged' in cell A1.",
        summary: "Track changes made to the workbook.",
        whyNeeded: "Review operator cells and track changes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Click on the 'Review' tab in the Excel ribbon and select 'Track Changes'."
        ],
        checkCommand: "collab_track",
        expectedOutput: "Changes Logged"
      }
    ]
  },
  {
    projectId: "excel-import-export",
    environment: "linux",
    description: "Sync various data formats into your workbook pages.",
    objective: "Complete import and export configurations.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Import CSV",
        instruction: "Enter 'Import CSV' in cell A1.",
        summary: "Sync CSV files.",
        whyNeeded: "Feeds basic rows.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'Import CSV' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "Import CSV"
      },
      {
        id: "2",
        title: "Import Text",
        instruction: "Enter 'Parse Text' in cell A1.",
        summary: "Sync text files.",
        whyNeeded: "Imports legacy logs.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'Parse Text' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "Parse Text"
      },
      {
        id: "3",
        title: "Import XML",
        instruction: "Enter 'XML Mapping' in cell A1.",
        summary: "Load XML schema.",
        whyNeeded: "Interacts with APIs.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'XML Mapping' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "XML Mapping"
      },
      {
        id: "4",
        title: "Export PDF",
        instruction: "Enter 'Print PDF' in cell A1.",
        summary: "Export PDF files.",
        whyNeeded: "Saves reports offline.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'Print PDF' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "Print PDF"
      },
      {
        id: "5",
        title: "Import Web Data",
        instruction: "Enter 'API Sync' in cell A1.",
        summary: "Fetch URL data.",
        whyNeeded: "Loads web constants.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'API Sync' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "API Sync"
      },
      {
        id: "6",
        title: "Import Database Connections",
        instruction: "Enter 'SQL Query' in cell A1.",
        summary: "Query SQL server.",
        whyNeeded: "Syncs live columns.",
        pillarConnection: "Data Analysis",
        commands: [
          "echo 'SQL Query' > file.txt"
        ],
        checkCommand: "cat file.txt",
        expectedOutput: "SQL Query"
      }
    ]
  },
  {
    projectId: "excel-printing",
    environment: "linux",
    description: "Define print areas, add custom header titles, page setups, scaling, and breaks.",
    objective: "Prepare sheet margins for print routing.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Define Print Area",
        instruction: "Select the range of cells you want to print.",
        summary: "Limit print cells to the selected range.",
        whyNeeded: "Saves page space and improves print efficiency.",
        pillarConnection: "Data Analysis",
        commands: [{text: "Select the range of cells you want to print.", explanation: "Execute command"}],
        checkCommand: "print_area",
        expectedOutput: "Print Range Set"
      },
      {
        id: "2",
        title: "Add Custom Header Titles",
        instruction: "Go to the 'Header & Footer' section and click on 'Custom Header'.",
        summary: "Set custom header titles for your printout.",
        whyNeeded: "Adds page numbers and improves print readability.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Header & Footer' section and click on 'Custom Header'.",
          "Enter your custom header title in the 'Header' field."
        ],
        checkCommand: "print_headers",
        expectedOutput: "Header Title"
      },
      {
        id: "3",
        title: "Set Page Layout",
        instruction: "Go to the 'Page Layout' tab and select 'Landscape' under 'Orientation'.",
        summary: "Set the page layout to landscape.",
        whyNeeded: "Fits wide datasets and improves print readability.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Page Layout' tab and select 'Landscape' under 'Orientation'."
        ],
        checkCommand: "print_setup",
        expectedOutput: "Landscape Mode"
      },
      {
        id: "4",
        title: "Scale Layout",
        instruction: "Go to the 'Page Setup' dialog box and select 'Fit to 1 page wide' under 'Scaling'.",
        summary: "Scale the layout to fit one page wide.",
        whyNeeded: "Prevents vertical spill and improves print efficiency.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Page Setup' dialog box and select 'Fit to 1 page wide' under 'Scaling'."
        ],
        checkCommand: "print_scaling",
        expectedOutput: "Fit to 1 Page"
      },
      {
        id: "5",
        title: "Insert Page Breaks",
        instruction: "Go to the 'Page Breaks' dialog box and select 'Insert page break' under 'Breaks'.",
        summary: "Insert page breaks to divide summaries.",
        whyNeeded: "Divides summaries and improves print readability.",
        pillarConnection: "Data Analysis",
        commands: [
          "Go to the 'Page Breaks' dialog box and select 'Insert page break' under 'Breaks'."
        ],
        checkCommand: "print_breaks",
        expectedOutput: "Page Breaks Set"
      }
    ]
  },
  {
    projectId: "excel-dashboards",
    environment: "linux",
    description: "Design executive dashboards with slicers, timelines, dynamic charts, and KPIs.",
    objective: "Develop high-performance executive dashboards.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "KPI Dashboards",
        instruction: "Enter the KPI Widget in cell A1.",
        summary: "Assemble the KPI widget.",
        whyNeeded: "Tracks key metrics.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_kpi",
        expectedOutput: "KPI Widget"
      },
      {
        id: "2",
        title: "Interactive Dashboards",
        instruction: "Switch to Interactive Mode in cell A1.",
        summary: "Link filter events.",
        whyNeeded: "Updates panels live.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_interactive",
        expectedOutput: "Interactive Mode"
      },
      {
        id: "3",
        title: "Slicers",
        instruction: "Enter Dashboard Slicers in cell A1.",
        summary: "Setup dashboard slicers.",
        whyNeeded: "Filters charts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_slicers",
        expectedOutput: "Dashboard Slicers"
      },
      {
        id: "4",
        title: "Timelines",
        instruction: "Enter Dashboard Timelines in cell A1.",
        summary: "Setup timelines.",
        whyNeeded: "Filters dates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_timelines",
        expectedOutput: "Dashboard Timelines"
      },
      {
        id: "5",
        title: "Dynamic Charts",
        instruction: "Enter Dynamic Chart in cell A1.",
        summary: "Add variable charts.",
        whyNeeded: "Adapts sizes automatically.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_charts",
        expectedOutput: "Dynamic Chart"
      },
      {
        id: "6",
        title: "Executive Reports",
        instruction: "Enter Exec Report in cell A1.",
        summary: "Compile print pages.",
        whyNeeded: "Summarizes parameters.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dash_reports",
        expectedOutput: "Exec Report"
      }
    ]
  },
  {
    projectId: "excel-business-apps",
    environment: "linux",
    description: "Build enterprise expense trackers, budgets, inventory pages, and payrolls.",
    objective: "Complete corporate spreadsheet builds.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Budgeting",
        instruction: "Enter 'Corporate Budget' in cell A1.",
        summary: "Build a budget.",
        whyNeeded: "Plan overhead cash.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_budget",
        expectedOutput: "Corporate Budget"
      },
      {
        id: "2",
        title: "Expense Tracking",
        instruction: "Enter 'Expense Tracker' in cell A1.",
        summary: "Build an expense tracker.",
        whyNeeded: "Monitor outlays.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_expense",
        expectedOutput: "Expense Tracker"
      },
      {
        id: "3",
        title: "Inventory Management",
        instruction: "Enter 'Inventory Log' in cell A1.",
        summary: "Build an inventory list.",
        whyNeeded: "Track warehouse stocks.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_inventory",
        expectedOutput: "Inventory Log"
      },
      {
        id: "4",
        title: "Sales Reports",
        instruction: "Enter 'Sales Summary' in cell A1.",
        summary: "Build a sales report.",
        whyNeeded: "Track revenue margins.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_sales",
        expectedOutput: "Sales Summary"
      },
      {
        id: "5",
        title: "HR Reporting",
        instruction: "Enter 'HR Roster' in cell A1.",
        summary: "Build a roster.",
        whyNeeded: "Coordinate headcounts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_hr",
        expectedOutput: "HR Roster"
      },
      {
        id: "6",
        title: "Payroll",
        instruction: "Enter 'Payroll Calculator' in cell A1.",
        summary: "Build a payroll calculator.",
        whyNeeded: "Compute tax brackets.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_payroll",
        expectedOutput: "Payroll Calculator"
      },
      {
        id: "7",
        title: "Financial Modeling",
        instruction: "Enter 'Forecast Model' in cell A1.",
        summary: "Build a finance model.",
        whyNeeded: "Compute future yields.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_fin_model",
        expectedOutput: "Forecast Model"
      },
      {
        id: "8",
        title: "Forecasting",
        instruction: "Enter 'Growth Predictor' in cell A1.",
        summary: "Model regression trends.",
        whyNeeded: "Forecast cash curves.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_forecast",
        expectedOutput: "Growth Predictor"
      },
      {
        id: "9",
        title: "Project Management",
        instruction: "Enter 'Gantt Timeline' in cell A1.",
        summary: "Build a Gantt chart.",
        whyNeeded: "Manage milestone dates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_pm",
        expectedOutput: "Gantt Timeline"
      },
      {
        id: "10",
        title: "Risk Analysis",
        instruction: "Enter 'Risk Registry' in cell A1.",
        summary: "Build a risk registry.",
        whyNeeded: "Assess project threats.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "biz_risk",
        expectedOutput: "Risk Registry"
      }
    ]
  },
  {
    projectId: "excel-advanced-analytics",
    environment: "linux",
    description: "Run linear regressions, trend analysis, forecasts, and Monte Carlo simulations.",
    objective: "Complete advanced analytics and simulations.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Linear Regression",
        instruction: "Enter the command 'an_regression' in the terminal.",
        summary: "Conduct linear regression to map variables' correlation.",
        whyNeeded: "Maps variables correlation.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_regression", explanation: "Execute command"}],
        checkCommand: "an_regression",
        expectedOutput: "Regression OK"
      },
      {
        id: "2",
        title: "Forecasting",
        instruction: "Enter the command 'an_forecast' in the terminal.",
        summary: "Predict values to find seasonal variations.",
        whyNeeded: "Finds seasonal variations.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_forecast", explanation: "Execute command"}],
        checkCommand: "an_forecast",
        expectedOutput: "Forecast OK"
      },
      {
        id: "3",
        title: "Trend Analysis",
        instruction: "Enter the command 'an_trend' in the terminal.",
        summary: "Map historical trends to track long-term growth.",
        whyNeeded: "Tracks long-term growth.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_trend", explanation: "Execute command"}],
        checkCommand: "an_trend",
        expectedOutput: "Trend OK"
      },
      {
        id: "4",
        title: "Monte Carlo Simulation",
        instruction: "Enter the command 'an_monte_carlo' in the terminal.",
        summary: "Run simulation to model probability distributions.",
        whyNeeded: "Models probability distributions.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_monte_carlo", explanation: "Execute command"}],
        checkCommand: "an_monte_carlo",
        expectedOutput: "Sim OK"
      },
      {
        id: "5",
        title: "Enable Analysis ToolPak",
        instruction: "Enter the command 'an_toolpak' in the terminal.",
        summary: "Enable Analysis ToolPak to unlock complex ANOVA calculators.",
        whyNeeded: "Unlocks complex ANOVA calculators.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_toolpak", explanation: "Execute command"}],
        checkCommand: "an_toolpak",
        expectedOutput: "ToolPak OK"
      },
      {
        id: "6",
        title: "Scenario Analysis",
        instruction: "Enter the command 'an_scenario' in the terminal.",
        summary: "Evaluate case matrix to help outline risk bands.",
        whyNeeded: "Helps outline risk bands.",
        pillarConnection: "Data Analysis",
        commands: [{text: "an_scenario", explanation: "Execute command"}],
        checkCommand: "an_scenario",
        expectedOutput: "Scenario OK"
      }
    ]
  }
];
