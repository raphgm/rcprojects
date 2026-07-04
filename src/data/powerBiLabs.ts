import { LabContent } from '../types/content';

export const powerBiLabs: LabContent[] = [
  // LEVEL 1: Power BI Foundations
  {
    projectId: "pbi-intro",
    environment: "linux",
    description: "Learn the Power BI ecosystem, install Desktop, connect semantic layers, and publish your first business intelligence report.",
    objective: "Install Power BI Desktop and publish a report.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Install Power BI Desktop",
        instruction: "Open a terminal and enter the command `sudo apt-get install powerbi-desktop`.",
        summary: "Verify the Power BI Desktop installation.",
        whyNeeded: "Power BI Desktop serves as the primary authoring workspace.",
        pillarConnection: "Operational Excellence",
        commands: [
          "sudo apt-get install powerbi-desktop"
        ],
        checkCommand: "pbi_install",
        expectedOutput: "Power BI Desktop installed successfully."
      },
      {
        id: "2",
        title: "Create Your First Report",
        instruction: "Open Power BI Desktop and switch to report view by clicking the 'Report' button in the top left corner.",
        summary: "Activate the report canvas.",
        whyNeeded: "The report canvas hosts all interactive visualizations.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_view_report",
        expectedOutput: "Report view activated."
      },
      {
        id: "3",
        title: "Connect to a Data Source",
        instruction: "In the 'Home' tab, click 'Connect to Data' and select a data source.",
        summary: "Validate the data source connection.",
        whyNeeded: "Verifying the data source parameters maps client schemas.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "Data source connected successfully."
      },
      {
        id: "4",
        title: "Publish Your First Report",
        instruction: "Click 'Publish' in the top right corner to upload the report to the Power BI service.",
        summary: "Publish the report to the Power BI service.",
        whyNeeded: "Publishing shares dashboards with executive users.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_publish",
        expectedOutput: "Report published successfully."
      }
    ]
  },
  {
    projectId: "pbi-desktop",
    environment: "linux",
    description: "Master Power BI Desktop views: Report view, Data view, Model view, Fields panes, and templates.",
    objective: "Manage templates, model views, and data import.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Switch to Report View",
        instruction: "Click on the 'Report' view mode in the navigation bar.",
        summary: "Open the report canvas.",
        whyNeeded: "The report canvas coordinates chart blocks and displays data.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_view_report",
        expectedOutput: "report"
      },
      {
        id: "2",
        title: "Save Templates",
        instruction: "Enter 'TEMPLATE.PBIT' in the data source connection parameter input.",
        summary: "Define the template path.",
        whyNeeded: "Templates capture layout themes and queries without saving data.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_template",
        expectedOutput: "TEMPLATE.PBIT"
      },
      {
        id: "3",
        title: "Switch to Data View",
        instruction: "Click on the 'Data' view mode in the navigation bar.",
        summary: "Open the data view.",
        whyNeeded: "The data view previews ingested table rows.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_view_data",
        expectedOutput: "data"
      },
      {
        id: "4",
        title: "Switch to Model View",
        instruction: "Click on the 'Model' view mode in the navigation bar.",
        summary: "Open the relationships model.",
        whyNeeded: "The model view manages logical connections.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_view_model",
        expectedOutput: "model"
      }
    ]
  },
  {
    projectId: "pbi-getdata",
    environment: "linux",
    description: "Connect to multiple data sources: Excel, CSV, SQL databases, SharePoint, and JSON API web URLs.",
    objective: "Connect to external data sources.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Connect to a SQL Server Database",
        instruction: "In the data source connection parameter, type 'SQL_SERVER' and click Connect Connector.",
        summary: "Connect to a database.",
        whyNeeded: "Ingestion gathers distributed corporate metrics.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "SQL_SERVER"
      },
      {
        id: "2",
        title: "Refresh Data",
        instruction: "Click 'Refresh Model' in the top header ribbon.",
        summary: "Trigger model synchronization.",
        whyNeeded: "Refreshes load updated rows into memory.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_refresh",
        expectedOutput: "true"
      },
      {
        id: "3",
        title: "Resolve Connection Errors",
        instruction: "Type 'RESOLVED' in the data source connection parameter input.",
        summary: "Fix connector errors.",
        whyNeeded: "Invalid parameters block scheduled refreshes.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "RESOLVED"
      }
    ]
  },

  // LEVEL 2: Power Query
  {
    projectId: "pbi-pq-fund",
    environment: "linux",
    description: "Learn Query Editor, Applied Steps, and M language to clean column metrics.",
    objective: "Apply basic Power Query ETL transforms.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 150,
    steps: [
      {
        id: "1",
        title: "Clean Messy Datasets",
        instruction: "Switch to 'Data' view mode. In Query Editor, type 'RENAME_COLUMNS' and click 'Apply' in the 'Query Transformation Actions' pane.",
        summary: "Rename columns.",
        whyNeeded: "Renaming columns maps columns to schema naming standards.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "RENAME_COLUMNS"
      },
      {
        id: "2",
        title: "Build Reusable Queries",
        instruction: "In Query Editor, type 'REMOVE_COLUMNS' and click 'Apply' in the 'Query Transformation Actions' pane.",
        summary: "Clean dataset rows.",
        whyNeeded: "Removing columns reduces memory footprint.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "REMOVE_COLUMNS"
      }
    ]
  },
  {
    projectId: "pbi-clean",
    environment: "linux",
    description: "Data cleaning transformations: handle nulls, replace values, pivot, unpivot, and transpose sales sheets.",
    objective: "Unpivot columns in Power Query.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Prepare sales data",
        instruction: "Switch to the 'Data' view mode. In Query Transformation Actions, type 'UNPIVOT' and click 'Apply Step'.",
        summary: "Apply unpivot.",
        whyNeeded: "Unpivoting formats cross-tab rows into normalized column lists.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "UNPIVOT"
      },
      {
        id: "2",
        title: "Clean HR datasets",
        instruction: "In Query Transformation Actions, type 'REPLACE_NULLS' and click 'Apply Step'.",
        summary: "Filter nulls.",
        whyNeeded: "Null handling avoids DAX calculation errors.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "REPLACE_NULLS"
      }
    ]
  },
  {
    projectId: "pbi-pq-adv",
    environment: "linux",
    description: "Configure Advanced ETL: Functions, Parameters, Merge, Append Queries, and Custom Conditional Columns",
    objective: "Build Custom ETL Pipelines",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Build Reusable ETL Pipelines",
        instruction: "Switch to the 'Data' view mode. In Query Transformation Actions, type 'MERGE_QUERIES' and click 'Apply Step'.",
        summary: "Merge Datasets",
        whyNeeded: "Merging queries joins separate lookup tables together.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "MERGE_QUERIES"
      }
    ]
  },

  // LEVEL 3: Data Modeling
  {
    projectId: "pbi-modeling",
    environment: "linux",
    description: "Design Star Schema models: configure Fact tables, Dimension tables, cardinality, and relationships.",
    objective: "Configure table relationships in a Star Schema model.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure a 1-to-Many Relationship in a Star Schema Model",
        instruction: "Switch to the 'Model' view mode. In the 'Join Relationship Constraints' input, type '1-to-many' and click 'Define Relationship'.",
        summary: "Define a 1-to-many relationship in a Star Schema model.",
        whyNeeded: "Relationships filter fact table rows based on dimensions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_relationship",
        expectedOutput: "1-to-many"
      }
    ]
  },
  {
    projectId: "pbi-modeling-adv",
    environment: "Linux",
    description: "Advanced Modeling: Configure Many-to-Many Relationships, Composite Models, and Calculation Groups",
    objective: "Optimize Semantic Model Card Relations",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Optimize Enterprise Models",
        instruction: "Switch to the 'Model' view mode. In Join Relationship Constraints, type 'many-to-many' and click 'Define Relationship'.",
        summary: "Validate Many-to-Many Relation",
        whyNeeded: "Many-to-many relationships bypass strict primary key restrictions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_relationship",
        expectedOutput: "many-to-many"
      }
    ]
  },

  // LEVEL 4: DAX
  {
    projectId: "pbi-dax-fund",
    environment: "Linux",
    description: "Learn DAX syntax: declare calculated columns, measures, and variables in the formula bar.",
    objective: "Declare calculated measures.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Declare a Calculated Measure",
        instruction: "In the DAX formula input, type \"Total Sales = SUM(Sales[Amount])\" and click Apply.",
        summary: "Verify DAX syntax for a calculated measure.",
        whyNeeded: "Measures compute dynamic aggregates on the fly.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            type: "terminal",
            input: "DAX formula input",
            output: "Total Sales = SUM(Sales[Amount])"
          }
        ],
        checkCommand: "pbi_dax",
        expectedOutput: "Total Sales = SUM(Sales[Amount])"
      }
    ]
  },
  {
    projectId: "pbi-dax-funcs",
    environment: "linux",
    description: "Write business logic using standard DAX functions: SUM, SWITCH, AVERAGE, and DATE comparisons.",
    objective: "Implement conditional SWITCH logic using DAX functions.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Implement Conditional Logic with SWITCH Function",
        instruction: "In the DAX formula input, type \"Status = SWITCH(Sales[Status], 1, \"Active\")\" and click Apply.",
        summary: "Apply the SWITCH function to implement conditional logic.",
        whyNeeded: "The SWITCH function is an optimized conditional router that allows you to evaluate multiple conditions and return a value based on the first true condition.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "Status = SWITCH(Sales[Status], 1, \"Active\")"
      }
    ]
  },
  {
    projectId: "pbi-dax-adv",
    environment: "linux",
    description: "Master advanced DAX filters: CALCULATE, FILTER, ALL, ALLEXCEPT, and selected values.",
    objective: "Modify filter context using CALCULATE.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Apply CALCULATE Filter Override",
        instruction: "In the DAX formula input, type \"All Sales = CALCULATE(SUM(Sales[Amount]), ALL(Products))\" and click Apply.",
        summary: "Apply CALCULATE filter override to shift the filter context active on the report.",
        whyNeeded: "CALCULATE shifts the filter context active on the report.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "All Sales = CALCULATE(SUM(Sales[Amount]), ALL(Products))"
      }
    ]
  },
  {
    projectId: "pbi-dax-time",
    environment: "linux",
    description: "Write time intelligence metrics: Year-to-Date (YTD), Month-to-Date (MTD), same period last year, and rolling averages.",
    objective: "Compute Year-To-Date (YTD) summaries and other time intelligence metrics.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Create a Time Intelligence Metric",
        instruction: "In the DAX formula input, type \"Sales YTD = TOTALYTD(SUM(Sales[Amount]), Calendar[Date])\" and click Apply.",
        summary: "Apply the TOTALYTD function to calculate cumulative sums from January 1st.",
        whyNeeded: "The TOTALYTD function is used to compute cumulative sums from January 1st.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "TOTALYTD",
            arguments: [
              "SUM(Sales[Amount])",
              "Calendar[Date]"
            ]
          }
        ],
        checkCommand: "pbi_dax",
        expectedOutput: "Sales YTD = TOTALYTD(SUM(Sales[Amount]), Calendar[Date])"
      }
    ]
  },

  // LEVEL 5: Visualization
  {
    projectId: "pbi-visuals",
    environment: "Linux",
    description: "Assemble executive dashboards with standard visuals: tables, matrices, line graphs, and column grids.",
    objective: "Design executive dashboard pages.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Assemble Executive Dashboard",
        instruction: "Switch to 'Report' view mode. In the data source connection parameter, type 'EXEC_DASHBOARD' and click Connect.",
        summary: "Assemble report tiles to create an executive dashboard.",
        whyNeeded: "Report views layout chart blocks to facilitate data analysis.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "EXEC_DASHBOARD"
      }
    ]
  },
  {
    projectId: "pbi-visuals-adv",
    environment: "Linux",
    description: "Create analytics visuals: waterfall charts, key influencers, decomposition trees, and maps.",
    objective: "Deploy decomposition analytics trees.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Connect to Decomposition Tree Data Source",
        instruction: "In the data source connection parameter, type 'DECOMP_TREE' and click Connect.",
        summary: "Examine decomposition tree.",
        whyNeeded: "Decomposition trees split metrics across segments.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "DECOMP_TREE"
      }
    ]
  },
  {
    projectId: "pbi-interactive",
    environment: "Linux",
    description: "Build interactive reports: bookmarks, buttons, drillthrough paths, tooltips, and dynamic titles.",
    objective: "Configure report bookmarks to enable interactive dashboards.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 200,
    steps: [
      {
        id: "1",
        title: "Configure Report Bookmarks",
        instruction: "In the Data Source Connection parameter, type 'BOOKMARKS' and click Connect.",
        summary: "Save the bookmarks layout to enable interactive dashboards.",
        whyNeeded: "Bookmarks toggle visual states dynamically, enhancing user experience.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "pbi_connect",
            input: "BOOKMARKS",
            output: "Connected to data source."
          }
        ],
        checkCommand: "pbi_connect",
        expectedOutput: "Connected to data source with bookmarks enabled."
      }
    ]
  },

  // LEVEL 6: Power BI Service
  {
    projectId: "pbi-service",
    environment: "linux",
    description: "Learn workspaces management, app publishing, dashboard creation, and collaborate sharing.",
    objective: "Publish reports to shared workspaces.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Publish Enterprise Reports to a Shared Workspace",
        instruction: "In the data source connection parameter, type 'PROD_WORKSPACE' and click 'Publish'.",
        summary: "Publish reports to a shared workspace.",
        whyNeeded: "Workspaces distribute reports securely and efficiently.",
        pillarConnection: "Security",
        commands: [
          {
            command: "pbi_publish_workspace",
            arguments: [
              "PROD_WORKSPACE"
            ],
            expectedOutput: "Workspace published successfully."
          }
        ]
      }
    ]
  },
  {
    projectId: "pbi-refresh",
    environment: "Linux",
    description: "Configure scheduled data refreshes, gateways, and deployment pipelines.",
    objective: "Configure gateway schedules.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Configure Scheduled Refresh",
        instruction: "Click the Refresh Model button in the top ribbon.",
        summary: "Execute a scheduled data refresh.",
        whyNeeded: "Scheduled refreshes ensure charts match live databases in real-time.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "pbi_refresh",
            description: "Execute the scheduled refresh."
          }
        ],
        checkCommand: "pbi_refresh",
        expectedOutput: "true"
      }
    ]
  },

  // LEVEL 7: Security
  {
    projectId: "pbi-security",
    environment: "linux",
    description: "Configure Row Level Security (RLS) and Object Level Security (OLS) with Entra ID roles.",
    objective: "Enforce Row Level Security using DAX formulas.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Implement Row Level Security (RLS) using DAX",
        instruction: "In the DAX formula input, type \"RegionFilter = USERNAME()\" and click Apply.",
        summary: "Enforce RLS username filter to restrict data access.",
        whyNeeded: "RLS locks down rows based on user authentication profiles, ensuring data security.",
        pillarConnection: "Security",
        commands: [
          {
            command: "pbi_dax",
            input: "RegionFilter = USERNAME()",
            output: "RegionFilter = USERNAME()"
          }
        ],
        checkCommand: "pbi_dax",
        expectedOutput: "RegionFilter = USERNAME()"
      }
    ]
  },

  // LEVEL 8: Performance Optimization
  {
    projectId: "pbi-optimize",
    environment: "linux",
    description: "Optimize reports using DAX Studio, Performance Analyzer, and VertiPaq compression checks.",
    objective: "Speed up DAX execution query times.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Optimize Measures with DIVIDE Function",
        instruction: "In the DAX formula input, type \"OptimizedMeasure = DIVIDE(SUM(Sales[Amount]), 100)\" and click Apply.",
        summary: "Apply the DIVIDE function to handle division-by-zero checks more efficiently.",
        whyNeeded: "The DIVIDE function is faster than the standard / operator for division-by-zero checks.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "OptimizedMeasure = DIVIDE(SUM(Sales[Amount]), 100)"
      }
    ]
  },

  // LEVEL 9: Microsoft Fabric
  {
    projectId: "pbi-fabric",
    environment: "Linux",
    description: "Configure Fabric workspaces, capacity nodes, and OneLake folders to provision a Fabric workspace.",
    objective: "Provision a Fabric workspace by creating a workspace and publishing it to the Fabric portal.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Create and Publish Fabric Workspace",
        instruction: "In the data source connection parameter, type 'FABRIC_WORKSPACE' and click 'Publish Workspace'.",
        summary: "Publish the workspace to the Fabric portal.",
        whyNeeded: "Fabric unifies storage, ingestion, and dashboarding, making it essential for operational excellence.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_publish_workspace",
        expectedOutput: "FABRIC_WORKSPACE"
      }
    ]
  },
  {
    projectId: "pbi-lakehouse",
    environment: "linux",
    description: "Build a Fabric Lakehouse, upload files, and query Delta Tables.",
    objective: "Load Delta Tables into Lakehouses.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Build Analytics Lakehouse",
        instruction: "Switch to the 'Data' view mode. In Query Transformation Actions, type 'DELTA_TABLE' and click 'Apply Step'.",
        summary: "Load delta table rows.",
        whyNeeded: "Delta tables provide ACID transactional bounds on files.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "DELTA_TABLE"
      }
    ]
  },
  {
    projectId: "pbi-warehouse",
    environment: "linux",
    description: "Configure a Fabric Synapse SQL Warehouse, load data, and run SQL queries.",
    objective: "Execute Synapse Warehouse queries.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Synapse Warehouse Connection",
        instruction: "In the data source connection parameter, type \"SYNAPSE_WAREHOUSE\" and click Connect.",
        summary: "Establish a connection to the Synapse Warehouse.",
        whyNeeded: "SQL warehouses index files for analytical aggregates.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "pbi_connect",
            parameters: {
              connection: "SYNAPSE_WAREHOUSE"
            },
            expectedOutput: "SYNAPSE_WAREHOUSE"
          }
        ],
        checkCommand: "pbi_connect"
      }
    ]
  },
  {
    projectId: "pbi-factory",
    environment: "linux",
    description: "Build pipelines in Data Factory: Configure Copy Activity and Dataflows Gen2 scheduling.",
    objective: "Configure Data Factory pipelines to schedule batch datasets transfers.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Copy Activity",
        instruction: "In the Data Factory UI, navigate to the 'Copy Activity' section and click 'Apply'.",
        summary: "Trigger copy activity to schedule batch datasets transfers.",
        whyNeeded: "Copy activities are necessary to schedule batch datasets transfers.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_etl",
        expectedOutput: "COPY_ACTIVITY"
      }
    ]
  },
  {
    projectId: "pbi-realtime",
    environment: "Linux",
    description: "Ingest real-time Event Streams, run KQL database queries, and build live dashboards.",
    objective: "Stream real-time KQL database rows.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Stream IoT Data",
        instruction: "In the data source connection parameter, type 'EVENT_STREAMS' and click Connect.",
        summary: "Ingest event stream.",
        whyNeeded: "Streams enable monitoring of dynamic sensor metrics.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "EVENT_STREAMS"
      }
    ]
  },

  // LEVEL 10: AI
  {
    projectId: "pbi-ai",
    environment: "Linux",
    description: "Add AI capabilities: Smart Narratives, Copilot forecasting, and anomaly detection.",
    objective: "Deploy forecasting models.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure AI-Powered Dashboards",
        instruction: "In the data source connection parameter, type 'FORECASTING' and click Connect.",
        summary: "Apply anomaly detection.",
        whyNeeded: "Forecasting uses historical columns to model growth margins.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "FORECASTING"
      }
    ]
  },

  // LEVEL 11: Administration
  {
    projectId: "pbi-admin",
    environment: "Linux",
    description: "Configure tenant settings, capacities monitoring, licensing profiles, and auditing dashboards.",
    objective: "Manage tenant admin portals.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Enterprise Tenant",
        instruction: "In the data source connection parameter, type \"ADMIN_PORTAL\". Click \"Publish Workspace\".",
        summary: "Enforce admin restrictions.",
        whyNeeded: "Tenant settings block unauthorized exports.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "pbi_publish_workspace",
        expectedOutput: "ADMIN_PORTAL"
      }
    ]
  },

  // LEVEL 12: Automation
  {
    projectId: "pbi-automate",
    environment: "Linux",
    description: "Automate deployments: Power Automate tasks, XMLA endpoint scripts, and PowerShell pipelines.",
    objective: "Trigger automated PowerShell refreshes.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Automate Report Deployment",
        instruction: "Click the Refresh Model button in the top ribbon.",
        summary: "Trigger automation loop.",
        whyNeeded: "PowerShell APIs automate routine workspace tasks.",
        pillarConnection: "Operational Excellence",
        commands: [
          {
            command: "pbi_refresh",
            expectedOutput: "true"
          }
        ]
      }
    ]
  },

  // LEVEL 13: Embedded Analytics
  {
    projectId: "pbi-embed",
    environment: "linux",
    description: "Embed dashboards into websites: configure Azure AD apps, token generation, and JavaScript SDK.",
    objective: "Generate embedded tokens.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Configure Embedded Token",
        instruction: "In the DAX formula input, type \"EmbedToken = \"TOKEN_123\"\" and click Apply.",
        summary: "Set token values to authorize anonymous webpage visitors to load secure visual grids.",
        whyNeeded: "Tokens are required for security purposes.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "EmbedToken = \"TOKEN_123\""
      }
    ]
  },

  // LEVEL 14: Paginated Reports
  {
    projectId: "pbi-paginated",
    environment: "linux",
    description: "Build pixel-perfect paginated reports in Report Builder, parameters, and layouts for print outputs.",
    objective: "Generate printable invoices.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 250,
    steps: [
      {
        id: "1",
        title: "Build Invoices",
        instruction: "In the Data Source Connection parameter, type 'PAGINATED_INVOICE' and click Connect.",
        summary: "Format invoice cells to ensure proper alignment.",
        whyNeeded: "Paginated formats ensure rows align across PDF pages.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "PAGINATED_INVOICE"
      }
    ]
  },

  // LEVEL 15: Enterprise Architecture
  {
    projectId: "pbi-enterprise",
    environment: "linux",
    description: "Design Enterprise BI Platforms: Medallion Architecture, CI/CD, and Semantic Modeling",
    objective: "Design Medallion Semantic Models",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 350,
    steps: [
      {
        id: "1",
        title: "Design Enterprise Reporting Platform",
        instruction: "Switch to the 'Model' view mode. In the Join Relationship Constraints input, type '1-to-many' and click 'Define Relationship'.",
        summary: "Verify Core Relationships",
        whyNeeded: "Star Schemas Structure Dimensions",
        pillarConnection: "Data Analysis",
        commands: [
          "pbi_relationship"
        ],
        checkCommand: "pbi_relationship",
        expectedOutput: "1-to-many"
      }
    ]
  },

  // LEVEL 16: Industry Solutions
  {
    projectId: "pbi-solutions",
    environment: "linux",
    description: "Analyze pre-packaged dashboards: Retail sales, finance ledger statements, healthcare outcomes, and rosters.",
    objective: "Examine sales solution models to understand industry-standard KPI formulas.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 300,
    steps: [
      {
        id: "1",
        title: "Sales Dashboard Analysis",
        instruction: "Switch to the 'Report' view mode. In the data source connection parameter, type 'SALES_SOLUTION' and click Connect.",
        summary: "Examine the sales layout and standard KPI formulas.",
        whyNeeded: "Industry solutions demonstrate standard KPI formulas.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "pbi_connect",
            parameters: {
              data_source: "SALES_SOLUTION"
            }
          }
        ],
        checkCommand: "pbi_connect",
        expectedOutput: "SALES_SOLUTION"
      }
    ]
  },

  // LEVEL 17: Capstone Projects (Expert)
  {
    projectId: "pbi-project-sales",
    environment: "linux",
    description: "Capstone: Executive Sales Analytics. Build a complete sales dashboard with KPIs, drillthroughs, and role-based security.",
    objective: "Build an executive sales dashboard.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Create an Executive Sales Calculation Measure",
        instruction: "In the DAX formula input, type \"Executive Sales = CALCULATE(SUM(Sales[Amount]), ALL(Sales))\" and click Apply.",
        summary: "Validate the calculation measure.",
        whyNeeded: "Measures calculate company aggregates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "Executive Sales = CALCULATE(SUM(Sales[Amount]), ALL(Sales))"
      }
    ]
  },
  {
    projectId: "pbi-project-finance",
    environment: "linux",
    description: "Capstone: Financial Reporting Suite. Build profit & loss templates, balance sheets, and budget models.",
    objective: "Develop finance reporting dashboards.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Financial Reporting Suite",
        instruction: "In the DAX formula input, type the following formula and click Apply: NetMargin = DIVIDE(SUM(Finance[NetProfit]), SUM(Finance[Revenue])).",
        summary: "Validate net margin DAX.",
        whyNeeded: "Net margins evaluate corporate profitability.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            type: "dax",
            input: "NetMargin = DIVIDE(SUM(Finance[NetProfit]), SUM(Finance[Revenue]))",
            output: "NetMargin = DIVIDE(SUM(Finance[NetProfit]), SUM(Finance[Revenue]))"
          }
        ],
        checkCommand: "pbi_dax",
        expectedOutput: "NetMargin = DIVIDE(SUM(Finance[NetProfit]), SUM(Finance[Revenue]))"
      }
    ]
  },
  {
    projectId: "pbi-project-supply",
    environment: "linux",
    description: "Capstone: Supply Chain Analytics. Configure procurement grids, warehouse capacities, and forecasts.",
    objective: "Develop logistics analytical pipelines.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Configure Supply Chain Data Source",
        instruction: "In the data source connection parameter, type \"SUPPLY_CHAIN\" and click Connect.",
        summary: "Verify supply chain data source connection.",
        whyNeeded: "Procurement analysis prevents warehouse stock outages.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "pbi_connect",
            input: "SUPPLY_CHAIN",
            output: "Connected to SUPPLY_CHAIN data source"
          }
        ],
        checkCommand: "pbi_connect",
        expectedOutput: "Connected to SUPPLY_CHAIN data source"
      }
    ]
  },
  {
    projectId: "pbi-project-hr",
    environment: "linux",
    description: "Capstone: HR Analytics. Design workforce demographic metrics, retention charts, and performance grades.",
    objective: "Build retention analysis graphs.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Design Workforce Demographic Metrics",
        instruction: "In the DAX formula input, type 'AttritionRate = DIVIDE(COUNT(HR[Leavers]), COUNT(HR[Employees]))' and click Apply.",
        summary: "Validate attrition DAX formula.",
        whyNeeded: "Attrition measures indicate workforce retention rates.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "AttritionRate = DIVIDE(COUNT(HR[Leavers]), COUNT(HR[Employees]))"
      }
    ]
  },
  {
    projectId: "pbi-project-mfg",
    environment: "linux",
    description: "Capstone: Manufacturing Analytics. Analyze production throughput, downtime, and OEE metrics.",
    objective: "Calculate Overall Equipment Effectiveness (OEE).",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Calculate Overall Equipment Effectiveness (OEE)",
        instruction: "In the DAX formula input, type the following formula and click Apply: OEE = DIVIDE(SUM(Mfg[Output]), SUM(Mfg[Capacity])).",
        summary: "Validate OEE DAX formula.",
        whyNeeded: "OEE monitors factory runtime efficiency.",
        pillarConnection: "Data Analysis",
        commands: [
          {
            command: "type",
            arguments: {
              text: "OEE = DIVIDE(SUM(Mfg[Output]), SUM(Mfg[Capacity]))"
            }
          },
          {
            command: "click",
            arguments: {
              button: "Apply"
            }
          }
        ],
        checkCommand: "pbi_dax",
        expectedOutput: "OEE = DIVIDE(SUM(Mfg[Output]), SUM(Mfg[Capacity]))"
      }
    ]
  },
  {
    projectId: "pbi-project-healthcare",
    environment: "linux",
    description: "Capstone: Healthcare Analytics - Designing Clinical Patient Admission Times and Occupancy Charts",
    objective: "Build Hospital Occupancy Sheets",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Validate Healthcare Connector",
        instruction: "In the data source connection parameter, type 'HEALTHCARE' and click Connect.",
        summary: "Validate the healthcare connector to ensure accurate data analysis.",
        whyNeeded: "Occupancy sheets track emergency room capacities and require accurate data analysis.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "HEALTHCARE"
      }
    ]
  },
  {
    projectId: "pbi-project-banking",
    environment: "linux",
    description: "Capstone: Banking and Financial Services. Model customer risk scores and loan portfolios.",
    objective: "Model loan portfolios.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Banking and Financial Services Analytics",
        instruction: "In the DAX formula input, type \"DefaultRate = DIVIDE(COUNT(Loans[Defaults]), COUNT(Loans[Total]))\" and click Apply.",
        summary: "Validate risk metric DAX.",
        whyNeeded: "Default metrics track loan defaults.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "DefaultRate = DIVIDE(COUNT(Loans[Defaults]), COUNT(Loans[Total]))"
      }
    ]
  },
  {
    projectId: "pbi-project-marketing",
    environment: "linux",
    description: "Capstone: Marketing & Customer Analytics. Calculate customer acquisition cost (CAC) and customer lifetime value (CLV).",
    objective: "Calculate customer acquisition costs.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Marketing & Customer Analytics",
        instruction: "In the DAX formula input, type the formula to calculate customer acquisition cost (CAC): CAC = DIVIDE(SUM(Marketing[Spend]), COUNT(Customers[New])). Click Apply to validate the formula.",
        summary: "Validate CAC DAX formula.",
        whyNeeded: "The CAC formula maps marketing spends to new customer lists, enabling data-driven marketing decisions.",
        pillarConnection: "Data Analysis",
        commands: [],
        checkCommand: "pbi_dax",
        expectedOutput: "CAC = DIVIDE(SUM(Marketing[Spend]), COUNT(Customers[New]))"
      }
    ]
  },
  {
    projectId: "pbi-project-fabric",
    environment: "linux",
    description: "Capstone: Fabric End-to-End. Ingest data to OneLake using Data Factory, transform rows, and publish to Fabric.",
    objective: "Execute end-to-end Fabric analytic models.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Connect to OneLake Data Source",
        instruction: "In the data source connection parameter, type 'FABRIC_ONELAKE' and click Connect.",
        summary: "Establish a connection to OneLake.",
        whyNeeded: "OneLake unifies organizational data blocks, enabling unified data access and analysis.",
        pillarConnection: "Operational Excellence",
        commands: [],
        checkCommand: "pbi_connect",
        expectedOutput: "FABRIC_ONELAKE"
      }
    ]
  },
  {
    projectId: "pbi-project-enterprise",
    environment: "linux",
    description: "Capstone: Enterprise BI Platform. Deploy semantic models pipelines with row-level security (RLS) and automated version control.",
    objective: "Deploy enterprise semantic dashboard systems.",
    missionNumber: 1,
    totalMissions: 1,
    xpReward: 400,
    steps: [
      {
        id: "1",
        title: "Configure Enterprise BI Platform",
        instruction: "Switch to the 'Model' view mode. In the Join Relationship Constraints input, type '1-to-many' and click 'Define Relationship'.",
        summary: "Verify semantic schema relationships.",
        whyNeeded: "Relationships govern star schema filter limits.",
        pillarConnection: "Security",
        commands: [],
        checkCommand: "pbi_relationship",
        expectedOutput: "1-to-many"
      }
    ]
  }
];
