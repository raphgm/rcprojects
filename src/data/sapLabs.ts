import { LabContent } from '../types/content';

export const sapLabs: LabContent[] = [
  // LEVEL 1: SAP Foundations
  {
    projectId: "sap-intro",
    environment: "linux",
    description: "Understand the SAP ecosystem, ERP systems, architecture, GUI navigation, and client landscapes.",
    objective: "Explore the foundations of SAP ERP and S/4HANA.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Explore the SAP ecosystem",
        instruction: "Open the SAP ecosystem map by entering the Transaction Code 'ECO' in the command bar.",
        summary: "Launch ecosystem.",
        whyNeeded: "Exploring product suites outlines resource bounds.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "ECO",
            description: "Open SAP ecosystem map"
          }
        ],
        checkCommand: "sap_eco",
        expectedOutput: "ECO"
      },
      {
        id: "2",
        title: "Understand SAP ERP vs SAP S/4HANA",
        instruction: "Switch database view layers by entering 'S4HANA' in the command field.",
        summary: "Compare ERP architectures.",
        whyNeeded: "S/4HANA replaces legacy disk storage with in-memory HANA models.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "S4HANA",
            description: "Switch database view layers"
          }
        ],
        checkCommand: "sap_s4hana_comp",
        expectedOutput: "S4HANA"
      },
      {
        id: "3",
        title: "SAP GUI vs SAP Fiori",
        instruction: "Switch to Fiori interface by toggling the Fiori tab in the header bar.",
        summary: "Analyze client options.",
        whyNeeded: "Fiori provides responsive web views; GUI offers classic transaction grids.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "Fiori",
            description: "Switch to Fiori interface"
          }
        ],
        checkCommand: "sap_fiori_gui",
        expectedOutput: "Fiori"
      },
      {
        id: "4",
        title: "SAP architecture",
        instruction: "View three-tier layouts by entering 'ARCH' in the command field.",
        summary: "Examine system layers.",
        whyNeeded: "SAP uses database, application server, and presentation client tiers.",
        pillarConnection: "Security",
        commands: [
          {
            command: "ARCH",
            description: "View SAP architecture"
          }
        ],
        checkCommand: "sap_arch",
        expectedOutput: "ARCH"
      },
      {
        id: "5",
        title: "SAP landscapes (DEV, QA, PRD)",
        instruction: "Inspect dev-test routes by entering 'LAND' in the command field.",
        summary: "Inspect landscapes.",
        whyNeeded: "Isolating developers from production runs secures enterprise operations.",
        pillarConnection: "Security",
        commands: [
          {
            command: "LAND",
            description: "Inspect SAP landscapes"
          }
        ],
        checkCommand: "sap_landscape",
        expectedOutput: "LAND"
      },
      {
        id: "6",
        title: "SAP client concept",
        instruction: "Display client separation data by entering 'CLIENT' in the command field.",
        summary: "Observe clients.",
        whyNeeded: "Client boundaries isolate user configuration in single server hosts.",
        pillarConnection: "Security",
        commands: [
          {
            command: "CLIENT",
            description: "Display client separation data"
          }
        ],
        checkCommand: "sap_client",
        expectedOutput: "CLIENT"
      },
      {
        id: "7",
        title: "SAP transport system",
        instruction: "Open the transport organizer screen by entering '/NSTMS' in the command field.",
        summary: "Analyze transport rules.",
        whyNeeded: "Transports copy configuration objects between landscape hosts.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "/NSTMS",
            description: "Open SAP transport organizer screen"
          }
        ],
        checkCommand: "sap_stms_tcode",
        expectedOutput: "STMS"
      },
      {
        id: "8",
        title: "SAP navigation",
        instruction: "Navigate back to Easy Access by entering '/N' in the command bar.",
        summary: "Familiarize with navigation.",
        whyNeeded: "Navigation speeds up operator workflow.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "/N",
            description: "Navigate back to Easy Access"
          }
        ],
        checkCommand: "sap_nav_menu",
        expectedOutput: "EASY_ACCESS"
      }
    ]
  },
  {
    projectId: "sap-install",
    environment: "linux",
    description: "Learn to install the SAP GUI client, log in, configure user profiles, and create Easy Access shortcuts.",
    objective: "Install SAP GUI and establish server sessions.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Installing SAP GUI",
        instruction: "Verify the installation path by entering 'GUI_INSTALL' in the command bar.",
        summary: "Install the SAP GUI client.",
        whyNeeded: "The presentation GUI layers bind user events to background servers.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "GUI_INSTALL",
            expectedOutput: "GUI_INSTALL"
          }
        ],
        checkCommand: "sap_gui_inst"
      },
      {
        id: "2",
        title: "Connecting to an SAP server",
        instruction: "Establish a server handshake by typing 'CONNECT' in the command field.",
        summary: "Establish a connection to the SAP server.",
        whyNeeded: "SAP requires gateway router definitions to authenticate remote clients.",
        pillarConnection: "Security",
        commands: [
          {
            command: "CONNECT",
            expectedOutput: "CONNECT"
          }
        ],
        checkCommand: "sap_server_conn"
      },
      {
        id: "3",
        title: "Logging in",
        instruction: "Load the login validation screen by typing '/NSU01' in the command field.",
        summary: "Verify user credentials.",
        whyNeeded: "Authentication gates access to corporate ledgers.",
        pillarConnection: "Security",
        commands: [
          {
            command: "/NSU01",
            expectedOutput: "SU01"
          }
        ],
        checkCommand: "sap_login"
      },
      {
        id: "4",
        title: "User profiles",
        instruction: "Initialize the user profile configuration by typing 'DEVELOPER' in the SU01 User field.",
        summary: "Assign a user profile.",
        whyNeeded: "User profiles bind operator parameters to active sessions.",
        pillarConnection: "Security",
        commands: [
          {
            command: "DEVELOPER",
            expectedOutput: "DEVELOPER"
          }
        ],
        checkCommand: "sap_profiles"
      },
      {
        id: "5",
        title: "SAP Easy Access",
        instruction: "Load the main Easy Access navigation tree by typing '/N' in the command field.",
        summary: "Verify Easy Access functionality.",
        whyNeeded: "Easy Access provides access to all authorized transaction trees.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "/N",
            expectedOutput: "EASY_ACCESS"
          }
        ],
        checkCommand: "sap_easy_access"
      },
      {
        id: "6",
        title: "Favorites",
        instruction: "Add transaction shortcuts by typing 'FAV' in the command bar.",
        summary: "Pin favorite transactions.",
        whyNeeded: "Favorites speed up daily routines by eliminating path searching.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "FAV",
            expectedOutput: "FAV"
          }
        ],
        checkCommand: "sap_favorites"
      },
      {
        id: "7",
        title: "Personalization",
        instruction: "Customize GUI themes by typing 'PERS' in the command bar.",
        summary: "Apply GUI themes.",
        whyNeeded: "Personalization matches interface variables to user preferences.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "PERS",
            expectedOutput: "PERS"
          }
        ],
        checkCommand: "sap_pers"
      },
      {
        id: "8",
        title: "SAP shortcuts",
        instruction: "Verify active desk widgets by typing 'SHORTCUT' in the command bar.",
        summary: "Add SAP shortcuts.",
        whyNeeded: "Shortcuts launch transaction screens directly from the OS desktop.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "SHORTCUT",
            expectedOutput: "SHORTCUT"
          }
        ],
        checkCommand: "sap_shortcuts"
      }
    ]
  },
  {
    projectId: "sap-navigation",
    environment: "linux",
    description: "Master SAP transaction codes (T-Codes), menus, variants, search helps, and session controls.",
    objective: "Navigate SAP application servers.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Navigate Transactions (T-Codes)",
        instruction: "Navigate to 'SU01' to verify transaction code routing.",
        summary: "Route with T-Codes.",
        whyNeeded: "T-Codes jump to SAP program codes immediately.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "SU01"
          }
        ],
        checkCommand: "sap_tcode_su01",
        expectedOutput: "SU01"
      },
      {
        id: "2",
        title: "Verify Main Menu Tree Views",
        instruction: "Type '/N' to verify main menu tree views.",
        summary: "Check menus.",
        whyNeeded: "Menus map modules for business processing.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "/N"
          }
        ],
        checkCommand: "sap_menus",
        expectedOutput: "EASY_ACCESS"
      },
      {
        id: "3",
        title: "Enable F4 Search",
        instruction: "Type 'F4' in the command field to trigger data lookup suggestions.",
        summary: "Enable F4 search.",
        whyNeeded: "Search help indexes database keys.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            type: "terminal",
            input: "F4"
          }
        ],
        checkCommand: "sap_search_help",
        expectedOutput: "F4"
      },
      {
        id: "4",
        title: "Customize Report Parameters",
        instruction: "Type 'VARIANT' in the command bar to customize report parameters.",
        summary: "Save variant.",
        whyNeeded: "Variants store repetitive input parameters.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "VARIANT"
          }
        ],
        checkCommand: "sap_variants",
        expectedOutput: "VARIANT"
      },
      {
        id: "5",
        title: "Adjust Grid Outputs",
        instruction: "Type 'LAYOUT' in the command bar to adjust grid outputs.",
        summary: "Set layouts.",
        whyNeeded: "Layouts format lists for presentation.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "LAYOUT"
          }
        ],
        checkCommand: "sap_layouts",
        expectedOutput: "LAYOUT"
      },
      {
        id: "6",
        title: "Create Active Session Monitors",
        instruction: "Type '/O' in the command field to trigger active session monitors.",
        summary: "Create session.",
        whyNeeded: "Multiple sessions allow executing parallel transactions.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "/O"
          }
        ],
        checkCommand: "sap_sessions",
        expectedOutput: "SESSIONS"
      },
      {
        id: "7",
        title: "Highlight Command Structures",
        instruction: "Type 'CMD' in the command field to highlight command structures.",
        summary: "Verify command bar.",
        whyNeeded: "The command field routes GUI screens dynamically.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "CMD"
          }
        ],
        checkCommand: "sap_command_field",
        expectedOutput: "CMD"
      },
      {
        id: "8",
        title: "Check System Parameters",
        instruction: "Type 'STATUS' in the command bar to check system parameters.",
        summary: "Check system status.",
        whyNeeded: "Status reports system kernel release versions.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "terminal",
            input: "STATUS"
          }
        ],
        checkCommand: "sap_sys_status",
        expectedOutput: "STATUS"
      }
    ]
  },
  {
    projectId: "sap-security",
    environment: "linux",
    description: "Learn security basics: manage users, create roles, assign authorization profiles, and analyze authorization errors.",
    objective: "Enforce SAP user security rules.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Create User Account",
        instruction: "Open SU01 and enter 'DEVELOPER' in the User input field.",
        summary: "Create a user account.",
        whyNeeded: "Users authorize personnel access in the active client.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_user",
        expectedOutput: "DEVELOPER"
      },
      {
        id: "2",
        title: "Assign Security Role",
        instruction: "Under Role field in SU01, type 'SAP_ALL' to verify role assignments.",
        summary: "Assign a security role.",
        whyNeeded: "Roles group authorization objects.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_role",
        expectedOutput: "SAP_ALL"
      },
      {
        id: "3",
        title: "Verify System Security Profiles",
        instruction: "Type 'PROF' in the command bar to check system security profiles.",
        summary: "Verify system security profiles.",
        whyNeeded: "Profiles map low-level system permissions to the OS.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_profiles",
        expectedOutput: "PROF"
      },
      {
        id: "4",
        title: "Analyze Authorizations",
        instruction: "Type 'AUTH' in the command bar to check object checks.",
        summary: "Analyze authorizations.",
        whyNeeded: "Permissions block database write paths.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_auth",
        expectedOutput: "AUTH"
      },
      {
        id: "5",
        title: "Set Password Policies",
        instruction: "Under password field in SU01, enter 'InitPass123' to set credentials.",
        summary: "Set password policies.",
        whyNeeded: "Strong passwords protect administrative users.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_password",
        expectedOutput: "InitPass123"
      },
      {
        id: "6",
        title: "Save SU01 Records",
        instruction: "Save the SU01 user by clicking 'Save User Profile'.",
        summary: "Save SU01 records.",
        whyNeeded: "Committing SU01 updates the active user database.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_su01_save",
        expectedOutput: "true"
      },
      {
        id: "7",
        title: "Open Authorization Check Debugger",
        instruction: "Type '/NSU53' in the command field to open the authorization check debugger.",
        summary: "Open SU53.",
        whyNeeded: "SU53 reports failed permission checks to SREs.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "sec_su53",
        expectedOutput: "SU53"
      }
    ]
  },

  // LEVEL 2: SAP Business Processes
  {
    projectId: "sap-finance",
    environment: "linux",
    description: "Configure Finance (FI) elements: company codes, Chart of Accounts, journal entries, invoice processing, and reconciliations.",
    objective: "Manage general ledger records.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Configure Company Code",
        instruction: "Enter the command 'FI_COMP' in the command bar to configure company code bounds.",
        summary: "Define company code.",
        whyNeeded: "Company codes define isolated reporting entities.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_comp",
        expectedOutput: "FI_COMP"
      },
      {
        id: "2",
        title: "Load General Ledger",
        instruction: "Enter the command '/NFB50' to load General Ledger posting (FB50).",
        summary: "Load G/L ledger.",
        whyNeeded: "Ledgers organize accounting journal entries.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_gl",
        expectedOutput: "FB50"
      },
      {
        id: "3",
        title: "Configure Chart of Accounts",
        instruction: "Enter the command 'COA' in the command bar to configure accounts schemas.",
        summary: "Define COA rules.",
        whyNeeded: "COA schemas organize standard corporate accounts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_coa",
        expectedOutput: "COA"
      },
      {
        id: "4",
        title: "Post Journal Entries",
        instruction: "Enter the command 'JOURNAL' in the command bar to post ledger adjustments.",
        summary: "Apply journal entries.",
        whyNeeded: "Journals log transactional adjustments.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_journal",
        expectedOutput: "JOURNAL"
      },
      {
        id: "5",
        title: "Process Customer Invoices",
        instruction: "Enter the command 'CUST_INV' in the command bar to process customer invoices.",
        summary: "Register customer bills.",
        whyNeeded: "Invoices document sales receivables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_cust_inv",
        expectedOutput: "CUST_INV"
      },
      {
        id: "6",
        title: "Process Vendor Invoices",
        instruction: "Enter the command 'VEND_INV' in the command bar to process vendor invoice payments.",
        summary: "Register vendor bills.",
        whyNeeded: "Vendor invoices check raw item purchases.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_vend_inv",
        expectedOutput: "VEND_INV"
      },
      {
        id: "7",
        title: "Initiate Payment Processing",
        instruction: "Enter the command 'PAYMENT' in the command bar to initiate banking outflows.",
        summary: "Process payments.",
        whyNeeded: "Payment programs settle liabilities.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_payment",
        expectedOutput: "PAYMENT"
      },
      {
        id: "8",
        title: "Reconcile Bank Statements",
        instruction: "Enter the command 'RECON' in the command bar to reconcile ledger statements.",
        summary: "Reconcile bank books.",
        whyNeeded: "Reconciliations confirm cash ledger balances match banking reports.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_recon",
        expectedOutput: "RECON"
      },
      {
        id: "9",
        title: "Generate Financial Reports",
        instruction: "Enter the command 'FI_REPORTS' in the command bar to load trial balance outputs.",
        summary: "Generate financial reports.",
        whyNeeded: "Reports compile balance sheet positions for auditing.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "fi_reports",
        expectedOutput: "FI_REPORTS"
      }
    ]
  },
  {
    projectId: "sap-controlling",
    environment: "linux",
    description: "Configure Controlling (CO) elements: cost centers, profit centers, internal orders, allocation rules, and costing models.",
    objective: "Implement cost management targets.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Configure Cost Centers",
        instruction: "Type 'CO_COST_CTR' in the command bar to monitor cost centers.",
        summary: "Allocate cost center.",
        whyNeeded: "Cost centers monitor departments' expenses.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_cost_ctr",
        expectedOutput: "CO_COST_CTR"
      },
      {
        id: "2",
        title: "Configure Profit Centers",
        instruction: "Type 'CO_PROFIT_CTR' in the command bar to verify profit centers.",
        summary: "Allocate profit center.",
        whyNeeded: "Profit centers isolate margin allocations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_profit_ctr",
        expectedOutput: "CO_PROFIT_CTR"
      },
      {
        id: "3",
        title: "Configure Internal Orders",
        instruction: "Type 'CO_INT_ORDER' in the command bar.",
        summary: "Apply internal orders.",
        whyNeeded: "Orders track marketing campaign budgets.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_int_order",
        expectedOutput: "CO_INT_ORDER"
      },
      {
        id: "4",
        title: "Configure Cost Allocation",
        instruction: "Type 'CO_ALLOCATION' in the command bar.",
        summary: "Distribute costs.",
        whyNeeded: "Allocations spread utilities overheads across divisions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_allocation",
        expectedOutput: "CO_ALLOCATION"
      },
      {
        id: "5",
        title: "Configure Product Costing",
        instruction: "Type 'CO_PRODUCT_COST' in the command bar.",
        summary: "Solve production costing.",
        whyNeeded: "Costing solves inventory valuation.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_prod_cost",
        expectedOutput: "CO_PRODUCT_COST"
      },
      {
        id: "6",
        title: "Configure Profitability Analysis",
        instruction: "Type 'CO_PA' in the command bar to load margin reports.",
        summary: "Load CO-PA.",
        whyNeeded: "Profitability reports show sales channels' profits.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "co_pa",
        expectedOutput: "CO_PA"
      }
    ]
  },
  {
    projectId: "sap-sales",
    environment: "linux",
    description: "Process Sales and Distribution (SD) flows: customer masters, pricing, shipping, packing, and billing.",
    objective: "Complete order-to-cash (O2C) processing.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Customer Master",
        instruction: "Check customer masters by typing 'CUST_MAST' in the command bar.",
        summary: "Load customer records.",
        whyNeeded: "Customer masters list delivery addresses and shipping instructions.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "CUST_MAST",
            description: "Check customer masters"
          }
        ],
        checkCommand: "sd_cust_mast",
        expectedOutput: "CUST_MAST"
      },
      {
        id: "2",
        title: "Sales Order",
        instruction: "Navigate to transaction code 'VA01' and enter '100240' in the Sold-To field and 'MAT-01' in the Material field.",
        summary: "Post sales order.",
        whyNeeded: "Sales orders log buyer commitments.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "VA01",
            description: "Navigate to transaction code 'VA01'"
          },
          {
            command: "100240",
            description: "Enter '100240' in the Sold-To field"
          },
          {
            command: "MAT-01",
            description: "Enter 'MAT-01' in the Material field"
          }
        ],
        checkCommand: "sd_sales_orders",
        expectedOutput: "VA01"
      },
      {
        id: "3",
        title: "Pricing",
        instruction: "Check sales conditions by typing 'PRICING' in the command bar.",
        summary: "Calculate pricing.",
        whyNeeded: "Pricing systems determine sales discounts.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "PRICING",
            description: "Check sales conditions"
          }
        ],
        checkCommand: "sd_pricing",
        expectedOutput: "PRICING"
      },
      {
        id: "4",
        title: "Delivery",
        instruction: "Check delivery by typing 'DELIVERY' in the command bar.",
        summary: "Post delivery.",
        whyNeeded: "Delivery schedules shipments.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "DELIVERY",
            description: "Check delivery"
          }
        ],
        checkCommand: "sd_delivery",
        expectedOutput: "DELIVERY"
      },
      {
        id: "5",
        title: "Picking",
        instruction: "Check picking by typing 'PICKING' in the command bar.",
        summary: "Pick warehouse items.",
        whyNeeded: "Picking transfers stock items to loading docks.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "PICKING",
            description: "Check picking"
          }
        ],
        checkCommand: "sd_picking",
        expectedOutput: "PICKING"
      },
      {
        id: "6",
        title: "Packing",
        instruction: "Check packing by typing 'PACKING' in the command bar.",
        summary: "Pack items.",
        whyNeeded: "Packing groups boxes into pallets.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "PACKING",
            description: "Check packing"
          }
        ],
        checkCommand: "sd_packing",
        expectedOutput: "PACKING"
      },
      {
        id: "7",
        title: "Shipping",
        instruction: "Check shipping by typing 'SHIPPING' in the command bar.",
        summary: "Post shipment.",
        whyNeeded: "Shipping verifies truck handoffs.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "SHIPPING",
            description: "Check shipping"
          }
        ],
        checkCommand: "sd_shipping",
        expectedOutput: "SHIPPING"
      },
      {
        id: "8",
        title: "Billing",
        instruction: "Check billing by typing 'BILLING' in the command bar.",
        summary: "Create invoice billing.",
        whyNeeded: "Billing issues customer invoices.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "BILLING",
            description: "Check billing"
          }
        ],
        checkCommand: "sd_billing",
        expectedOutput: "BILLING"
      },
      {
        id: "9",
        title: "Returns",
        instruction: "Check returns by typing 'RETURNS' in the command bar.",
        summary: "Process returns.",
        whyNeeded: "Returns credit customers for damaged stock.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "RETURNS",
            description: "Check returns"
          }
        ],
        checkCommand: "sd_returns",
        expectedOutput: "RETURNS"
      }
    ]
  },
  {
    projectId: "sap-materials",
    environment: "linux",
    description: "Process Materials Management (MM) flows: material master, purchase requisitions, POs, goods receipts, and invoices.",
    objective: "Complete procure-to-pay (P2P) setups.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Material Master",
        instruction: "In the command bar, type `MM_MAT_MAST` to inspect material records.",
        summary: "Check material masters.",
        whyNeeded: "Material master records list weights and categories.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_MAT_MAST",
        expectedOutput: "MM_MAT_MAST"
      },
      {
        id: "2",
        title: "Vendors",
        instruction: "In the command bar, type `MM_VENDORS` to check supplier credentials.",
        summary: "Check vendors.",
        whyNeeded: "Vendor parameters specify payment terms.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_VENDORS",
        expectedOutput: "MM_VENDORS"
      },
      {
        id: "3",
        title: "Purchase Requisitions",
        instruction: "In the command bar, type `MM_PURCH_REQ`.",
        summary: "Post purchase requisition.",
        whyNeeded: "Requisitions ask procurement to acquire stock.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_PURCH_REQ",
        expectedOutput: "MM_PURCH_REQ"
      },
      {
        id: "4",
        title: "Purchase Orders",
        instruction: "Navigate to transaction code `ME21N`. Enter `VEND-01` in the Vendor field and `1000` in the PurchOrg field.",
        summary: "Post purchase order.",
        whyNeeded: "Purchase orders legalize vendor acquisitions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ME21N",
        expectedOutput: "ME21N"
      },
      {
        id: "5",
        title: "Goods Receipt",
        instruction: "In the command bar, type `MM_GOODS_REC` to post warehouse delivery receipts.",
        summary: "Log goods receipt.",
        whyNeeded: "Receipts log item handoffs in inventory databases.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_GOODS_REC",
        expectedOutput: "MM_GOODS_REC"
      },
      {
        id: "6",
        title: "Invoice Verification",
        instruction: "In the command bar, type `MM_INV_VERIF`.",
        summary: "Verify vendor invoices.",
        whyNeeded: "Invoice verification checks PO rates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_INV_VERIF",
        expectedOutput: "MM_INV_VERIF"
      },
      {
        id: "7",
        title: "Inventory Management",
        instruction: "In the command bar, type `MM_INV_MGMT`.",
        summary: "Check inventory.",
        whyNeeded: "Inventory tracks storage location metrics.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_INV_MGMT",
        expectedOutput: "MM_INV_MGMT"
      },
      {
        id: "8",
        title: "Physical Inventory",
        instruction: "In the command bar, type `MM_PHYS_INV`.",
        summary: "Process physical count.",
        whyNeeded: "Physical inventory reconciles books to storage locations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "MM_PHYS_INV",
        expectedOutput: "MM_PHYS_INV"
      }
    ]
  },
  {
    projectId: "sap-warehouse",
    environment: "linux",
    description: "Learn storage locations, put-away strategies, stock picks, inventory movements, and warehouse transfers.",
    objective: "Coordinate stock storage movements.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Storage Locations",
        instruction: "In the command bar, type `STOR_LOC` and press Enter.",
        summary: "Map storage zones to track stock in specific warehouse rows.",
        whyNeeded: "Locations are essential for tracing stock to specific warehouse rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_loc",
        expectedOutput: "STOR_LOC"
      },
      {
        id: "2",
        title: "Bins",
        instruction: "In the command bar, type `BINS` and press Enter.",
        summary: "Examine storage bins to track exact inventory coordinates.",
        whyNeeded: "Bins are necessary for tracking exact inventory coordinates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_bins",
        expectedOutput: "BINS"
      },
      {
        id: "3",
        title: "Put-Away",
        instruction: "In the command bar, type `PUT_AWAY` and press Enter.",
        summary: "Execute put-away to route incoming stock to storage positions.",
        whyNeeded: "Put-away is essential for routing incoming stock to storage positions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_putaway",
        expectedOutput: "PUT_AWAY"
      },
      {
        id: "4",
        title: "Picking",
        instruction: "In the command bar, type `WM_PICKING` and press Enter.",
        summary: "Execute warehouse picking to locate stock for outbound transport.",
        whyNeeded: "Picking is necessary for locating stock for outbound transport.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_picking",
        expectedOutput: "WM_PICKING"
      },
      {
        id: "5",
        title: "Inventory Movements",
        instruction: "In the command bar, type `MOVEMENTS` and press Enter.",
        summary: "Log stock movements to record transfers.",
        whyNeeded: "Movements are essential for recording transfers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_movements",
        expectedOutput: "MOVEMENTS"
      },
      {
        id: "6",
        title: "Warehouse Transfers",
        instruction: "In the command bar, type `TRANSFERS` and press Enter.",
        summary: "Run warehouse transfer to shift inventory blocks.",
        whyNeeded: "Transfers are necessary for shifting inventory blocks.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "wm_transfers",
        expectedOutput: "TRANSFERS"
      }
    ]
  },
  {
    projectId: "sap-production",
    environment: "linux",
    description: "Master Production Planning (PP) flows: Configure manufacturing MRP runs, including Bill of Materials (BOM), work centers, routing, production orders, and capacity planning.",
    objective: "Configure manufacturing MRP runs.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure Bill of Materials",
        instruction: "Type `pp_bom` in the command bar.",
        summary: "Structure the Bill of Materials.",
        whyNeeded: "The Bill of Materials structures compile assembly recipes.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_bom",
        expectedOutput: "BOM"
      },
      {
        id: "2",
        title: "Configure Work Centers",
        instruction: "Type `pp_work_ctr` in the command bar.",
        summary: "Examine the work centers.",
        whyNeeded: "Work centers monitor machinery capacity limits.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_work_ctr",
        expectedOutput: "WORK_CTR"
      },
      {
        id: "3",
        title: "Configure Routing",
        instruction: "Type `pp_routing` in the command bar.",
        summary: "Design the routing steps.",
        whyNeeded: "Routing defines step sequences.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_routing",
        expectedOutput: "ROUTING"
      },
      {
        id: "4",
        title: "Post Production Orders",
        instruction: "Type `pp_prod_order` in the command bar.",
        summary: "Post the production order.",
        whyNeeded: "Production orders authorize factories to assemble items.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_prod_order",
        expectedOutput: "PROD_ORDER"
      },
      {
        id: "5",
        title: "Initiate MRP Run",
        instruction: "Type `pp_mrp` in the command bar.",
        summary: "Initiate the MRP run.",
        whyNeeded: "MRP calculates raw items shortages.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_mrp",
        expectedOutput: "MRP"
      },
      {
        id: "6",
        title: "Analyze Capacity",
        instruction: "Type `pp_capacity` in the command bar.",
        summary: "Analyze the capacity.",
        whyNeeded: "Planning checks factory bottlenecks.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_capacity",
        expectedOutput: "CAPACITY"
      },
      {
        id: "7",
        title: "Post Shop Floor Control Logs",
        instruction: "Type `pp_floor` in the command bar.",
        summary: "Post the shop floor control logs.",
        whyNeeded: "Floor controls log runtime operations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pp_floor",
        expectedOutput: "SHOP_FLOOR"
      }
    ]
  },
  {
    projectId: "sap-quality",
    environment: "linux",
    description: "Process Quality Management (QM) parameters: inspection lots, quality notifications, and usage decisions.",
    objective: "Manage quality notifications.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Examine Inspection Lots",
        instruction: "In the command bar, type `INSP_LOT` and press Enter.",
        summary: "Examine inspection lots to queue inventory for testing.",
        whyNeeded: "Inspection lots are used to queue inventory for testing.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "qm_lot",
        expectedOutput: "INSP_LOT"
      },
      {
        id: "2",
        title: "Log Quality Error",
        instruction: "In the command bar, type `QUAL_NOTIF` and press Enter.",
        summary: "Log quality errors to record supplier errors.",
        whyNeeded: "Notifications are used to record supplier errors.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "qm_notif",
        expectedOutput: "QUAL_NOTIF"
      },
      {
        id: "3",
        title: "Verify Inspection Plans",
        instruction: "In the command bar, type `INSP_PLANS` and press Enter.",
        summary: "Verify inspection plans to specify measurement values.",
        whyNeeded: "Plans are used to specify measurement values.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "qm_plans",
        expectedOutput: "INSP_PLANS"
      },
      {
        id: "4",
        title: "Post Usage Decision",
        instruction: "In the command bar, type `USAGE_DEC` and press Enter.",
        summary: "Post usage decisions to release checked stock back to warehouses.",
        whyNeeded: "Decisions are used to release checked stock back to warehouses.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "qm_dec",
        expectedOutput: "USAGE_DEC"
      },
      {
        id: "5",
        title: "Print Certificates",
        instruction: "In the command bar, type `CERTIFICATES` and press Enter.",
        summary: "Print certificates to verify compliance to buyers.",
        whyNeeded: "Certificates are used to verify compliance to buyers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "qm_cert",
        expectedOutput: "CERTIFICATES"
      }
    ]
  },
  {
    projectId: "sap-plant",
    environment: "linux",
    description: "Manage Plant Maintenance (PM): equipment, functional locations, and preventive work orders.",
    objective: "Process plant maintenance schedules.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Equipment",
        instruction: "Type `pm_equip` in the command bar.",
        summary: "Examine equipment logs.",
        whyNeeded: "Equipment records monitor machinery maintenance schedules.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pm_equip",
        expectedOutput: "EQUIPMENT"
      },
      {
        id: "2",
        title: "Functional Locations",
        instruction: "Type `pm_loc` in the command bar.",
        summary: "Map functional locations.",
        whyNeeded: "Locations arrange machinery into physical layouts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pm_loc",
        expectedOutput: "FUNC_LOC"
      },
      {
        id: "3",
        title: "Maintenance Orders",
        instruction: "Type `pm_orders` in the command bar.",
        summary: "Schedule maintenance.",
        whyNeeded: "Orders assign technicians to repair gear.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pm_orders",
        expectedOutput: "MAINT_ORDERS"
      },
      {
        id: "4",
        title: "Notifications",
        instruction: "Type `pm_notif` in the command bar.",
        summary: "Log PM notification.",
        whyNeeded: "Notifications report failures to operators.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pm_notif",
        expectedOutput: "PM_NOTIF"
      },
      {
        id: "5",
        title: "Preventive Maintenance",
        instruction: "Type `pm_preventive` in the command bar.",
        summary: "Process preventive run.",
        whyNeeded: "Preventive schedules minimize emergency outages.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pm_preventive",
        expectedOutput: "PREVENTIVE"
      }
    ]
  },
  {
    projectId: "sap-hcm",
    environment: "linux",
    description: "Master Human Capital Management (HCM) configurations: employee infotypes, payroll, and time management.",
    objective: "Manage employee payroll records.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Employee Infotypes",
        instruction: "Type 'EMP_RECORDS' in the command bar.",
        summary: "Load employee information.",
        whyNeeded: "Employee infotypes record basic metadata details.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "hcm_records",
        expectedOutput: "EMP_RECORDS"
      },
      {
        id: "2",
        title: "Payroll Configuration",
        instruction: "Type 'PAYROLL' in the command bar.",
        summary: "Calculate employee payroll.",
        whyNeeded: "Payroll calculations process tax distributions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "hcm_payroll",
        expectedOutput: "PAYROLL"
      },
      {
        id: "3",
        title: "Time Management",
        instruction: "Type 'TIME_MGMT' in the command bar.",
        summary: "Log time tracking.",
        whyNeeded: "Time metrics track employee hourly logs.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "hcm_time",
        expectedOutput: "TIME_MGMT"
      },
      {
        id: "4",
        title: "Organizational Management",
        instruction: "Type 'ORG_MGMT' in the command bar.",
        summary: "Map organizational departments.",
        whyNeeded: "Org maps display administrative reports.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "hcm_org",
        expectedOutput: "ORG_MGMT"
      },
      {
        id: "5",
        title: "Recruitment Management",
        instruction: "Type 'RECRUITMENT' in the command bar.",
        summary: "Verify recruitment path.",
        whyNeeded: "Recruitment tracks applicant pipelines.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "hcm_recruit",
        expectedOutput: "RECRUITMENT"
      }
    ]
  },

  // LEVEL 3: SAP S/4HANA
  {
    projectId: "sap-s4hana",
    environment: "linux",
    description: "Analyze SAP S/4HANA features: Universal Journal, Business Partner configurations, and simplification items.",
    objective: "Configure business partner accounts.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "S/4HANA Overview",
        instruction: "Open the command bar and type 'S4_OVERVIEW'.",
        summary: "Inspect S/4HANA features.",
        whyNeeded: "S/4HANA uses in-memory column tables for data analysis.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "s4_overview",
        expectedOutput: "S4_OVERVIEW"
      },
      {
        id: "2",
        title: "Universal Journal",
        instruction: "Open the command bar and type 'UNIV_JOURNAL'.",
        summary: "Analyze the Universal Journal feature.",
        whyNeeded: "The ACDOCA table combines accounting, asset, and controlling tables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "s4_journal",
        expectedOutput: "UNIV_JOURNAL"
      },
      {
        id: "3",
        title: "Business Partner Configuration",
        instruction: "Open the command bar, type 'BP_TCODE', and select 'Business Partner' setup.",
        summary: "Load the Business Partner console.",
        whyNeeded: "Business Partner unifies customer and vendor master files.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "s4_bp",
        expectedOutput: "BP_TCODE"
      },
      {
        id: "4",
        title: "Simplification Items",
        instruction: "Open the command bar and type 'SIMPLIFICATION'.",
        summary: "Check the simplification checklist.",
        whyNeeded: "Simplification checklists identify deprecated tables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "s4_simplification",
        expectedOutput: "SIMPLIFICATION"
      },
      {
        id: "5",
        title: "Fiori Launchpad",
        instruction: "Switch to the Fiori interface tab in the toolbar.",
        summary: "Open the Fiori Launchpad.",
        whyNeeded: "Fiori serves as the main entrance for S/4HANA clients.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "sap_fiori_gui",
        expectedOutput: "fiori"
      }
    ]
  },
  {
    projectId: "sap-fiori",
    environment: "linux",
    description: "Learn Fiori Launchpad administration, including tiles configurations, catalogs, groups, and pages.",
    objective: "Enforce Fiori catalogs controls and ensure proper configuration of Launchpad, tiles, apps, catalogs, groups, spaces, and pages.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Launch Fiori Launchpad",
        instruction: "Switch to Fiori view and verify access.",
        summary: "Check Launchpad access.",
        whyNeeded: "Launchpad routes access to active tiles.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sap_fiori_gui"
        ],
        checkCommand: "sap_fiori_gui",
        expectedOutput: "fiori"
      },
      {
        id: "2",
        title: "Configure Fiori Tiles",
        instruction: "Return to GUI and type 'TILES' in the command bar.",
        summary: "Examine Fiori tiles.",
        whyNeeded: "Tiles display real-time app notifications.",
        pillarConnection: "Operational Excellence",
        commands: [
          "fiori_tiles"
        ],
        checkCommand: "fiori_tiles",
        expectedOutput: "TILES"
      },
      {
        id: "3",
        title: "Inspect Fiori Apps",
        instruction: "Type 'FIORI_APPS' in the command bar.",
        summary: "Inspect Fiori apps.",
        whyNeeded: "Apps bind HTML5 clients to background APIs.",
        pillarConnection: "Operational Excellence",
        commands: [
          "fiori_apps"
        ],
        checkCommand: "fiori_apps",
        expectedOutput: "FIORI_APPS"
      },
      {
        id: "4",
        title: "Configure Fiori Catalogs",
        instruction: "Type 'CATALOGS' in the command bar.",
        summary: "Group tiles into catalogs.",
        whyNeeded: "Catalogs regulate user app views.",
        pillarConnection: "Security",
        commands: [
          "fiori_catalogs"
        ],
        checkCommand: "fiori_catalogs",
        expectedOutput: "CATALOGS"
      },
      {
        id: "5",
        title: "Configure Fiori Groups",
        instruction: "Type 'GROUPS' in the command bar.",
        summary: "Form tile groups.",
        whyNeeded: "Groups arrange tiles on landing dashboards.",
        pillarConnection: "Operational Excellence",
        commands: [
          "fiori_groups"
        ],
        checkCommand: "fiori_groups",
        expectedOutput: "GROUPS"
      },
      {
        id: "6",
        title: "Configure Fiori Spaces",
        instruction: "Type 'SPACES' in the command bar.",
        summary: "Configure Fiori spaces.",
        whyNeeded: "Spaces define navigation tabs.",
        pillarConnection: "Operational Excellence",
        commands: [
          "fiori_spaces"
        ],
        checkCommand: "fiori_spaces",
        expectedOutput: "SPACES"
      },
      {
        id: "7",
        title: "Configure Fiori Pages",
        instruction: "Type 'PAGES' in the command bar.",
        summary: "Configure Fiori pages.",
        whyNeeded: "Pages group widgets within spaces.",
        pillarConnection: "Operational Excellence",
        commands: [
          "fiori_pages"
        ],
        checkCommand: "fiori_pages",
        expectedOutput: "PAGES"
      }
    ]
  },
  {
    projectId: "sap-hana",
    environment: "linux",
    description: "Learn HANA Database views, SQL queries, calculation views, and structural modeling.",
    objective: "Design SQL calculation views.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Open HANA Studio",
        instruction: "Open HANA Studio by typing 'hana_studio' in the command bar.",
        summary: "Verify HANA IDE functionality.",
        whyNeeded: "HANA Studio manages catalog tables and provides an interface for database management.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_studio",
        expectedOutput: "hana_studio"
      },
      {
        id: "2",
        title: "Inspect In-Memory Database",
        instruction: "Type 'in_memory' in the command bar to inspect the HANA memory footprint.",
        summary: "Understand how HANA stores columns directly in RAM.",
        whyNeeded: "In-memory databases improve query performance by reducing disk I/O.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_in_memory",
        expectedOutput: "in_memory"
      },
      {
        id: "3",
        title: "Explore SQL Views",
        instruction: "Type 'hana_views' in the command bar to inspect SQL views.",
        summary: "Understand how HANA views accelerate query execution.",
        whyNeeded: "SQL views simplify complex queries and improve performance.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_views",
        expectedOutput: "hana_views"
      },
      {
        id: "4",
        title: "Execute SQL Query",
        instruction: "Type 'sql_query' in the command bar to execute a database query.",
        summary: "Retrieve data rows using SQL.",
        whyNeeded: "SQL is a fundamental language for database management and analysis.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_sql",
        expectedOutput: "sql_query"
      },
      {
        id: "5",
        title: "Design Calculation Views",
        instruction: "Type 'calc_views' in the command bar to design a calculation view.",
        summary: "Process multi-table joins using calculation views.",
        whyNeeded: "Calculation views enable complex data analysis and reporting.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_calc_views",
        expectedOutput: "calc_views"
      },
      {
        id: "6",
        title: "Model Column Schemas",
        instruction: "Type 'modeling' in the command bar to model column schemas.",
        summary: "Link tables using structural modeling.",
        whyNeeded: "Modeling provides a logical representation of database schema.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "db_modeling",
        expectedOutput: "modeling"
      }
    ]
  },

  // LEVEL 4: SAP Administration (Basis)
  {
    projectId: "sap-basis",
    environment: "linux",
    description: "Manage Basis administration: work processes, kernel upgrades, profiles, and landscapes.",
    objective: "Inspect active work processes.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "SAP System Architecture",
        instruction: "Navigate to the SAP system architecture screen.",
        summary: "Map Basis layers.",
        whyNeeded: "Basis handles middleware services.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "bas_arch",
        expectedOutput: "SYSTEM_ARCH"
      },
      {
        id: "2",
        title: "Instances",
        instruction: "Type 'INSTANCES' in the command bar.",
        summary: "Check active instances.",
        whyNeeded: "Instances group processes on servers.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "bas_instances",
        expectedOutput: "INSTANCES"
      },
      {
        id: "3",
        title: "Work Processes",
        instruction: "Navigate to transaction SM50 to monitor active tasks.",
        summary: "Check work processes.",
        whyNeeded: "Work processes execute user programs.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "bas_processes",
        expectedOutput: "SM50"
      },
      {
        id: "4",
        title: "Clients",
        instruction: "Type 'CLIENTS' in the command bar.",
        summary: "Manage clients table.",
        whyNeeded: "SCC4 table configures clients.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "bas_clients",
        expectedOutput: "CLIENTS"
      },
      {
        id: "5",
        title: "Kernel",
        instruction: "Type 'KERNEL' in the command bar.",
        summary: "Examine system kernel.",
        whyNeeded: "Kernel links programs to host OS.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "bas_kernel",
        expectedOutput: "KERNEL"
      },
      {
        id: "6",
        title: "Profiles",
        instruction: "Type 'PROFILES' in the command bar.",
        summary: "Examine instance profiles.",
        whyNeeded: "Profiles configure server memory limits.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "bas_profiles",
        expectedOutput: "PROFILES"
      }
    ]
  },
  {
    projectId: "sap-basis-user",
    environment: "linux",
    description: "Manage user security, mass users creation, roles configurations, and password rules.",
    objective: "Enforce user password parameters.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "SU01",
        instruction: "Navigate to SU01 to manage user profiles.",
        summary: "Load SU01 console.",
        whyNeeded: "SU01 configures master records.",
        pillarConnection: "Security",
        commands: [
          "Enter SU01 in the command bar"
        ],
        checkCommand: "sec_su01_tcode",
        expectedOutput: "SU01"
      },
      {
        id: "2",
        title: "Roles",
        instruction: "Under SU01 Role field, type SAP_ALL and click Save.",
        summary: "Check profile roles.",
        whyNeeded: "Roles define operational limits.",
        pillarConnection: "Security",
        commands: [
          "Type SAP_ALL in the SU01 Role field"
        ],
        checkCommand: "sec_roles_save",
        expectedOutput: "SAP_ALL"
      },
      {
        id: "3",
        title: "Profiles",
        instruction: "Type PROFS in the command bar.",
        summary: "Verify profiles table.",
        whyNeeded: "Profiles list raw parameters.",
        pillarConnection: "Security",
        commands: [
          "Enter PROFS in the command bar"
        ],
        checkCommand: "sec_profs",
        expectedOutput: "PROFS"
      },
      {
        id: "4",
        title: "Mass User Creation",
        instruction: "Type SU10 in the command field to open mass maintenance.",
        summary: "Load SU10 console.",
        whyNeeded: "SU10 creates batch users.",
        pillarConnection: "Security",
        commands: [
          "Enter SU10 in the command field"
        ],
        checkCommand: "sec_su10",
        expectedOutput: "SU10"
      },
      {
        id: "5",
        title: "Password Policies",
        instruction: "Type PASS_POLICY in the command bar.",
        summary: "Inspect password rules.",
        whyNeeded: "Policies block weak passwords.",
        pillarConnection: "Security",
        commands: [
          "Enter PASS_POLICY in the command bar"
        ],
        checkCommand: "sec_policy",
        expectedOutput: "PASS_POLICY"
      }
    ]
  },
  {
    projectId: "sap-basis-transport",
    environment: "linux",
    description: "Manage transport routing, queue releases, import/export, and STMS routing configuration.",
    objective: "Release active transport requests.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Navigate to STMS",
        instruction: "Open the STMS manager page by typing '/NSTMS' in the command bar.",
        summary: "Load STMS.",
        whyNeeded: "STMS configures routes.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "/NSTMS",
            description: "Open the STMS manager page"
          }
        ],
        checkCommand: "tr_stms",
        expectedOutput: "STMS"
      },
      {
        id: "2",
        title: "Release and Import Transport Request",
        instruction: "Click 'Release & Import' in the STMS queue panel.",
        summary: "Deploy transport request.",
        whyNeeded: "Importing copies code updates into target QA client spaces.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "Release & Import",
            description: "Click the 'Release & Import' button in the STMS queue panel"
          }
        ],
        checkCommand: "tr_release",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Configure STMS",
        instruction: "Under Transport Request field, enter 'DEVK900124'.",
        summary: "Trace transport request.",
        whyNeeded: "Transports package code updates.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "DEVK900124",
            description: "Enter the transport request number"
          }
        ],
        checkCommand: "tr_req",
        expectedOutput: "STMS"
      },
      {
        id: "4",
        title: "Configure CTS",
        instruction: "Type 'CTS_CONFIG' in the command bar.",
        summary: "Configure CTS.",
        whyNeeded: "CTS tracks objects history.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "CTS_CONFIG",
            description: "Type 'CTS_CONFIG' in the command bar"
          }
        ],
        checkCommand: "tr_cts",
        expectedOutput: "CTS_CONFIG"
      },
      {
        id: "5",
        title: "Verify Transport Routes",
        instruction: "Type 'ROUTES' in the command bar.",
        summary: "Verify transport routes.",
        whyNeeded: "Routes map Dev to QA pipelines.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "ROUTES",
            description: "Type 'ROUTES' in the command bar"
          }
        ],
        checkCommand: "tr_routes",
        expectedOutput: "ROUTES"
      }
    ]
  },
  {
    projectId: "sap-basis-monitor",
    environment: "linux",
    description: "Monitor application servers' performance using work processes overview, system logs, and job outputs.",
    objective: "Inspect system dumps and crash stack traces.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "SM50 - Work Process Overview",
        instruction: "Navigate to SM50 to inspect process tasks.",
        summary: "Launch SM50 to view work processes.",
        whyNeeded: "SM50 helps detect stuck loops and monitor system performance.",
        pillarConnection: "Operational Excellence",
        commands: [
          "Enter SM50 in the command bar"
        ],
        checkCommand: "mon_sm50",
        expectedOutput: "SM50"
      },
      {
        id: "2",
        title: "SM66 - Global Process Overview",
        instruction: "Type 'SM66' in the command bar to open the global process overview.",
        summary: "Launch SM66 to view active work across server nodes.",
        whyNeeded: "SM66 lists active work across server nodes for monitoring and troubleshooting.",
        pillarConnection: "Operational Excellence",
        commands: [
          "Enter SM66 in the command bar"
        ],
        checkCommand: "mon_sm66",
        expectedOutput: "SM66"
      },
      {
        id: "3",
        title: "ST22 - ABAP Dump Analysis",
        instruction: "Type 'ST22' in the command bar to open ABAP dump analysis.",
        summary: "Launch ST22 to analyze ABAP dump data.",
        whyNeeded: "ST22 traces script compiler errors and helps resolve issues.",
        pillarConnection: "Operational Excellence",
        commands: [
          "Enter ST22 in the command bar"
        ],
        checkCommand: "mon_st22",
        expectedOutput: "ST22"
      },
      {
        id: "4",
        title: "SM21 - System Logs",
        instruction: "Type 'SM21' in the command bar to inspect system logs.",
        summary: "Launch SM21 to view system logs and database connections alerts.",
        whyNeeded: "SM21 tracks database connections alerts and helps monitor system performance.",
        pillarConnection: "Security",
        commands: [
          "Enter SM21 in the command bar"
        ],
        checkCommand: "mon_sm21",
        expectedOutput: "SM21"
      },
      {
        id: "5",
        title: "SM37 - Background Jobs",
        instruction: "Type 'SM37' in the command bar to check background jobs.",
        summary: "Launch SM37 to monitor batch query execution status.",
        whyNeeded: "SM37 monitors batch query execution status and helps optimize system performance.",
        pillarConnection: "Operational Excellence",
        commands: [
          "Enter SM37 in the command bar"
        ],
        checkCommand: "mon_sm37",
        expectedOutput: "SM37"
      },
      {
        id: "6",
        title: "Performance Monitoring",
        instruction: "Type 'PERF' in the command bar to examine performance.",
        summary: "Launch performance monitoring to view system metrics.",
        whyNeeded: "Monitoring system metrics prevents hardware saturation and optimizes system performance.",
        pillarConnection: "Operational Excellence",
        commands: [
          "Enter PERF in the command bar"
        ],
        checkCommand: "mon_perf",
        expectedOutput: "PERF"
      }
    ]
  },
  {
    projectId: "sap-basis-backup",
    environment: "linux",
    description: "Manage database backup, restore parameters, client copies, and system copy procedures to ensure data integrity and availability.",
    objective: "Initiate database backups to safeguard against server host crashes.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Database Backup",
        instruction: "Run the command `BACKUP` in the terminal.",
        summary: "Backup the database to prevent data loss.",
        whyNeeded: "Regular backups ensure data integrity and availability in case of server crashes.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sudo su - sapadm",
          "cd /sapmnt/SID/DB/backup",
          "BACKUP"
        ],
        checkCommand: "bk_backup",
        expectedOutput: "BACKUP"
      },
      {
        id: "2",
        title: "Restore Configuration",
        instruction: "Run the command `RESTORE` in the terminal.",
        summary: "Verify the restore configuration to ensure data recovery.",
        whyNeeded: "Restore procedures verify recovery keys and ensure data integrity.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sudo su - sapadm",
          "cd /sapmnt/SID/DB/restore",
          "RESTORE"
        ],
        checkCommand: "bk_restore",
        expectedOutput: "RESTORE"
      },
      {
        id: "3",
        title: "System Copy",
        instruction: "Run the command `SYSTEM_COPY` in the terminal.",
        summary: "Verify the system copy routes to ensure data replication.",
        whyNeeded: "System copy clones production configurations back to sandbox clients for testing and development.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sudo su - sapadm",
          "cd /sapmnt/SID/DB/system_copy",
          "SYSTEM_COPY"
        ],
        checkCommand: "bk_sys_copy",
        expectedOutput: "SYSTEM_COPY"
      },
      {
        id: "4",
        title: "Client Copy",
        instruction: "Run the command `CLIENT_COPY` in the terminal.",
        summary: "Verify the client copy parameters to ensure data consistency.",
        whyNeeded: "Client copy copies tables within the host server to ensure data consistency and integrity.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sudo su - sapadm",
          "cd /sapmnt/SID/DB/client_copy",
          "CLIENT_COPY"
        ],
        checkCommand: "bk_client_copy",
        expectedOutput: "CLIENT_COPY"
      }
    ]
  },

  // LEVEL 5: SAP Development (ABAP)
  {
    projectId: "sap-abap-basics",
    environment: "linux",
    description: "Write custom ABAP scripts: variables, data types, structures, and internal tables.",
    objective: "Declare internal tables in ABAP.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Variables",
        instruction: "In the code editor, declare variables using the DATA statement, for example: DATA: lv_count TYPE i.",
        summary: "Declare ABAP variables.",
        whyNeeded: "Variables hold calculation buffers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ab_vars",
        expectedOutput: "Code editor with variables declared"
      },
      {
        id: "2",
        title: "Data types",
        instruction: "In the code editor, declare a variable with a specific data type, for example: DATA: lv_name TYPE string.",
        summary: "Define data types.",
        whyNeeded: "Data types define memory structures.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ab_types",
        expectedOutput: "Code editor with data type declared"
      },
      {
        id: "3",
        title: "Loops",
        instruction: "In the code editor, add a loop to process table rows, for example: LOOP AT lt_data INTO ls_data... ENDLOOP.",
        summary: "Add loops.",
        whyNeeded: "Loops process table rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ab_loops",
        expectedOutput: "Code editor with loop added"
      },
      {
        id: "4",
        title: "Internal tables",
        instruction: "In the code editor, declare an internal table using the DATA statement, for example: DATA: lt_orders TYPE TABLE OF vbak.",
        summary: "Declare internal table.",
        whyNeeded: "Internal tables buffer database records in RAM.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ab_tables",
        expectedOutput: "Code editor with internal table declared"
      },
      {
        id: "5",
        title: "Structures",
        instruction: "In the code editor, declare a structure using the DATA statement, for example: DATA: ls_order TYPE vbak.",
        summary: "Declare structure.",
        whyNeeded: "Structures store single rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ab_structures",
        expectedOutput: "Code editor with structure declared"
      }
    ]
  },
  {
    projectId: "sap-abap-prog",
    environment: "linux",
    description: "Learn ABAP coding structure: modularization, function modules, classes, and method exception handling.",
    objective: "Implement exception handling blocks.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Modularization",
        instruction: "Navigate to transaction code SE38 and use form blocks like PERFORM fetch_data.",
        summary: "Modularize code to avoid redundant copy-pastes.",
        whyNeeded: "Modularization helps to maintain and modify code efficiently.",
        pillarConnection: "Data Analysis",
        commands: [
          "Transaction code SE38"
        ],
        checkCommand: "ap_mod",
        expectedOutput: "SE38"
      },
      {
        id: "2",
        title: "Function Modules",
        instruction: "Type \"FUNCTION\" in the command bar and create a new function module.",
        summary: "Call a Function Module to package logic.",
        whyNeeded: "Function modules help to reuse code and improve maintainability.",
        pillarConnection: "Data Analysis",
        commands: [
          "Create a new function module",
          "Type \"FUNCTION\" in the command bar"
        ],
        checkCommand: "ap_func",
        expectedOutput: "FUNCTION"
      },
      {
        id: "3",
        title: "Classes",
        instruction: "In the editor, declare a new ABAP class using the \"CLASS\" keyword.",
        summary: "Declare an ABAP class to organize code using object-oriented principles.",
        whyNeeded: "Classes help to encapsulate data and behavior, making the code more maintainable.",
        pillarConnection: "Data Analysis",
        commands: [
          "Declare a new ABAP class using the \"CLASS\" keyword"
        ],
        checkCommand: "ap_class",
        expectedOutput: "SE38"
      },
      {
        id: "4",
        title: "Methods",
        instruction: "Add a new method to the class declaration using the \"METHODS\" keyword.",
        summary: "Declare class methods to execute object-oriented calculations.",
        whyNeeded: "Methods help to encapsulate behavior and improve code reusability.",
        pillarConnection: "Data Analysis",
        commands: [
          "Add a new method to the class declaration using the \"METHODS\" keyword"
        ],
        checkCommand: "ap_methods",
        expectedOutput: "SE38"
      },
      {
        id: "5",
        title: "Exceptions",
        instruction: "Add a TRY... CATCH block to handle runtime exceptions in the editor.",
        summary: "Catch runtime exceptions to prevent software crash dumps (ST22).",
        whyNeeded: "Exception handling blocks help to improve code reliability and prevent crashes.",
        pillarConnection: "Data Analysis",
        commands: [
          "Add a TRY... CATCH block to handle runtime exceptions"
        ],
        checkCommand: "ap_exceptions",
        expectedOutput: "SE38"
      }
    ]
  },
  {
    projectId: "sap-abap-reports",
    environment: "linux",
    description: "Write custom reports: ALV, interactive, and classical data summaries.",
    objective: "Generate ALV reporting grids.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Classical Reports",
        instruction: "Navigate to transaction code SE38. Write WRITE statements to output columns.",
        summary: "Format report.",
        whyNeeded: "Classical reports generate text outputs.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "rep_classical",
        expectedOutput: "Transaction code SE38"
      },
      {
        id: "2",
        title: "ALV Reports",
        instruction: "In the editor, call the REUSE_ALV_GRID_DISPLAY function module.",
        summary: "Display ALV grid.",
        whyNeeded: "ALV grids provide built-in sorting and Excel export features.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "rep_alv",
        expectedOutput: "Transaction code SE38"
      },
      {
        id: "3",
        title: "Interactive Reports",
        instruction: "Add the AT LINE-SELECTION event in the report code.",
        summary: "Design interactive reports.",
        whyNeeded: "Interactive reports allow drills by double-clicking lines.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "rep_interactive",
        expectedOutput: "Transaction code SE38"
      }
    ]
  },
  {
    projectId: "sap-abap-dict",
    environment: "linux",
    description: "Manage Data Dictionary elements: transparent tables, data elements, domains, search helps, and locks.",
    objective: "Configure search helps in Data Dictionary.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Transparent Tables",
        instruction: "Open the Data Dictionary by typing 'SE11' in the command bar.",
        summary: "Load SE11.",
        whyNeeded: "SE11 manages database tables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dic_se11",
        expectedOutput: "SE11"
      },
      {
        id: "2",
        title: "Domains",
        instruction: "Type 'DOMAINS' in the command bar to define data domains.",
        summary: "Define data domains.",
        whyNeeded: "Domains enforce field size and types.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dic_domains",
        expectedOutput: "DOMAINS"
      },
      {
        id: "3",
        title: "Data Elements",
        instruction: "Type 'DATA_ELEMENTS' in the command bar to define data elements.",
        summary: "Define data elements.",
        whyNeeded: "Data elements provide translation labels.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dic_elements",
        expectedOutput: "DATA_ELEMENTS"
      },
      {
        id: "4",
        title: "Views",
        instruction: "Type 'VIEWS' in the command bar to configure dictionary views.",
        summary: "Configure dictionary views.",
        whyNeeded: "Views join relational tables.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dic_views",
        expectedOutput: "VIEWS"
      },
      {
        id: "5",
        title: "Search Helps",
        instruction: "Type 'SEARCH_HELP' in the command bar to configure search helps.",
        summary: "Configure search helps.",
        whyNeeded: "Search help powers user F4 lookups.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "dic_search",
        expectedOutput: "SEARCH_HELP"
      },
      {
        id: "6",
        title: "Lock Objects",
        instruction: "Type 'LOCK_OBJECTS' in the command bar to define lock objects.",
        summary: "Define lock objects.",
        whyNeeded: "Lock objects prevent multiple users from editing the same row.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "dic_locks",
        expectedOutput: "LOCK_OBJECTS"
      }
    ]
  },
  {
    projectId: "sap-abap-forms",
    environment: "linux",
    description: "Create print outputs: Smart Forms, Adobe Forms, SAPScripts, and driver programs.",
    objective: "Implement custom Smart Forms layouts.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Load Smart Forms",
        instruction: "In the command bar, type `SMARTFORMS` to load the forms editor.",
        summary: "Load Smart Forms.",
        whyNeeded: "Smart Forms design corporate invoices.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sf_smart",
        expectedOutput: "SMARTFORMS"
      },
      {
        id: "2",
        title: "Load Adobe Forms",
        instruction: "In the command bar, type `SFP` to load Adobe Forms.",
        summary: "Load Adobe Forms.",
        whyNeeded: "Adobe Forms generate PDF printouts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sf_sfp",
        expectedOutput: "SFP"
      },
      {
        id: "3",
        title: "Load SAPScripts",
        instruction: "In the command bar, type `SAPSCRIPT` to load SAPScripts.",
        summary: "Load SAPScripts.",
        whyNeeded: "SAPScripts are legacy form templates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sf_script",
        expectedOutput: "SAPSCRIPT"
      },
      {
        id: "4",
        title: "Write Driver Program",
        instruction: "Navigate to transaction code `SE38`. Call the function module `SMARTFORM_FUNCTION_MODULE`.",
        summary: "Write driver program.",
        whyNeeded: "Driver programs fetch data and route them to forms.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sf_driver",
        expectedOutput: "SE38"
      }
    ]
  },
  {
    projectId: "sap-abap-enh",
    environment: "linux",
    description: "Implement enhancements: Business Add-Ins (BADI), user exits, customer exits, and enhancement points.",
    objective: "Implement BADI enhancement methods.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Load BADI Implementations",
        instruction: "Enter 'SE19' in the command bar to load BADI implementations.",
        summary: "Load SE19 to implement BADI.",
        whyNeeded: "BADI implements custom checks without editing SAP core code.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "en_se19",
        expectedOutput: "SE19"
      },
      {
        id: "2",
        title: "Apply User Exit",
        instruction: "Navigate to transaction code 'SE38' and modify the standard exit subroutine.",
        summary: "Apply user exit to modify sales order logic.",
        whyNeeded: "User exits modify sales order logic.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "en_user_exit",
        expectedOutput: "SE38"
      },
      {
        id: "3",
        title: "Load Customer Exits",
        instruction: "Enter 'SMOD' in the command bar to load customer exits.",
        summary: "Load SMOD to add hooks for custom fields.",
        whyNeeded: "Customer exits add hooks for custom fields.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "en_smod",
        expectedOutput: "SMOD"
      },
      {
        id: "4",
        title: "Verify Enhancement Points",
        instruction: "Enter 'ENHANCEMENT' in the command bar to verify enhancement points.",
        summary: "Verify enhancement points to inject code at runtime.",
        whyNeeded: "Enhancements inject code at runtime.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "en_framework",
        expectedOutput: "ENHANCEMENT"
      }
    ]
  },

  // LEVEL 6: SAP Integration
  {
    projectId: "sap-integration-api",
    environment: "linux",
    description: "Build APIs: OData services, REST APIs, SOAP services, RFC integrations, and BAPIs.",
    objective: "Examine BAPI interface parameters.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "OData Service",
        instruction: "Open Gateway Service Builder by typing 'SEGW' in the command bar.",
        summary: "Load SEGW.",
        whyNeeded: "OData fuels Fiori Launchpad apps.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "api_segw",
        expectedOutput: "SEGW"
      },
      {
        id: "2",
        title: "REST API",
        instruction: "Type 'REST_API' in the command bar to test the REST API.",
        summary: "Test REST API.",
        whyNeeded: "REST routes JSON packets to external servers.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "api_rest",
        expectedOutput: "REST_API"
      },
      {
        id: "3",
        title: "SOAP API",
        instruction: "Type 'SOAP_API' in the command bar to test the SOAP API.",
        summary: "Test SOAP API.",
        whyNeeded: "SOAP wraps XML web services.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "api_soap",
        expectedOutput: "SOAP_API"
      },
      {
        id: "4",
        title: "RFC Integration",
        instruction: "Type 'SM59' in the command bar to load SM59.",
        summary: "Load SM59.",
        whyNeeded: "SM59 manages RFC connections to remote servers.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "api_sm59",
        expectedOutput: "SM59"
      },
      {
        id: "5",
        title: "BAPI Interface",
        instruction: "Type 'BAPI_TCODE' in the command bar to test the BAPI.",
        summary: "Test BAPI.",
        whyNeeded: "BAPIs expose core business processes outside SAP.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "api_bapi",
        expectedOutput: "BAPI_TCODE"
      }
    ]
  },
  {
    projectId: "sap-integration-suite",
    environment: "linux",
    description: "Learn SAP Integration Suite: Cloud Integration flows, API management, and Event Mesh.",
    objective: "Configure Cloud Integration parameters.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Cloud Integration",
        instruction: "In the terminal, type `cpi` to access Cloud Integration.",
        summary: "Configure CPI flow.",
        whyNeeded: "CPI routes integration flows in cloud environments.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "cpi",
            description: "Access Cloud Integration"
          }
        ],
        checkCommand: "cpi",
        expectedOutput: "Cloud Integration"
      },
      {
        id: "2",
        title: "Deploy API Proxy",
        instruction: "In the terminal, type `apim` to access API Management.",
        summary: "Deploy API proxy.",
        whyNeeded: "API proxies authenticate traffic.",
        pillarConnection: "Security",
        commands: [
          {
            command: "apim",
            description: "Access API Management"
          }
        ],
        checkCommand: "apim",
        expectedOutput: "API Management"
      },
      {
        id: "3",
        title: "Verify Event Mesh Queues",
        instruction: "In the terminal, type `event-mesh` to access Event Mesh.",
        summary: "Verify Event Mesh queues.",
        whyNeeded: "Event Mesh handles asynchronous notifications.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "event-mesh",
            description: "Access Event Mesh"
          }
        ],
        checkCommand: "event-mesh",
        expectedOutput: "Event Mesh"
      },
      {
        id: "4",
        title: "Check Open Connectors",
        instruction: "In the terminal, type `connectors` to access Open Connectors.",
        summary: "Check open connectors.",
        whyNeeded: "Connectors route endpoints to third-party databases.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "connectors",
            description: "Access Open Connectors"
          }
        ],
        checkCommand: "connectors",
        expectedOutput: "Open Connectors"
      }
    ]
  },
  {
    projectId: "sap-integration-po",
    environment: "linux",
    description: "Configure SAP Process Orchestration (PI/PO): message mappings, interface designs, and monitoring.",
    objective: "Verify PI/PO interface mappings.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Message Mapping",
        instruction: "In the command bar, type `po mapping` and press Enter.",
        summary: "Map message schemas to enable data exchange between systems.",
        whyNeeded: "Message mappings are essential for translating source XML elements to target schemas, ensuring accurate data transfer.",
        pillarConnection: "Data Analysis",
        commands: [
          "po mapping"
        ],
        checkCommand: "po_mapping",
        expectedOutput: "Mapping configured successfully."
      },
      {
        id: "2",
        title: "Design Integration Interface",
        instruction: "In the command bar, type `po interface` and press Enter.",
        summary: "Design and configure integration interfaces to compile service descriptions.",
        whyNeeded: "Interfaces are crucial for compiling service descriptions, enabling seamless integration between systems.",
        pillarConnection: "Data Analysis",
        commands: [
          "po interface"
        ],
        checkCommand: "po_interface",
        expectedOutput: "Interface designed successfully."
      },
      {
        id: "3",
        title: "Inspect Integration Directory",
        instruction: "In the command bar, type `po directory` and press Enter.",
        summary: "Inspect the integration directory to view active communication ports.",
        whyNeeded: "The directory holds active communication ports, facilitating real-time data exchange.",
        pillarConnection: "Data Analysis",
        commands: [
          "po directory"
        ],
        checkCommand: "po_directory",
        expectedOutput: "Directory inspected successfully."
      },
      {
        id: "4",
        title: "Launch PO Monitor",
        instruction: "In the command bar, type `po monitor` and press Enter.",
        summary: "Launch the PO monitor to register failures in integration runs.",
        whyNeeded: "The monitor registers failures in integration runs, enabling prompt issue resolution.",
        pillarConnection: "Operational Excellence",
        commands: [
          "po monitor"
        ],
        checkCommand: "po_monitor",
        expectedOutput: "Monitor launched successfully."
      }
    ]
  },

  // LEVEL 7: SAP Analytics
  {
    projectId: "sap-analytics-sac",
    environment: "linux",
    description: "Build reports using SAP Analytics Cloud (SAC): dashboards, stories, planning, and forecasting.",
    objective: "Design interactive SAC dashboards.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Create a SAC Dashboard",
        instruction: "In the command bar, type 'SAC_DASHBOARD' and press Enter.",
        summary: "Assemble a SAC dashboard to display sales KPIs.",
        whyNeeded: "Dashboards are essential for visualizing sales data.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sac_dash",
        expectedOutput: "SAC_DASHBOARD"
      },
      {
        id: "2",
        title: "Compile SAC Stories",
        instruction: "In the command bar, type 'SAC_STORIES' and press Enter.",
        summary: "Link database charts with comments using SAC stories.",
        whyNeeded: "Stories provide context to sales data.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sac_stories",
        expectedOutput: "SAC_STORIES"
      },
      {
        id: "3",
        title: "Build a SAC Planning Grid",
        instruction: "In the command bar, type 'SAC_PLANNING' and press Enter.",
        summary: "Input data to set next year's budget limits using SAC planning.",
        whyNeeded: "Planning helps set realistic budget targets.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sac_planning",
        expectedOutput: "SAC_PLANNING"
      },
      {
        id: "4",
        title: "Run a SAC Forecasting Model",
        instruction: "In the command bar, type 'SAC_FORECAST' and press Enter.",
        summary: "Use historical sales data to predict future growth with SAC forecasting.",
        whyNeeded: "Forecasting helps businesses make informed decisions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "sac_forecast",
        expectedOutput: "SAC_FORECAST"
      }
    ]
  },
  {
    projectId: "sap-analytics-bw",
    environment: "linux",
    description: "Learn SAP BW/4HANA warehousing: ETL flows, InfoProviders, and queries.",
    objective: "Verify InfoProviders data loads.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Data Warehousing",
        instruction: "Open the command bar and type 'WAREHOUSE'.",
        summary: "Examine warehousing schemas to understand how data is organized.",
        whyNeeded: "Warehousing groups corporate data layers, making it easier to analyze.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "bw_warehouse",
            expectedOutput: "WAREHOUSE"
          }
        ]
      },
      {
        id: "2",
        title: "ETL",
        instruction: "Open the command bar and type 'ETL_LOAD'.",
        summary: "Verify the ETL load status to ensure data is being pulled correctly.",
        whyNeeded: "ETL pulls transactional logs, which are essential for data analysis.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "bw_etl",
            expectedOutput: "ETL_LOAD"
          }
        ]
      },
      {
        id: "3",
        title: "InfoProviders",
        instruction: "Open the command bar and type 'INFOPROVIDERS'.",
        summary: "Inspect InfoProviders to understand how data is stored.",
        whyNeeded: "InfoProviders store database rows, making it easier to access data.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "bw_providers",
            expectedOutput: "INFOPROVIDERS"
          }
        ]
      },
      {
        id: "4",
        title: "Queries",
        instruction: "Open the command bar and type 'BW_QUERIES'.",
        summary: "Execute query analysis to understand how data is being used.",
        whyNeeded: "Queries feed business report views, making it easier to make informed decisions.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "bw_queries",
            expectedOutput: "BW_QUERIES"
          }
        ]
      }
    ]
  },

  // LEVEL 8: SAP Cloud
  {
    projectId: "sap-cloud-btp",
    environment: "linux",
    description: "Configure SAP BTP subaccounts, Cloud Foundry, destinations, and Kyma.",
    objective: "Examine SAP BTP destination links.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Global Accounts",
        instruction: "Type 'btp global' in the terminal.",
        summary: "Configure BTP global accounts.",
        whyNeeded: "Global accounts regulate enterprise licenses.",
        pillarConnection: "Security",
        commands: [
          "btp global"
        ],
        checkCommand: "btp global",
        expectedOutput: "Global Accounts"
      },
      {
        id: "2",
        title: "Configure Subaccounts",
        instruction: "Type 'btp subaccount' in the terminal.",
        summary: "Configure subaccounts.",
        whyNeeded: "Subaccounts isolate development runtimes.",
        pillarConnection: "Security",
        commands: [
          "btp subaccount"
        ],
        checkCommand: "btp subaccount",
        expectedOutput: "Subaccounts"
      },
      {
        id: "3",
        title: "Inspect Cloud Foundry",
        instruction: "Type 'btp cf' in the terminal.",
        summary: "Inspect Cloud Foundry.",
        whyNeeded: "Cloud Foundry hosts custom Java/Node applets.",
        pillarConnection: "Operational Excellence",
        commands: [
          "btp cf"
        ],
        checkCommand: "btp cf",
        expectedOutput: "Cloud Foundry"
      },
      {
        id: "4",
        title: "Inspect Kyma Services",
        instruction: "Type 'btp kyma' in the terminal.",
        summary: "Inspect Kyma services.",
        whyNeeded: "Kyma provides Kubernetes runtimes.",
        pillarConnection: "Operational Excellence",
        commands: [
          "btp kyma"
        ],
        checkCommand: "btp kyma",
        expectedOutput: "Kyma"
      },
      {
        id: "5",
        title: "Examine Destinations",
        instruction: "Type 'btp destinations' in the terminal.",
        summary: "Examine destinations table.",
        whyNeeded: "Destinations store credentials to connect cloud resources.",
        pillarConnection: "Security",
        commands: [
          "btp destinations"
        ],
        checkCommand: "btp destinations",
        expectedOutput: "Destinations"
      }
    ]
  },
  {
    projectId: "sap-cloud-ai",
    environment: "linux",
    description: "Examine SAP AI features: AI Core, AI Launchpad, and Generative AI Hub APIs.",
    objective: "Test Generative AI Hub endpoints.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "AI Core",
        instruction: "Type 'ai_core' in the command bar.",
        summary: "Inspect AI Core.",
        whyNeeded: "AI Core runs machine learning (ML) training pipelines.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ai_core",
        expectedOutput: "AI_CORE"
      },
      {
        id: "2",
        title: "AI Launchpad",
        instruction: "Type 'ai_launchpad' in the command bar.",
        summary: "Launch the AI dashboard.",
        whyNeeded: "Launchpad monitors machine learning (ML) models.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ai_launchpad",
        expectedOutput: "AI_LAUNCHPAD"
      },
      {
        id: "3",
        title: "Generative AI Hub",
        instruction: "Type 'genai_hub' in the command bar.",
        summary: "Query the large language model (LLM) endpoint.",
        whyNeeded: "The AI Hub bridges enterprise datasets with GPT/Gemini models.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ai_hub",
        expectedOutput: "GENAI_HUB"
      },
      {
        id: "4",
        title: "AI APIs",
        instruction: "Type 'ai_apis' in the command bar.",
        summary: "Test the AI API endpoints.",
        whyNeeded: "AI APIs return predictions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "ai_apis",
        expectedOutput: "AI_APIs"
      }
    ]
  },
  {
    projectId: "sap-cloud-auto",
    environment: "linux",
    description: "Create automations using SAP Build: Build Apps, workflows, and process automation.",
    objective: "Configure automated workflow steps.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Launch Build Apps",
        instruction: "In the command bar, type `build_apps` and press Enter.",
        summary: "Launch Build Apps to create low-code interfaces.",
        whyNeeded: "Build Apps enables the creation of low-code interfaces.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "build_apps",
            description: "Launch Build Apps"
          }
        ],
        checkCommand: "auto_apps",
        expectedOutput: "Build Apps"
      },
      {
        id: "2",
        title: "Launch Process Automation",
        instruction: "In the command bar, type `process_auto` and press Enter.",
        summary: "Launch Process Automation to replace manual invoice entry with RPA bots.",
        whyNeeded: "Process Automation replaces manual invoice entry with RPA bots.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "process_auto",
            description: "Launch Process Automation"
          }
        ],
        checkCommand: "auto_process",
        expectedOutput: "Process Automation"
      },
      {
        id: "3",
        title: "Design Process Workflow",
        instruction: "In the command bar, type `workflow` and press Enter.",
        summary: "Design process workflow to route manager approvals.",
        whyNeeded: "Workflows route manager approvals.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "workflow",
            description: "Design process workflow"
          }
        ],
        checkCommand: "auto_workflow",
        expectedOutput: "Workflow"
      },
      {
        id: "4",
        title: "Design Input Forms",
        instruction: "In the command bar, type `auto_forms` and press Enter.",
        summary: "Design input forms to capture operator details.",
        whyNeeded: "Forms capture operator details.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "auto_forms",
            description: "Design input forms"
          }
        ],
        checkCommand: "auto_forms",
        expectedOutput: "Input Forms"
      }
    ]
  },

  // LEVEL 9: DevOps for SAP
  {
    projectId: "sap-devops",
    environment: "linux",
    description: "Configure CI/CD pipelines for SAP: Git integration, gCTS, Jenkins, and GitHub Actions.",
    objective: "Configure Jenkins CTS transport integrations and verify CI/CD pipelines.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Git Integration",
        instruction: "Type 'git' in the command bar and select 'Git Integration'.",
        summary: "Configure Git sync.",
        whyNeeded: "Git tracks version changes on ABAP classes.",
        pillarConnection: "Operational Excellence",
        commands: [
          "git add .",
          "git commit -m 'Initial commit'",
          "git push origin master"
        ],
        checkCommand: "git status",
        expectedOutput: "On branch master"
      },
      {
        id: "2",
        title: "CI/CD Pipeline",
        instruction: "Type 'jenkins' in the command bar and select 'CI/CD Pipeline'.",
        summary: "Verify CI/CD pipeline.",
        whyNeeded: "CI/CD automates syntax checks on commits.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/jenkins",
          "mvn clean package"
        ],
        checkCommand: "jenkins job-status",
        expectedOutput: "Job is running"
      },
      {
        id: "3",
        title: "Transport Automation",
        instruction: "Type 'cts' in the command bar and select 'Transport Automation'.",
        summary: "Automate transport queue.",
        whyNeeded: "Automation imports transports immediately after compile.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/cts",
          "cts import"
        ],
        checkCommand: "cts status",
        expectedOutput: "Transport queue is empty"
      },
      {
        id: "4",
        title: "CTS+",
        instruction: "Type 'cts+' in the command bar and select 'CTS+'.",
        summary: "Configure CTS+.",
        whyNeeded: "CTS+ manages non-ABAP transport objects.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/cts+",
          "cts+ configure"
        ],
        checkCommand: "cts+ status",
        expectedOutput: "CTS+ is configured"
      },
      {
        id: "5",
        title: "gCTS",
        instruction: "Type 'gcts' in the command bar and select 'gCTS'.",
        summary: "Configure gCTS.",
        whyNeeded: "gCTS implements Git-based transport releases.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/gcts",
          "gcts configure"
        ],
        checkCommand: "gcts status",
        expectedOutput: "gCTS is configured"
      },
      {
        id: "6",
        title: "Jenkins Job Status",
        instruction: "Type 'jenkins' in the command bar and select 'Jenkins Job Status'.",
        summary: "Verify Jenkins job status.",
        whyNeeded: "Jenkins automates transport imports.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/jenkins",
          "jenkins job-status"
        ],
        checkCommand: "jenkins job-status",
        expectedOutput: "Job is running"
      },
      {
        id: "7",
        title: "Azure DevOps Setup",
        instruction: "Type 'azure' in the command bar and select 'Azure DevOps Setup'.",
        summary: "Verify Azure DevOps setup.",
        whyNeeded: "Azure DevOps runs regression tests.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/azure",
          "azure configure"
        ],
        checkCommand: "azure status",
        expectedOutput: "Azure DevOps is configured"
      },
      {
        id: "8",
        title: "GitHub Actions Flow",
        instruction: "Type 'github' in the command bar and select 'GitHub Actions Flow'.",
        summary: "Verify Action flow.",
        whyNeeded: "Actions trigger Fiori unit tests.",
        pillarConnection: "Operational Excellence",
        commands: [
          "cd /path/to/github",
          "github configure"
        ],
        checkCommand: "github status",
        expectedOutput: "GitHub Actions is configured"
      }
    ]
  },

  // LEVEL 10: Enterprise SAP
  {
    projectId: "sap-enterprise-infra",
    environment: "linux",
    description: "Configure high availability, disaster recovery, performance tuning, and security hardening to ensure business continuity and data integrity.",
    objective: "Implement high availability configurations to minimize downtime and ensure application availability.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "High Availability Configuration",
        instruction: "In the terminal, type the command `ent_ha` and press Enter.",
        summary: "Configure active failover to ensure high availability.",
        whyNeeded: "High availability is crucial to avoid downtime when application servers crash.",
        pillarConnection: "Operational Excellence",
        commands: [
          "ent_ha"
        ],
        checkCommand: "ent_ha",
        expectedOutput: "HIGH_AVAIL"
      },
      {
        id: "2",
        title: "Disaster Recovery Configuration",
        instruction: "In the terminal, type the command `ent_dr` and press Enter.",
        summary: "Configure disaster recovery to replicate data to regional databases.",
        whyNeeded: "Disaster recovery is essential to ensure data integrity and availability.",
        pillarConnection: "Operational Excellence",
        commands: [
          "ent_dr"
        ],
        checkCommand: "ent_dr",
        expectedOutput: "DISASTER_REC"
      },
      {
        id: "3",
        title: "Performance Tuning",
        instruction: "In the terminal, type the command `ent_tuning` and press Enter.",
        summary: "Verify memory tuning parameters to optimize heap limits.",
        whyNeeded: "Performance tuning is critical to ensure optimal application performance.",
        pillarConnection: "Operational Excellence",
        commands: [
          "ent_tuning"
        ],
        checkCommand: "ent_tuning",
        expectedOutput: "PERF_TUNING"
      },
      {
        id: "4",
        title: "Sizing",
        instruction: "In the terminal, type the command `ent_sizing` and press Enter.",
        summary: "Check hardware sizing to calculate RAM needs for HANA tables.",
        whyNeeded: "Sizing is essential to ensure adequate hardware resources.",
        pillarConnection: "Operational Excellence",
        commands: [
          "ent_sizing"
        ],
        checkCommand: "ent_sizing",
        expectedOutput: "SIZING"
      },
      {
        id: "5",
        title: "Security Hardening",
        instruction: "In the terminal, type the command `ent_hardening` and press Enter.",
        summary: "Lock down system parameters to block unauthorized client access.",
        whyNeeded: "Security hardening is critical to prevent data breaches and unauthorized access.",
        pillarConnection: "Security",
        commands: [
          "ent_hardening"
        ],
        checkCommand: "ent_hardening",
        expectedOutput: "HARDENING"
      }
    ]
  },
  {
    projectId: "sap-enterprise-cloud",
    environment: "linux",
    description: "Configure SAP on cloud: AWS, Azure, and Google Cloud hybrid deployments.",
    objective: "Trace hybrid deployment networks.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "SAP on AWS",
        instruction: "In the command bar, type `cld_aws` and press Enter.",
        summary: "Inspect the AWS node.",
        whyNeeded: "AWS hosts S/4HANA instances.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "bash",
            command: "cld_aws"
          }
        ],
        checkCommand: "cld_aws",
        expectedOutput: "SAP_AWS"
      },
      {
        id: "2",
        title: "SAP on Azure",
        instruction: "In the command bar, type `cld_azure` and press Enter.",
        summary: "Inspect the Azure node.",
        whyNeeded: "Azure integrates Microsoft data feeds.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "bash",
            command: "cld_azure"
          }
        ],
        checkCommand: "cld_azure",
        expectedOutput: "SAP_AZURE"
      },
      {
        id: "3",
        title: "SAP on Google Cloud",
        instruction: "In the command bar, type `cld_gcp` and press Enter.",
        summary: "Inspect the GCP node.",
        whyNeeded: "Google Cloud optimizes memory footprints.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            type: "bash",
            command: "cld_gcp"
          }
        ],
        checkCommand: "cld_gcp",
        expectedOutput: "SAP_GCP"
      },
      {
        id: "4",
        title: "Hybrid deployments",
        instruction: "In the command bar, type `cld_hybrid` and press Enter.",
        summary: "Check the hybrid configuration.",
        whyNeeded: "Hybrids link on-prem databases with cloud nodes.",
        pillarConnection: "Security",
        commands: [
          {
            type: "bash",
            command: "cld_hybrid"
          }
        ],
        checkCommand: "cld_hybrid",
        expectedOutput: "HYBRID"
      }
    ]
  },
  {
    projectId: "sap-enterprise-migrations",
    environment: "linux",
    description: "Learn migration strategies, including logging configurations, automation systems, and database migrations.",
    objective: "Complete database migrations.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Monitoring",
        instruction: "In the command bar, type `mig_monitor` and press Enter.",
        summary: "Monitor migrations to prevent data losses.",
        whyNeeded: "Monitoring is essential to prevent data losses during migrations.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "mig_monitor",
        expectedOutput: "Migration monitoring is active."
      },
      {
        id: "2",
        title: "Logging",
        instruction: "In the command bar, type `mig_logging` and press Enter.",
        summary: "Check migration logs to identify and troubleshoot errors.",
        whyNeeded: "Migration logs provide critical information for troubleshooting and error resolution.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "mig_logging",
        expectedOutput: "Migration logs are available."
      },
      {
        id: "3",
        title: "Automation",
        instruction: "In the command bar, type `mig_auto` and press Enter.",
        summary: "Automate migrations using scripts to ensure systematic data transfer.",
        whyNeeded: "Automation scripts streamline the migration process and reduce errors.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "mig_auto",
        expectedOutput: "Migration automation is active."
      },
      {
        id: "4",
        title: "Cloud Migrations",
        instruction: "In the command bar, type `mig_cloud` and press Enter.",
        summary: "Test migration endpoints to ensure successful cloud migrations.",
        whyNeeded: "Cloud migrations transfer legacy files to virtual machines, ensuring seamless data transfer.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "mig_cloud",
        expectedOutput: "Cloud migration is complete."
      }
    ]
  },

  // LEVEL 11: Expert Projects (Capstones)
  {
    projectId: "sap-project-p2p",
    environment: "linux",
    description: "End-to-End Procure-to-Pay (P2P): Vendor setup, Purchase Requisition, Purchase Order, Goods Receipt, Invoice Verification, and Payment.",
    objective: "Execute an end-to-end P2P cycle.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Vendor setup",
        instruction: "Check active vendor settings by typing 'VENDORS' in the command bar.",
        summary: "Verify vendor parameters.",
        whyNeeded: "Vendors supply materials.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_vendor",
        expectedOutput: "VENDORS"
      },
      {
        id: "2",
        title: "Purchase requisition",
        instruction: "Post a purchase requisition by typing 'PURCH_REQ' in the command bar.",
        summary: "Initiate procurement loops.",
        whyNeeded: "Requisitions initiate procurement loops.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_req",
        expectedOutput: "PURCH_REQ"
      },
      {
        id: "3",
        title: "Purchase order",
        instruction: "Navigate to 'ME21N', enter 'VEND-01' in the Vendor field, and '1000' in the PurchOrg field. Click Save.",
        summary: "Create a purchase order.",
        whyNeeded: "Purchase orders legalize vendor acquisitions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_po",
        expectedOutput: "ME21N"
      },
      {
        id: "4",
        title: "Goods receipt",
        instruction: "Receive stock by typing 'GOODS_REC' in the command bar.",
        summary: "Update inventory.",
        whyNeeded: "Goods receipt updates inventory.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_receipt",
        expectedOutput: "GOODS_REC"
      },
      {
        id: "5",
        title: "Invoice verification",
        instruction: "Verify a vendor bill by typing 'INV_VERIF' in the command bar.",
        summary: "Check item counts.",
        whyNeeded: "Verification checks item counts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_verif",
        expectedOutput: "INV_VERIF"
      },
      {
        id: "6",
        title: "Payment",
        instruction: "Settle a vendor bill by typing 'PAYMENT' in the command bar.",
        summary: "Close the P2P loop.",
        whyNeeded: "Settle vendor bill to close the P2P loop.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_p2p_payment",
        expectedOutput: "PAYMENT"
      }
    ]
  },
  {
    projectId: "sap-project-o2c",
    environment: "linux",
    description: "Order-to-Cash (O2C): Customer setup, Sales Order, Delivery, Billing, Payment, and Reporting.",
    objective: "Execute end-to-end O2C sales pipeline.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Customer Setup",
        instruction: "Type 'CUST_MAST' in the command bar.",
        summary: "Verify customer setup.",
        whyNeeded: "Customers purchase products.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_cust",
        expectedOutput: "CUST_MAST"
      },
      {
        id: "2",
        title: "Sales Order",
        instruction: "Navigate to 'VA01'. In the Sold-To field, type '100240', and in the Material field, type 'MAT-01'. Click Save.",
        summary: "Post sales order.",
        whyNeeded: "Orders queue customer commitments.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_order",
        expectedOutput: "VA01"
      },
      {
        id: "3",
        title: "Delivery",
        instruction: "Type 'DELIVERY' in the command bar.",
        summary: "Schedule delivery.",
        whyNeeded: "Delivery triggers pick lists.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_delivery",
        expectedOutput: "DELIVERY"
      },
      {
        id: "4",
        title: "Billing",
        instruction: "Type 'BILLING' in the command bar.",
        summary: "Invoice customer.",
        whyNeeded: "Invoicing bills customer.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_billing",
        expectedOutput: "BILLING"
      },
      {
        id: "5",
        title: "Payment",
        instruction: "Type 'PAYMENT' in the command bar.",
        summary: "Log payment receipt.",
        whyNeeded: "Payments reconcile sales receipts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_payment",
        expectedOutput: "PAYMENT"
      },
      {
        id: "6",
        title: "Reporting",
        instruction: "Type 'FI_REPORTS' in the command bar.",
        summary: "Check financial report.",
        whyNeeded: "Reports trace account balances.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_o2c_report",
        expectedOutput: "FI_REPORTS"
      }
    ]
  },
  {
    projectId: "sap-project-r2r",
    environment: "linux",
    description: "Record-to-Report (R2R): General Ledger, closing, financial statements, and profitability analysis.",
    objective: "Reconcile ledger accounts.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "General Ledger",
        instruction: "Navigate to transaction code FB50 to enter ledger entries.",
        summary: "Verify the General Ledger ledger.",
        whyNeeded: "Ledgers organize accounting books.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_r2r_gl",
        expectedOutput: "FB50"
      },
      {
        id: "2",
        title: "Closing",
        instruction: "Enter 'CLOSING' in the command bar to execute month closing.",
        summary: "Execute month closing.",
        whyNeeded: "Closing locks monthly accounts.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_r2r_closing",
        expectedOutput: "CLOSING"
      },
      {
        id: "3",
        title: "Financial Statements",
        instruction: "Enter 'FI_REPORTS' in the command bar to check the trial balance.",
        summary: "Check the trial balance.",
        whyNeeded: "Trial balances summarize assets.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_r2r_statements",
        expectedOutput: "FI_REPORTS"
      },
      {
        id: "4",
        title: "Profitability Analysis",
        instruction: "Enter 'CO_PA' in the command bar to verify margin analysis.",
        summary: "Verify margin analysis.",
        whyNeeded: "Analyses check segment profits.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_r2r_pa",
        expectedOutput: "CO_PA"
      }
    ]
  },
  {
    projectId: "sap-project-h2r",
    environment: "linux",
    description: "Hire-to-Retire (H2R): Employee onboarding, payroll calculations, leave tracking, performance reviews, and separation.",
    objective: "Complete payroll allocations.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Employee Onboarding",
        instruction: "Type 'EMP_RECORDS' in the command bar.",
        summary: "Create an employee record.",
        whyNeeded: "Onboarding logs new hire details.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_h2r_hire",
        expectedOutput: "EMP_RECORDS"
      },
      {
        id: "2",
        title: "Payroll Calculations",
        instruction: "Type 'PAYROLL' in the command bar.",
        summary: "Calculate employee payroll.",
        whyNeeded: "Payroll calculations distribute salaries.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_h2r_payroll",
        expectedOutput: "PAYROLL"
      },
      {
        id: "3",
        title: "Leave Tracking",
        instruction: "Type 'TIME_MGMT' in the command bar.",
        summary: "Check leave records.",
        whyNeeded: "Leave tracking records holiday bounds.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_h2r_leave",
        expectedOutput: "TIME_MGMT"
      },
      {
        id: "4",
        title: "Performance Reviews",
        instruction: "Type 'PERF' in the command bar.",
        summary: "Check performance scores.",
        whyNeeded: "Reviews determine salary promotions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_h2r_perf",
        expectedOutput: "PERF"
      },
      {
        id: "5",
        title: "Employee Separation",
        instruction: "Type 'SEPARATION' in the command bar.",
        summary: "Process exit separation.",
        whyNeeded: "Separation terminates active employee credentials.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "cap_h2r_separation",
        expectedOutput: "SEPARATION"
      }
    ]
  },
  {
    projectId: "sap-project-p2p-mfg",
    environment: "linux",
    description: "Plan-to-Produce (P2P Manufacturing): Material planning, production orders, inventory logs, quality checks, and shipping.",
    objective: "Complete shop floor controls.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Material Planning",
        instruction: "Open the command bar and type 'MRP' to calculate materials.",
        summary: "Verify material planning.",
        whyNeeded: "Planning checks stock requirements.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_mfg_plan",
        expectedOutput: "MRP"
      },
      {
        id: "2",
        title: "Production",
        instruction: "Open the command bar and type 'PROD_ORDER'.",
        summary: "Post production order.",
        whyNeeded: "Orders build factory queues.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_mfg_prod",
        expectedOutput: "PROD_ORDER"
      },
      {
        id: "3",
        title: "Inventory",
        instruction: "Open the command bar and type 'GOODS_REC'.",
        summary: "Log goods receipt.",
        whyNeeded: "Receipts count incoming materials.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_mfg_inv",
        expectedOutput: "GOODS_REC"
      },
      {
        id: "4",
        title: "Quality",
        instruction: "Open the command bar and type 'USAGE_DEC'.",
        summary: "Release inspected stock.",
        whyNeeded: "Quality usage decisions verify conformance.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_mfg_quality",
        expectedOutput: "USAGE_DEC"
      },
      {
        id: "5",
        title: "Shipping",
        instruction: "Open the command bar and type 'SHIPPING'.",
        summary: "Approve outbound shipment.",
        whyNeeded: "Shipping completes factory delivery loops.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "cap_mfg_shipping",
        expectedOutput: "SHIPPING"
      }
    ]
  }
];
