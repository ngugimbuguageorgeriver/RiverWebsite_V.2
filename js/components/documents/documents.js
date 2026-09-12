/* ============================================================
   RIVER — DOCUMENT STUDIO ENGINE
   js/documents.js
============================================================ */



(() => {
    "use strict";
  
    /* ----------------------------------------------------------
       ISSUER — edit these to match your business
    ---------------------------------------------------------- */
    const ISSUER = {
      name: "River — Software Engineering & Technology",
      shortName: "RIVER",
      initials: "R",
      tagline: "Software Engineering & Technology",
      address: "Nairobi, Kenya",
      email: "accounts@river.co.ke",
      phone: "+254 708 790 116",
      website: "river.co.ke",
      taxNumber: "",
      footerNote: "Engineering technology for real-world problems."
    };
  
    const TIMEZONE = "Africa/Nairobi";
    const TIMEZONE_LABEL = "EAT · UTC+03:00";
  
    /* ----------------------------------------------------------
       SHARED FIELD BUILDERS
    ---------------------------------------------------------- */
    const F = {
      text:  (key, label, opts = {}) => ({ key, label, type: "text",  ...opts }),
      area:  (key, label, opts = {}) => ({ key, label, type: "area",  ...opts }),
      date:  (key, label, opts = {}) => ({ key, label, type: "date",  ...opts }),
      num:   (key, label, opts = {}) => ({ key, label, type: "number",...opts }),
      money: (key, label, opts = {}) => ({ key, label, type: "money", ...opts }),
      sel:   (key, label, options, opts = {}) => ({ key, label, type: "select", options, ...opts })
    };
  
    const clientFields = () => [
      F.text("clientName",    "Client / Company Name"),
      F.text("clientContact", "Contact Person"),
      F.text("clientEmail",   "Client Email"),
      F.text("clientPhone",   "Client Phone"),
      F.text("clientAddress", "Client Address"),
      F.text("clientTax",     "Client Tax / Reg Number")
    ];
  
    const projectFields = () => [
      F.text("projectName", "Project Name"),
      F.text("projectRef",  "Project Reference"),
      F.text("projectManager", "River Project Manager"),
      F.text("clientManager",  "Client Project Manager")
    ];
  
    /* ----------------------------------------------------------
       DOCUMENT SCHEMAS
    ---------------------------------------------------------- */
    const DOCS = {
  
      discovery: {
        label: "Discovery Brief",
        code: "DSC",
        title: "Discovery Brief",
        subtitle: "Client Requirement Analysis",
        description: "Captures the initial problem, context, constraints and success criteria before any proposal is issued.",
        statuses: ["Draft", "For Review", "Approved"],
        sections: [
          { type: "meta", number: "01", title: "Document Details", fields: [
            F.text("documentId", "Document ID", { readonly: true }),
            F.sel("status", "Status", ["Draft","For Review","Approved"]),
            F.date("date", "Date Issued"),
            F.text("preparedBy", "Prepared By")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Discovery Information", fields: [
            ...projectFields(),
            ...clientFields()
          ]},
          { type: "text", number: "04", title: "Project Objective", fields: [
            F.area("objective", "Objective", { wide: true })
          ]},
          { type: "text", number: "05", title: "Current Process & Business Problem", fields: [
            F.area("currentProcess", "Current Process", { wide: true }),
            F.area("businessProblem", "Business Problem", { wide: true })
          ]},
          { type: "text", number: "06", title: "Pain Points", fields: [
            F.area("painPoints", "Pain Points (one per line)", { wide: true })
          ]},
          { type: "text", number: "07", title: "Desired Outcome", fields: [
            F.area("desiredOutcome", "Desired Outcome", { wide: true })
          ]},
          { type: "text", number: "08", title: "Constraints & Assumptions", fields: [
            F.area("constraints", "Constraints", { wide: true }),
            F.area("assumptions", "Assumptions", { wide: true })
          ]},
          { type: "text", number: "09", title: "Budget & Timeline", fields: [
            F.text("budgetRange", "Indicative Budget"),
            F.text("timelineExpectation", "Indicative Timeline"),
            F.area("successCriteria", "Success Criteria", { wide: true })
          ]},
          { type: "text", number: "10", title: "Open Questions", fields: [
            F.area("openQuestions", "Open Questions (one per line)", { wide: true })
          ]},
          { type: "text", number: "11", title: "Next Steps", fields: [
            F.area("nextSteps", "Next Steps", { wide: true })
          ]}
        ]
      },
  
      proposal: {
        label: "Project Proposal",
        code: "PRP",
        title: "Project Proposal",
        subtitle: "Recommended Solution & Investment",
        description: "The commercial recommendation sent before an SOW is agreed.",
        statuses: ["Draft", "For Review", "Sent", "Accepted", "Declined"],
        sections: [
          { type: "meta", number: "01", title: "Proposal Details", fields: [
            F.text("documentId", "Proposal ID", { readonly: true }),
            F.sel("status", "Status", ["Draft","For Review","Sent","Accepted","Declined"]),
            F.date("date", "Date Issued"),
            F.date("validUntil", "Valid Until")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            ...clientFields(),
            F.text("preparedBy", "Prepared By")
          ]},
          { type: "text", number: "04", title: "Executive Summary", fields: [
            F.area("executiveSummary", "Executive Summary", { wide: true })
          ]},
          { type: "text", number: "05", title: "Our Understanding", fields: [
            F.area("understanding", "Understanding", { wide: true })
          ]},
          { type: "text", number: "06", title: "Proposed Solution", fields: [
            F.area("proposedSolution", "Solution", { wide: true })
          ]},
          { type: "text", number: "07", title: "Approach & Methodology", fields: [
            F.area("approach", "Approach", { wide: true })
          ]},
          { type: "table", number: "08", title: "Delivery Phases", table: "phases", columns: [
            { key: "phase", label: "Phase", type: "text", width: "1.2fr" },
            { key: "description", label: "Description", type: "text", width: "2.4fr" },
            { key: "duration", label: "Duration", type: "text", width: "0.9fr" }
          ]},
          { type: "text", number: "09", title: "Investment Summary", fields: [
            F.money("investmentAmount", "Indicative Investment"),
            F.text("investmentCurrency", "Currency"),
            F.area("investmentNotes", "Investment Notes", { wide: true }),
            F.area("paymentStructure", "Payment Structure", { wide: true })
          ]},
          { type: "text", number: "10", title: "Assumptions & Exclusions", fields: [
            F.area("assumptions", "Assumptions", { wide: true }),
            F.area("exclusions", "Exclusions", { wide: true })
          ]},
          { type: "text", number: "11", title: "Why River", fields: [
            F.area("whyRiver", "Why River", { wide: true })
          ]},
          { type: "text", number: "12", title: "Acceptance", fields: [
            F.area("acceptanceNote", "Acceptance Note", { wide: true }),
            F.text("acceptanceDate", "Acceptance Date")
          ]},
          { type: "signatures" }
        ]
      },
  
      sow: {
        label: "Project Scope / SOW",
        code: "SOW",
        title: "Statement of Work",
        subtitle: "Agreed Project Scope",
        description: "The single source of truth for what River has agreed to build.",
        statuses: ["Draft", "For Review", "Approved", "Superseded", "Completed"],
        sections: [
          { type: "meta", number: "01", title: "Document Details", fields: [
            F.text("documentId", "Document ID", { readonly: true }),
            F.text("version", "Version"),
            F.sel("status", "Status", ["Draft","For Review","Approved","Superseded","Completed"]),
            F.date("effectiveDate", "Effective Date")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            ...clientFields(),
            F.date("startDate", "Project Start Date"),
            F.date("expectedCompletion", "Expected Completion")
          ]},
          { type: "text", number: "04", title: "Project Objective", fields: [
            F.area("objective", "Objective", { wide: true })
          ]},
          { type: "text", number: "05", title: "Business Problem & Desired Outcome", fields: [
            F.area("businessProblem", "Business Problem", { wide: true }),
            F.area("desiredOutcome", "Desired Outcome", { wide: true })
          ]},
          { type: "text", number: "06", title: "Scope — Included", fields: [
            F.area("scopeIncluded", "Included in Scope (grouped by area)", { wide: true })
          ]},
          { type: "text", number: "07", title: "Scope — Excluded", fields: [
            F.area("outOfScope", "Out of Scope", { wide: true })
          ]},
          { type: "table", number: "08", title: "Scope Matrix", table: "scopeMatrix", columns: [
            { key: "area", label: "Area", type: "text", width: "1.1fr" },
            { key: "feature", label: "Feature", type: "text", width: "1.8fr" },
            { key: "included", label: "Included", type: "select", width: "0.7fr",
              options: ["Included", "Not Included", "Partial"] },
            { key: "notes", label: "Notes", type: "text", width: "1.6fr" }
          ]},
          { type: "table", number: "09", title: "Deliverables", table: "deliverables", columns: [
            { key: "item", label: "Deliverable", type: "text", width: "2fr" },
            { key: "category", label: "Category", type: "text", width: "1fr" },
            { key: "notes", label: "Notes", type: "text", width: "1.6fr" }
          ]},
          { type: "fields", number: "10", title: "Users, Departments & Environment", fields: [
            F.text("userCount", "Initial User Count"),
            F.text("departmentCount", "Departments"),
            F.text("locationCount", "Locations"),
            F.text("environment", "Environment")
          ]},
          { type: "table", number: "11", title: "Functional Requirements", table: "requirements", columns: [
            { key: "id", label: "ID", type: "text", width: "0.6fr" },
            { key: "requirement", label: "Requirement", type: "text", width: "2fr" },
            { key: "criteria", label: "Acceptance Criteria", type: "text", width: "2fr" }
          ]},
          { type: "table", number: "12", title: "Non-Functional Requirements", table: "nonFunctional", columns: [
            { key: "category", label: "Category", type: "text", width: "1fr" },
            { key: "detail", label: "Detail", type: "text", width: "2.6fr" }
          ]},
          { type: "table", number: "13", title: "Integrations", table: "integrations", columns: [
            { key: "name", label: "Integration", type: "text", width: "1.2fr" },
            { key: "status", label: "Status", type: "select", width: "0.9fr",
              options: ["Included", "Not Included", "Partial"] },
            { key: "scope", label: "Scope", type: "text", width: "2fr" }
          ]},
          { type: "text", number: "14", title: "Client Responsibilities", fields: [
            F.area("clientResponsibilities", "Client Responsibilities", { wide: true })
          ]},
          { type: "text", number: "15", title: "River Responsibilities", fields: [
            F.area("riverResponsibilities", "River Responsibilities", { wide: true })
          ]},
          { type: "table", number: "16", title: "Timeline & Milestones", table: "timeline", columns: [
            { key: "milestone", label: "Milestone", type: "text", width: "0.8fr" },
            { key: "deliverable", label: "Deliverable", type: "text", width: "2fr" },
            { key: "target", label: "Target", type: "text", width: "1fr" }
          ]},
          { type: "text", number: "17", title: "Acceptance Criteria", fields: [
            F.area("acceptanceCriteria", "Acceptance Criteria", { wide: true })
          ]},
          { type: "text", number: "18", title: "Commercial Reference", fields: [
            F.money("projectValue", "Project Value"),
            F.text("commercialReference", "Quotation / Invoice Reference"),
            F.area("paymentTerms", "Payment Terms", { wide: true })
          ]},
          { type: "text", number: "19", title: "Change Control", fields: [
            F.area("changeControl", "Change Control", { wide: true })
          ]},
          { type: "text", number: "20", title: "Ownership & Intellectual Property", fields: [
            F.area("ipOwnership", "IP Ownership", { wide: true })
          ]},
          { type: "text", number: "21", title: "Support & Maintenance", fields: [
            F.area("supportTerms", "Support Terms", { wide: true })
          ]},
          { type: "signatures", approvalText: "I/We confirm that the scope described in this document accurately represents the agreed project requirements." }
        ]
      },
  
      quotation: {
        label: "Quotation",
        code: "QTN",
        title: "Quotation",
        subtitle: "Commercial Pricing",
        description: "A formal price quotation for agreed items or services.",
        statuses: ["Draft", "Sent", "Accepted", "Declined", "Expired"],
        currency: true,
        sections: [
          { type: "meta", number: "01", title: "Quotation Details", fields: [
            F.text("documentId", "Quotation Number", { readonly: true }),
            F.sel("status", "Status", ["Draft","Sent","Accepted","Declined","Expired"]),
            F.date("date", "Date Issued"),
            F.date("validUntil", "Valid Until")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            ...clientFields()
          ]},
          { type: "table", number: "04", title: "Quoted Items", table: "items", columns: [
            { key: "description", label: "Description", type: "text", width: "2.4fr" },
            { key: "quantity", label: "Qty", type: "number", width: "0.6fr" },
            { key: "unitPrice", label: "Unit Price", type: "money", width: "1fr" },
            { key: "taxRate", label: "Tax %", type: "number", width: "0.6fr" }
          ], totals: "invoice" },
          { type: "text", number: "05", title: "Notes & Terms", fields: [
            F.money("discount", "Discount", { editorOnly: true }),
            F.area("notes", "Notes", { wide: true }),
            F.area("terms", "Terms", { wide: true })
          ]},
          { type: "signatures" }
        ]
      },
  
      invoice: {
        label: "Electronic Invoice",
        code: "INV",
        title: "Invoice",
        subtitle: "Electronic Invoice",
        description: "The formal request for payment against a commercial milestone or delivered service.",
        statuses: ["Draft","Issued","Paid","Partially Paid","Overdue","Cancelled"],
        currency: true,
        sections: [
          { type: "meta", number: "01", title: "Invoice Details", fields: [
            F.text("documentId", "Invoice Number", { readonly: true }),
            F.sel("status", "Status", ["Draft","Issued","Paid","Partially Paid","Overdue","Cancelled"]),
            F.date("date", "Issue Date"),
            F.date("dueDate", "Due Date")
          ]},
          { type: "parties", number: "02", title: "Bill From / Bill To" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            ...clientFields(),
            F.sel("paymentTerms", "Payment Terms", ["Due on Receipt","Net 7","Net 14","Net 30","Net 60","Custom"])
          ]},
          { type: "table", number: "04", title: "Invoice Items", table: "items", columns: [
            { key: "description", label: "Description", type: "text", width: "2.4fr" },
            { key: "quantity", label: "Qty", type: "number", width: "0.6fr" },
            { key: "unitPrice", label: "Unit Price", type: "money", width: "1fr" },
            { key: "taxRate", label: "Tax %", type: "number", width: "0.6fr" }
          ], totals: "invoice" },
          { type: "fields", number: "05", title: "Payment", fields: [
            F.money("amountPaid", "Amount Paid"),
            F.sel("paymentMethod", "Payment Method", ["Bank Transfer","M-PESA","Card","Cash","Other"]),
            F.text("paymentReference", "Payment Reference"),
            F.area("paymentInstructions", "Payment Instructions", { wide: true })
          ]},
          { type: "text", number: "06", title: "Notes & Terms", fields: [
            F.money("discount", "Discount", { editorOnly: true }),
            F.area("notes", "Notes", { wide: true }),
            F.area("terms", "Terms & Conditions", { wide: true })
          ]}
        ]
      },
  
      receipt: {
        label: "Payment Receipt",
        code: "RCT",
        title: "Payment Receipt",
        subtitle: "Official Payment Acknowledgment",
        description: "Acknowledges payment received against one or more invoices.",
        statuses: ["Issued", "Cancelled"],
        currency: true,
        sections: [
          { type: "meta", number: "01", title: "Receipt Details", fields: [
            F.text("documentId", "Receipt Number", { readonly: true }),
            F.sel("status", "Status", ["Issued","Cancelled"]),
            F.date("date", "Date Received"),
            F.text("receivedBy", "Received By")
          ]},
          { type: "parties", number: "02", title: "Received From" },
          { type: "fields", number: "03", title: "Payment Information", fields: [
            F.text("projectName", "Project Name"),
            F.text("projectRef", "Project Reference"),
            F.text("clientName", "Client / Company Name"),
            F.text("clientContact", "Contact Person"),
            F.sel("paymentMethod", "Payment Method", ["Bank Transfer","M-PESA","Card","Cash","Other"]),
            F.text("paymentReference", "Payment Reference"),
            F.text("bankReference", "Bank / Transaction Reference"),
            F.text("amountWords", "Amount in Words")
          ]},
          { type: "table", number: "04", title: "Payment Allocation", table: "allocations", columns: [
            { key: "invoiceRef", label: "Invoice Ref", type: "text", width: "1.2fr" },
            { key: "invoiceDate", label: "Invoice Date", type: "text", width: "1fr" },
            { key: "amount", label: "Amount", type: "money", width: "1fr" }
          ], totals: "receipt" },
          { type: "text", number: "05", title: "Notes", fields: [
            F.area("notes", "Notes", { wide: true })
          ]},
          { type: "signatures", approvalText: "This receipt confirms that the amount above has been received by River." }
        ]
      },
  
      changeRequest: {
        label: "Change Request",
        code: "CR",
        title: "Change Request",
        subtitle: "Scope Change Control",
        description: "Formal request to change the agreed scope, timeline, cost or other project terms.",
        statuses: ["Submitted", "Under Review", "Approved", "Rejected", "Withdrawn"],
        sections: [
          { type: "meta", number: "01", title: "Change Request Details", fields: [
            F.text("documentId", "CR Number", { readonly: true }),
            F.sel("status", "Status", ["Submitted","Under Review","Approved","Rejected","Withdrawn"]),
            F.date("date", "Date Submitted"),
            F.text("requestedBy", "Requested By")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            F.text("clientName", "Client / Company Name"),
            F.text("sowReference", "Related SOW"),
            F.text("sowVersion", "SOW Version"),
            F.text("decisionBy", "Decision By")
          ]},
          { type: "text", number: "04", title: "Description of Change", fields: [
            F.area("description", "Change Description", { wide: true })
          ]},
          { type: "text", number: "05", title: "Reason for Change", fields: [
            F.area("reason", "Reason", { wide: true })
          ]},
          { type: "table", number: "06", title: "Affected Areas", table: "affected", columns: [
            { key: "area", label: "Area", type: "text", width: "1.2fr" },
            { key: "impact", label: "Impact", type: "text", width: "2.6fr" }
          ]},
          { type: "fields", number: "07", title: "Impact Assessment", fields: [
            F.area("scopeImpact", "Scope Impact", { wide: true }),
            F.area("scheduleImpact", "Schedule Impact", { wide: true }),
            F.area("costImpact", "Cost Impact", { wide: true }),
            F.area("riskImpact", "Risk Impact", { wide: true })
          ]},
          { type: "text", number: "08", title: "Decision", fields: [
            F.sel("decision", "Decision", ["Pending","Approved","Rejected","Deferred"]),
            F.text("decisionDate", "Decision Date"),
            F.area("decisionNotes", "Decision Notes", { wide: true })
          ]},
          { type: "signatures", approvalText: "Both parties confirm the change and its impact described above." }
        ]
      },
  
      uat: {
        label: "UAT / Acceptance Form",
        code: "UAT",
        title: "User Acceptance Testing",
        subtitle: "UAT & Acceptance Record",
        description: "Records testing of deliverables against agreed acceptance criteria.",
        statuses: ["Draft", "In Progress", "Accepted", "Accepted with Notes", "Rejected"],
        sections: [
          { type: "meta", number: "01", title: "UAT Details", fields: [
            F.text("documentId", "UAT Document ID", { readonly: true }),
            F.sel("status", "Status", ["Draft","In Progress","Accepted","Accepted with Notes","Rejected"]),
            F.date("date", "Date"),
            F.text("environment", "Environment")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            F.text("clientName", "Client / Company Name"),
            F.date("testStart", "Test Start"),
            F.date("testEnd", "Test End"),
            F.text("preparedBy", "Prepared By")
          ]},
          { type: "table", number: "04", title: "Test Cases", table: "tests", columns: [
            { key: "id", label: "ID", type: "text", width: "0.6fr" },
            { key: "area", label: "Area", type: "text", width: "1.1fr" },
            { key: "case", label: "Test Case", type: "text", width: "2fr" },
            { key: "result", label: "Result", type: "select", width: "0.9fr",
              options: ["Pass","Fail","Blocked","Not Tested"] },
            { key: "notes", label: "Notes", type: "text", width: "1.4fr" }
          ]},
          { type: "text", number: "05", title: "Summary & Defects", fields: [
            F.area("summary", "Testing Summary", { wide: true }),
            F.area("defectsSummary", "Defects Summary", { wide: true }),
            F.area("outstanding", "Outstanding Items", { wide: true })
          ]},
          { type: "text", number: "06", title: "Acceptance", fields: [
            F.area("acceptanceStatement", "Acceptance Statement", { wide: true })
          ]},
          { type: "signatures", approvalText: "The client confirms that the tested functionality meets the agreed acceptance criteria as recorded above." }
        ]
      },
  
      handover: {
        label: "Project Handover",
        code: "HND",
        title: "Project Handover",
        subtitle: "Deliverables & Transition",
        description: "Formal handover of the agreed deliverables from River to the client.",
        statuses: ["Draft", "For Review", "Signed Off"],
        sections: [
          { type: "meta", number: "01", title: "Handover Details", fields: [
            F.text("documentId", "Handover ID", { readonly: true }),
            F.sel("status", "Status", ["Draft","For Review","Signed Off"]),
            F.date("handoverDate", "Handover Date"),
            F.text("handedBy", "Handed Over By")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            F.text("clientName", "Client / Company Name"),
            F.text("receivedBy", "Received By"),
            F.text("environment", "Production Environment")
          ]},
          { type: "table", number: "04", title: "Deliverables Handed Over", table: "deliverables", columns: [
            { key: "item", label: "Deliverable", type: "text", width: "2.2fr" },
            { key: "category", label: "Category", type: "text", width: "1fr" },
            { key: "location", label: "Location / Access", type: "text", width: "1.4fr" }
          ]},
          { type: "text", number: "05", title: "Access, Credentials & Configuration", fields: [
            F.area("credentialsNote", "Credentials & Access", { wide: true }),
            F.area("configurationNote", "Configuration Notes", { wide: true })
          ]},
          { type: "text", number: "06", title: "Training & Documentation", fields: [
            F.area("trainingNote", "Training Provided", { wide: true }),
            F.area("documentationNote", "Documentation Provided", { wide: true })
          ]},
          { type: "text", number: "07", title: "Warranty & Support", fields: [
            F.area("warrantyNote", "Warranty Period", { wide: true }),
            F.area("supportNote", "Support Arrangement", { wide: true })
          ]},
          { type: "signatures", approvalText: "The client confirms receipt of the deliverables and acknowledges the handover details above." }
        ]
      },
  
      completion: {
        label: "Completion / Sign-off",
        code: "CMP",
        title: "Project Completion",
        subtitle: "Final Acceptance & Sign-off",
        description: "Formal declaration that the agreed project is complete and accepted.",
        statuses: ["Draft", "Pending", "Signed Off"],
        sections: [
          { type: "meta", number: "01", title: "Completion Details", fields: [
            F.text("documentId", "Completion ID", { readonly: true }),
            F.sel("status", "Status", ["Draft","Pending","Signed Off"]),
            F.date("completionDate", "Completion Date"),
            F.date("signOffDate", "Sign-off Date")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            F.text("clientName", "Client / Company Name"),
            F.text("preparedBy", "Prepared By"),
            F.text("approvedBy", "Approved By")
          ]},
          { type: "table", number: "04", title: "Milestone Summary", table: "milestones", columns: [
            { key: "milestone", label: "Milestone", type: "text", width: "0.9fr" },
            { key: "deliverable", label: "Deliverable", type: "text", width: "2fr" },
            { key: "status", label: "Status", type: "select", width: "0.9fr",
              options: ["Complete","Partial","Outstanding"] }
          ]},
          { type: "text", number: "05", title: "Completion Summary", fields: [
            F.area("summary", "Completion Summary", { wide: true }),
            F.area("outstandingItems", "Outstanding Items", { wide: true })
          ]},
          { type: "text", number: "06", title: "Acceptance Statement", fields: [
            F.area("acceptanceStatement", "Acceptance Statement", { wide: true })
          ]},
          { type: "signatures", approvalText: "Both parties confirm that the project has been completed and accepted in accordance with the agreed SOW." }
        ]
      },
  
      support: {
        label: "Support & Maintenance Agreement",
        code: "SUP",
        title: "Support & Maintenance",
        subtitle: "Ongoing Support Agreement",
        description: "Defines ongoing support, maintenance and service levels after delivery.",
        statuses: ["Draft", "Active", "Expired", "Terminated"],
        currency: true,
        sections: [
          { type: "meta", number: "01", title: "Agreement Details", fields: [
            F.text("documentId", "Agreement Number", { readonly: true }),
            F.sel("status", "Status", ["Draft","Active","Expired","Terminated"]),
            F.date("startDate", "Start Date"),
            F.date("endDate", "End Date")
          ]},
          { type: "parties", number: "02", title: "Client & Project" },
          { type: "fields", number: "03", title: "Identification", fields: [
            ...projectFields(),
            F.text("clientName", "Client / Company Name"),
            F.text("term", "Term"),
            F.text("coverageWindow", "Coverage Window")
          ]},
          { type: "table", number: "04", title: "Support Services", table: "services", columns: [
            { key: "service", label: "Service", type: "text", width: "1.6fr" },
            { key: "frequency", label: "Frequency", type: "text", width: "1fr" },
            { key: "detail", label: "Details", type: "text", width: "2.4fr" }
          ]},
          { type: "table", number: "05", title: "Service Levels", table: "sla", columns: [
            { key: "severity", label: "Severity", type: "text", width: "1fr" },
            { key: "responseTime", label: "Response Time", type: "text", width: "1fr" },
            { key: "resolutionTarget", label: "Resolution Target", type: "text", width: "1.4fr" },
            { key: "notes", label: "Notes", type: "text", width: "1.8fr" }
          ]},
          { type: "text", number: "06", title: "Exclusions", fields: [
            F.area("exclusions", "Not Covered", { wide: true })
          ]},
          { type: "text", number: "07", title: "Fees & Payment", fields: [
            F.money("supportFee", "Support Fee"),
            F.text("billingCycle", "Billing Cycle"),
            F.text("paymentTerms", "Payment Terms"),
            F.area("paymentNotes", "Payment Notes", { wide: true })
          ]},
          { type: "signatures", approvalText: "Both parties agree to the support arrangement described in this document." }
        ]
      }
    };
  
    /* ----------------------------------------------------------
       UTILITIES
    ---------------------------------------------------------- */
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? "")
      .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;").replaceAll("'", "&#039;");
    const nl2br = (s) => esc(s).replace(/\n/g, "<br>");

    // 🟩 [UPGRADE] All business-calendar dates are derived from Nairobi/EAT.
    // This prevents UTC/browser-local midnight boundaries from changing the
    // document date, due date, or document-number year.
    const eatDateParts = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());

      return Object.fromEntries(
        parts
          .filter(({ type }) => type !== "literal")
          .map(({ type, value }) => [type, value])
      );
    };

    const today = () => {
      const { year, month, day } = eatDateParts();
      return `${year}-${month}-${day}`;
    };

    const eatYear = () => Number(eatDateParts().year);

    // 🟩 [UPGRADE] Calendar arithmetic is performed from a YYYY-MM-DD value,
    // not from the browser's local Date, so a Nairobi calendar day stays a
    // Nairobi calendar day when adding a due-date interval.
    const addDaysToDate = (dateString, days) => {
      const match = String(dateString || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!match) return today();

      const [, year, month, day] = match.map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      date.setUTCDate(date.getUTCDate() + Number(days || 0));

      return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
    };

    const nowEAT = () => new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE, year: "numeric", month: "short", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    }).format(new Date()) + " " + TIMEZONE_LABEL.split("·")[0].trim();

    const nextSeq = (code) => {
      const key = "river_seq_" + code;
      const n = Number(localStorage.getItem(key) || "0") + 1;
      localStorage.setItem(key, String(n));
      const year = eatYear();
      return `${code}-${year}-${String(n).padStart(4, "0")}`;
    };

    const money = (n, cur) => {
      const v = Number(n) || 0;
      return `${cur || "KES"} ${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };
  
    /* ----------------------------------------------------------
       STATE
    ---------------------------------------------------------- */
    let currentType = "invoice";
    let state = { fields: {}, tables: {} };
  
    const storageKey = (type) => "river_doc_" + type;
  
    function blankState(type) {
      const doc = DOCS[type];
      const fields = {};
      doc.sections.forEach(sec => {
        (sec.fields || []).forEach(f => {
          if (f.key === "documentId") fields[f.key] = nextSeq(doc.code);
          else if (f.key === "status") fields[f.key] = doc.statuses?.[0] || "";
          else if (f.key === "date" || f.key === "issueDate") fields[f.key] = today();
          else if (f.key === "dueDate") {
            fields[f.key] = addDaysToDate(today(), 14);
          } else if (f.key === "currency") fields[f.key] = "KES";
          else if (f.key === "preparedBy") fields[f.key] = ISSUER.shortName;
          else if (f.key === "version") fields[f.key] = "v1.0";
          else fields[f.key] = "";
        });
      });
      const tables = {};
      doc.sections.forEach(sec => {
        if (sec.table) tables[sec.table] = [blankRow(sec)];
      });
      return { fields, tables };
    }
  
    function blankRow(sec) {
      const row = {};
      sec.columns.forEach(c => {
        if (c.type === "number" || c.type === "money") row[c.key] = c.key === "quantity" ? 1 : 0;
        else if (c.type === "select") row[c.key] = c.options ? c.options[0] : "";
        else row[c.key] = "";
      });
      return row;
    }
  
    function loadState(type) {
      try {
        const raw = localStorage.getItem(storageKey(type));
        if (raw) {
          const parsed = JSON.parse(raw);
          const blank = blankState(type);
          return {
            fields: { ...blank.fields, ...(parsed.fields || {}) },
            tables: { ...blank.tables, ...(parsed.tables || {}) }
          };
        }
      } catch (e) { /* ignore */ }
      return blankState(type);
    }
  
    function saveState() {
      try { localStorage.setItem(storageKey(currentType), JSON.stringify(state)); } catch (e) {}
    }
  
    /* ----------------------------------------------------------
       EDITOR RENDER
    ---------------------------------------------------------- */
    function renderEditor() {
      const doc = DOCS[currentType];
      const host = $("editor");
      host.innerHTML = "";
  
      doc.sections.forEach((sec, i) => {
        if (sec.type === "meta") host.appendChild(metaCard(sec, i));
        else if (sec.type === "parties") host.appendChild(partiesCard(sec, i));
        else if (sec.type === "fields") host.appendChild(fieldsCard(sec, i));
        else if (sec.type === "text") host.appendChild(textCard(sec, i));
        else if (sec.type === "table") host.appendChild(tableCard(sec, i));
        else if (sec.type === "signatures") host.appendChild(signaturesCard(sec, i));
      });
  
      $("previewType").textContent = doc.code;
      document.body.dataset.type = currentType;
    }
  
    const numLabel = (i) => String(i + 1).padStart(2, "0");
  
    function cardShell(sec, i, bodyHTML) {
      const card = document.createElement("section");
      card.className = "studio-card";
      card.innerHTML = `
        <div class="studio-card-heading">
          <div>
            <span class="studio-num">${numLabel(i)}</span>
            <h2>${esc(sec.title || "Section")}</h2>
          </div>
          ${sec.table ? `<button type="button" class="studio-add" data-add="${sec.table}">+ Add Row</button>` : ""}
        </div>
        ${bodyHTML}
      `;
      return card;
    }
  
    function fieldInput(f) {
      const val = state.fields[f.key] ?? "";
      const id = "f_" + f.key;
      const wide = f.wide ? " wide" : "";
      if (f.type === "area") {
        return `<div class="studio-field${wide}">
          <label for="${id}">${esc(f.label)}</label>
          <textarea id="${id}" rows="3" data-field="${esc(f.key)}" ${f.readonly ? "readonly" : ""}>${esc(val)}</textarea>
        </div>`;
      }
      if (f.type === "select") {
        const opts = f.options.map(o => `<option ${o === val ? "selected" : ""}>${esc(o)}</option>`).join("");
        return `<div class="studio-field${wide}">
          <label for="${id}">${esc(f.label)}</label>
          <select id="${id}" data-field="${esc(f.key)}">${opts}</select>
        </div>`;
      }
      const typeAttr = f.type === "date" ? "date" : f.type === "money" ? "number" : f.type === "number" ? "number" : "text";
      const step = (f.type === "money" || f.type === "number") ? ' step="0.01"' : "";
      return `<div class="studio-field${wide}">
        <label for="${id}">${esc(f.label)}</label>
        <input id="${id}" type="${typeAttr}"${step} data-field="${esc(f.key)}" value="${esc(val)}" ${f.readonly ? "readonly" : ""}>
      </div>`;
    }
  
    function metaCard(sec, i) {
      const body = `<div class="studio-grid">${sec.fields.map(fieldInput).join("")}</div>`;
      return cardShell(sec, i, body);
    }
  
    function fieldsCard(sec, i) {
      const body = `<div class="studio-grid">${sec.fields.map(fieldInput).join("")}</div>`;
      return cardShell(sec, i, body);
    }
  
    function textCard(sec, i) {
      const body = `<div class="studio-grid">${sec.fields.map(fieldInput).join("")}</div>`;
      return cardShell(sec, i, body);
    }
  
    function partiesCard(sec, i) {
      const body = `
        <div class="studio-grid">
          <div class="studio-field"><label>From (River)</label>
            <input type="text" readonly value="${esc(ISSUER.name)}">
          </div>
          <div class="studio-field"><label>Client</label>
            <input type="text" data-field="clientName" value="${esc(state.fields.clientName || "")}" placeholder="Client company">
          </div>
        </div>
        <p class="studio-hint">River details are shared across all documents and controlled by the issuer block in the script. Client details feed the "Bill To" / "Prepared For" panel in the preview.</p>
      `;
      return cardShell(sec, i, body);
    }
  
    function tableCard(sec, i) {
      const cols = sec.columns;
      const rows = state.tables[sec.table] || [];
      const headerHTML = cols.map(c => `<span>${esc(c.label)}</span>`).join("") + `<span>&nbsp;</span>`;
      const rowsHTML = rows.map((row, rIdx) => {
        const tds = cols.map(c => {
          const val = row[c.key] ?? "";
          if (c.type === "select") {
            const opts = c.options.map(o => `<option ${o === val ? "selected" : ""}>${esc(o)}</option>`).join("");
            return `<select data-table="${sec.table}" data-row="${rIdx}" data-col="${esc(c.key)}">${opts}</select>`;
          }
          if (c.type === "area") {
            return `<textarea data-table="${sec.table}" data-row="${rIdx}" data-col="${esc(c.key)}" rows="2">${esc(val)}</textarea>`;
          }
          const typeAttr = c.type === "number" || c.type === "money" ? "number" : "text";
          const step = typeAttr === "number" ? ' step="0.01"' : "";
          return `<input type="${typeAttr}"${step} data-table="${sec.table}" data-row="${rIdx}" data-col="${esc(c.key)}" value="${esc(val)}">`;
        }).join("");
        return `<div class="studio-table-row" style="grid-template-columns: ${cols.map(c => c.width || "1fr").join(" ")} 32px;">
          ${tds}
          <button type="button" class="studio-remove" data-remove-table="${sec.table}" data-remove-row="${rIdx}" aria-label="Remove">×</button>
        </div>`;
      }).join("") || `<p class="studio-hint">No rows yet. Use "+ Add Row".</p>`;
  
      const body = `
        <div class="studio-table-scroll">
          <div class="studio-table-header" style="grid-template-columns: ${cols.map(c => c.width || "1fr").join(" ")} 32px;">
            ${headerHTML}
          </div>
          ${rowsHTML}
        </div>
      `;
      return cardShell(sec, i, body);
    }
  
    function signaturesCard(sec, i) {
      const body = `
        <div class="studio-grid">
          <div class="studio-field"><label>River Signatory Name</label>
            <input type="text" data-field="riverSignatory" value="${esc(state.fields.riverSignatory || "")}">
          </div>
          <div class="studio-field"><label>River Signatory Position</label>
            <input type="text" data-field="riverSignatoryPosition" value="${esc(state.fields.riverSignatoryPosition || "")}">
          </div>
          <div class="studio-field"><label>Client Signatory Name</label>
            <input type="text" data-field="clientSignatory" value="${esc(state.fields.clientSignatory || "")}">
          </div>
          <div class="studio-field"><label>Client Signatory Position</label>
            <input type="text" data-field="clientSignatoryPosition" value="${esc(state.fields.clientSignatoryPosition || "")}">
          </div>
          <div class="studio-field wide"><label>Approval Text</label>
            <textarea rows="2" data-field="approvalText">${esc(state.fields.approvalText || sec.approvalText || "")}</textarea>
          </div>
        </div>
      `;
      return cardShell(sec, i, body);
    }
  
    /* ----------------------------------------------------------
       CALCULATIONS
    ---------------------------------------------------------- */
    function computeTotals(tableKey, mode) {
      const rows = state.tables[tableKey] || [];
      let subtotal = 0, tax = 0;
      rows.forEach(r => {
        const qty = Number(r.quantity) || 0;
        const price = Number(r.unitPrice) || 0;
        const rate = Number(r.taxRate) || 0;
        const line = qty * price;
        subtotal += line;
        tax += line * (rate / 100);
      });
      if (mode === "receipt") {
        const total = rows.reduce((s, r) => s + (Number(r.amount) || 0), 0);
        return { subtotal: total, tax: 0, total, paid: total, balance: 0 };
      }
      const paid = Number(state.fields.amountPaid) || 0;
      const discount = Number(state.fields.discount) || 0;
      const taxable = Math.max(0, subtotal - discount);
      const ratio = subtotal > 0 ? tax / subtotal : 0;
      const adjTax = taxable * ratio;
      const total = taxable + adjTax;
      return { subtotal, discount, tax: adjTax, total, paid, balance: Math.max(0, total - paid) };
    }
  
    /* ----------------------------------------------------------
       PREVIEW RENDER
    ---------------------------------------------------------- */
    function renderPreview() {
      const doc = DOCS[currentType];
      const host = $("documentPreview");
  
      const statusRaw = state.fields.status || doc.statuses?.[0] || "";
      const statusSlug = statusRaw.toLowerCase().replace(/\s+/g, "-");
  
      const metaFields = (doc.sections.find(s => s.type === "meta")?.fields || []).map(f => ({
        label: f.label, value: state.fields[f.key] || "—", isStatus: f.key === "status"
      }));
  
      const client = {
        name: state.fields.clientName || "Client",
        contact: state.fields.clientContact || "",
        email: state.fields.clientEmail || "",
        phone: state.fields.clientPhone || "",
        address: state.fields.clientAddress || "",
        tax: state.fields.clientTax || ""
      };
  
      let body = "";
      doc.sections.forEach((sec, i) => {
        if (sec.type === "meta" || sec.type === "parties" || sec.type === "signatures") return;
        body += renderPreviewSection(sec, i);
      });
  
      host.innerHTML = `
        <article class="river-doc">
          <header class="river-doc-header">
            <div class="river-doc-brand">
              <div class="river-doc-brand-mark">${esc(ISSUER.initials)}</div>
              <div>
                <div class="river-doc-brand-name">RIVER</div>
                <div class="river-doc-brand-desc">${esc(ISSUER.tagline)}</div>
              </div>
            </div>
            <div class="river-doc-title">
              <span>${esc(doc.subtitle || "Document")}</span>
              <h2>${esc(doc.title)}</h2>
              <small>${esc(state.fields.documentId || "")}</small>
            </div>
          </header>
  
          <section class="river-doc-meta">
            ${metaFields.map(m => `
              <div>
                <span>${esc(m.label)}</span>
                ${m.isStatus
                  ? `<strong class="river-doc-badge" data-status="${esc(statusSlug)}">${esc(m.value || "—")}</strong>`
                  : `<strong>${esc(m.value)}</strong>`}
              </div>
            `).join("")}
          </section>
  
          <section class="river-doc-parties">
            <div>
              <span class="river-doc-label">FROM</span>
              <h3>${esc(ISSUER.name)}</h3>
              <p>${esc(ISSUER.address)}</p>
              <p>${esc(ISSUER.email)}${ISSUER.phone ? " · " + esc(ISSUER.phone) : ""}</p>
              <p>${esc(ISSUER.website)}</p>
              ${ISSUER.taxNumber ? `<p>Tax / Reg: ${esc(ISSUER.taxNumber)}</p>` : ""}
            </div>
            <div>
              <span class="river-doc-label">${esc(previewClientLabel(doc))}</span>
              <h3>${esc(client.name)}</h3>
              ${client.contact ? `<p>${esc(client.contact)}</p>` : ""}
              ${client.address ? `<p>${nl2br(client.address)}</p>` : ""}
              ${(client.email || client.phone) ? `<p>${esc([client.email, client.phone].filter(Boolean).join(" · "))}</p>` : ""}
              ${client.tax ? `<p>Tax / Reg: ${esc(client.tax)}</p>` : ""}
            </div>
          </section>
  
          ${body}
  
          ${doc.sections.some(s => s.type === "signatures") ? renderSignatures() : ""}
  
          <footer class="river-doc-footer">
            <div>
              <strong>${esc(ISSUER.name)}</strong>
              <span>${esc(ISSUER.footerNote)}</span>
              <span>${esc(ISSUER.email)}${ISSUER.phone ? " · " + esc(ISSUER.phone) : ""}</span>
            </div>
            <div class="river-doc-footer-time">
              <span>ISSUED</span>
              <strong>${esc(nowEAT())}</strong>
              <small>${esc(TIMEZONE)} · ${esc(TIMEZONE_LABEL)}</small>
            </div>
          </footer>
        </article>
      `;
    }
  
    function previewClientLabel(doc) {
      return doc.code === "INV" ? "BILL TO" : "PREPARED FOR";
    }
  
    function renderPreviewSection(sec, i) {
      if (sec.type === "fields" || sec.type === "text") {
        const defs = sec.fields.filter(f => state.fields[f.key]).map(f => {
          const raw = state.fields[f.key];
          return `<div><span>${esc(f.label)}</span><strong>${nl2br(raw)}</strong></div>`;
        }).join("");
        const isEmpty = !defs;
        return `
          <section class="river-doc-section">
            ${sectionHead(sec, i)}
            <div class="river-doc-body">
              ${isEmpty ? `<p class="river-doc-empty">No information provided.</p>` :
                (sec.fields.some(f => f.type === "area") && sec.fields.filter(f => f.type === "area").length === 1
                  ? renderSingleArea(sec)
                  : `<div class="river-doc-defs">${defs}</div>`)}
            </div>
          </section>
        `;
      }
  
      if (sec.type === "table") {
        return `
          <section class="river-doc-section">
            ${sectionHead(sec, i)}
            ${renderPreviewTable(sec)}
            ${sec.totals ? renderTotalsBlock(sec) : ""}
          </section>
        `;
      }
  
      return "";
    }
  
    function sectionHead(sec, i) {
      return `<div class="river-doc-section-head">
        <em>${numLabel(i)}</em>
        <h3>${esc(sec.title || "")}</h3>
      </div>`;
    }
  
    function renderSingleArea(sec) {
      const areas = sec.fields.filter(f => f.type === "area" && state.fields[f.key]);
      if (areas.length === 1) {
        return `<p>${nl2br(state.fields[areas[0].key])}</p>`;
      }
      return `<div class="river-doc-defs">${sec.fields.filter(f => state.fields[f.key]).map(f =>
        `<div><span>${esc(f.label)}</span><strong>${nl2br(state.fields[f.key])}</strong></div>`
      ).join("")}</div>`;
    }
  
    function renderPreviewTable(sec) {
      const rows = state.tables[sec.table] || [];
      if (!rows.length) return `<p class="river-doc-empty">No rows.</p>`;
      const cols = sec.columns;
      const head = cols.map(c => `<th data-align="${["number","money","select"].includes(c.type) ? "right" : "left"}">${esc(c.label)}</th>`).join("");
      const body = rows.map(r => {
        const tds = cols.map(c => {
          const v = r[c.key];
          if (c.key === "included" || c.key === "status" || c.key === "result") {
            const isYes = /included|complete|pass|accepted/i.test(v);
            const isNo = /not included|outstanding|fail|rejected/i.test(v);
            return `<td data-align="center"><span class="${isYes ? "river-doc-yes" : isNo ? "river-doc-no" : ""}">${esc(v || "—")}</span></td>`;
          }
          if (c.type === "money") return `<td>${esc(money(v, state.fields.currency || "KES"))}</td>`;
          if (c.type === "number") return `<td>${esc(v)}</td>`;
          return `<td>${nl2br(v) || "—"}</td>`;
        }).join("");
        return `<tr>${tds}</tr>`;
      }).join("");
      return `<div class="river-doc-table-wrap"><table class="river-doc-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    }
  
    function renderTotalsBlock(sec) {
      const t = computeTotals(sec.table, sec.totals);
      const cur = state.fields.currency || "KES";
      const isReceipt = sec.totals === "receipt";
  
      const paymentInfo = !isReceipt ? `
        <div class="river-doc-payment">
          ${state.fields.paymentTerms ? `<span>PAYMENT TERMS</span><strong>${esc(state.fields.paymentTerms)}</strong>` : ""}
          ${state.fields.paymentMethod ? `<span>PAYMENT METHOD</span><strong>${esc(state.fields.paymentMethod)}</strong>` : ""}
          ${state.fields.paymentReference ? `<span>PAYMENT REFERENCE</span><strong>${esc(state.fields.paymentReference)}</strong>` : ""}
        </div>
      ` : `<div class="river-doc-payment">
          ${state.fields.paymentMethod ? `<span>PAYMENT METHOD</span><strong>${esc(state.fields.paymentMethod)}</strong>` : ""}
          ${state.fields.paymentReference ? `<span>REFERENCE</span><strong>${esc(state.fields.paymentReference)}</strong>` : ""}
          ${state.fields.amountWords ? `<span>AMOUNT IN WORDS</span><strong>${esc(state.fields.amountWords)}</strong>` : ""}
        </div>`;
  
      const totalsHTML = isReceipt ? `
        <div class="river-doc-totals">
          <div class="grand"><span>TOTAL RECEIVED</span><strong>${esc(money(t.total, cur))}</strong></div>
        </div>
      ` : `
        <div class="river-doc-totals">
          <div><span>SUBTOTAL</span><strong>${esc(money(t.subtotal, cur))}</strong></div>
          <div><span>DISCOUNT</span><strong>${esc(money(t.discount, cur))}</strong></div>
          <div><span>TAX</span><strong>${esc(money(t.tax, cur))}</strong></div>
          <div class="grand"><span>TOTAL</span><strong>${esc(money(t.total, cur))}</strong></div>
          <div><span>PAID</span><strong>${esc(money(t.paid, cur))}</strong></div>
          <div class="balance"><span>BALANCE DUE</span><strong>${esc(money(t.balance, cur))}</strong></div>
        </div>
      `;
  
      return `<div class="river-doc-total-section">${paymentInfo}${totalsHTML}</div>`;
    }
  
    function renderSignatures() {
      const approvalText = state.fields.approvalText || "Both parties confirm the information in this document is accurate and agreed.";
      const riverName = state.fields.riverSignatory || "";
      const riverPos = state.fields.riverSignatoryPosition || "";
      const clientName = state.fields.clientSignatory || "";
      const clientPos = state.fields.clientSignatoryPosition || "";
      return `
        <section class="river-doc-signatures">
          <div class="river-doc-signature">
            <span>RIVER — SIGNED</span>
            <strong>${esc(riverName || "________________________")}</strong>
            <div class="river-doc-sig-line"><small>Signature</small></div>
            <p>${esc(riverPos || "Position")} · Date: __________</p>
          </div>
          <div class="river-doc-signature">
            <span>CLIENT — SIGNED</span>
            <strong>${esc(clientName || "________________________")}</strong>
            <div class="river-doc-sig-line"><small>Signature</small></div>
            <p>${esc(clientPos || "Position")} · Date: __________</p>
            <p style="margin-top:12px;opacity:0.7;">${esc(approvalText)}</p>
          </div>
        </section>
      `;
    }
  
    /* ----------------------------------------------------------
       EVENT BINDING
    ---------------------------------------------------------- */
    function bindEditorEvents() {
      const host = $("editor");
  
      host.addEventListener("input", (e) => {
        const t = e.target;
        if (t.dataset.field) {
          state.fields[t.dataset.field] = t.value;
          saveState();
          renderPreview();
        } else if (t.dataset.table) {
          const { table, row, col } = t.dataset;
          if (!state.tables[table]) state.tables[table] = [];
          if (!state.tables[table][row]) state.tables[table][row] = {};
          state.tables[table][row][col] = t.value;
          saveState();
          renderPreview();
        }
      });
  
      host.addEventListener("change", (e) => {
        const t = e.target;
        if (t.dataset.field) {
          state.fields[t.dataset.field] = t.value;
          saveState();
          renderPreview();
        } else if (t.dataset.table) {
          const { table, row, col } = t.dataset;
          if (!state.tables[table]) state.tables[table] = [];
          if (!state.tables[table][row]) state.tables[table][row] = {};
          state.tables[table][row][col] = t.value;
          saveState();
          renderPreview();
        }
      });
  
      host.addEventListener("click", (e) => {
        const addBtn = e.target.closest("[data-add]");
        if (addBtn) {
          const tableKey = addBtn.dataset.add;
          const doc = DOCS[currentType];
          const sec = doc.sections.find(s => s.table === tableKey);
          if (!state.tables[tableKey]) state.tables[tableKey] = [];
          state.tables[tableKey].push(blankRow(sec));
          saveState();
          renderEditor();
          renderPreview();
          return;
        }
  
        const removeBtn = e.target.closest("[data-remove-table]");
        if (removeBtn) {
          const tableKey = removeBtn.dataset.removeTable;
          const rowIdx = Number(removeBtn.dataset.removeRow);
          if (state.tables[tableKey]) {
            state.tables[tableKey].splice(rowIdx, 1);
            saveState();
            renderEditor();
            renderPreview();
          }
        }
      });
    }
  
    /* ----------------------------------------------------------
       DOCUMENT TYPE SWITCH
    ---------------------------------------------------------- */
    function switchType(type) {
      if (!DOCS[type]) return;
      currentType = type;
      state = loadState(type);
      $("docTypeSelect").value = type;
      renderEditor();
      renderPreview();
    }
  
    function populateSelect() {
      const sel = $("docTypeSelect");
      sel.innerHTML = Object.entries(DOCS).map(([k, d]) =>
        `<option value="${k}">${d.code} · ${d.label}</option>`
      ).join("");
      sel.value = currentType;
      sel.addEventListener("change", (e) => switchType(e.target.value));
    }
  
    /* ----------------------------------------------------------
       DOWNLOAD FUNCTIONS
    ---------------------------------------------------------- */



    // 🟩 [UPGRADE] Downloaded HTML uses the actual River PNG logo as its favicon.
    // The PNG is converted to a self-contained data URI so the downloaded
    // document remains portable and does not depend on a website path.
    const FAVICON_ASSET_PATH = "assets/Media/riverWebsiteLogos/r logo.png";
    let faviconDataUriPromise = null;

    const getFaviconDataURI = () => {
      if (faviconDataUriPromise) return faviconDataUriPromise;

      faviconDataUriPromise = fetch(FAVICON_ASSET_PATH, { cache: "force-cache" })
        .then(response => {
          if (!response.ok) {
            throw new Error(`Favicon request failed: ${response.status}`);
          }
          return response.blob();
        })
        .then(blob => new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => {
            const value = String(reader.result || "");
            resolve(value.startsWith("data:image/png;base64,") ? value : "");
          };

          reader.onerror = () => {
            reject(reader.error || new Error("Unable to read favicon asset."));
          };

          reader.readAsDataURL(blob);
        }))
        .catch(() => "");

      return faviconDataUriPromise;
    };


    const STANDALONE_CSS = `
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; background: #eef0f4; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #101010; }
      .toolbar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: center; gap: 10px; padding: 12px; background: #0b0c12; color: #fff; }
      .toolbar button { appearance: none; border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #fff; padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 700; cursor: pointer; }
      .toolbar button:hover { background: rgba(255,255,255,0.08); }
      .toolbar button.primary { background: #6d7cff; border-color: transparent; color: #06070d; }
      .sheet { max-width: 820px; margin: 24px auto; background: #fff; box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
      ${extractDocumentCSS()}
      @media print {
        @page { size: A4; margin: 0; }
        html, body { width: 210mm; background: #fff; }
        .toolbar { display: none; }
        .sheet { max-width: none; margin: 0; box-shadow: none; width: 210mm; }
      }
    `;
  
    function extractDocumentCSS() {
      let css = "";
      for (const sheet of document.styleSheets) {
        try {
          for (const rule of sheet.cssRules) {
            const text = rule.cssText;
            if (text.startsWith(".river-doc")) css += text + "\n";
          }
        } catch (e) { /* skip cross-origin */ }
      }
      return css;
    }
  
    function buildStandaloneHTML(faviconDataURI = "") {
      const doc = DOCS[currentType];
      const preview = $("documentPreview").innerHTML;
      const title = `River - ${doc.code} · ${doc.label}`;
      const faviconLink = faviconDataURI
        ? `<link rel="icon" type="image/png" href="${esc(faviconDataURI)}">`
        : "";

      return `<!doctype html>
  <html lang="en">
  <head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- 🟩 [UPGRADE] Actual River PNG favicon, embedded only when available -->
  ${faviconLink}

  <!-- 🟩 [UPGRADE] Browser/theme color for the standalone document -->
  <meta name="theme-color" content="#0b0c12">

  <title>${esc(title)}</title>

  <style>${STANDALONE_CSS}</style>
  </head>
  <body>
    <div class="toolbar">
      <button onclick="window.print()" class="primary">Print / Save as PDF</button>
    </div>
    <div class="sheet">
      ${preview}
    </div>
  </body>
  </html>`;
    }
  
    function downloadBlob(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
  

    // 🟩 [UPGRADE] HTML export remains completely self-contained:
    // document markup + extracted document CSS + embedded favicon.
    // 🟩 [UPGRADE] River-branded download filename prefix.
    // Keeps every exported document clearly identifiable as a River document.
    const DOWNLOAD_PREFIX = "RIVER";

    // 🟩 [UPGRADE] Build a consistent filename for all exported documents.
    function buildDownloadFilename(id, extension) {
      const safeId = String(id || "DOCUMENT")
        .trim()
        .replace(/[\\/:*?"<>|]+/g, "-");

      return `${DOWNLOAD_PREFIX}_${safeId}.${extension}`;
    }

    // 🟩 [UPGRADE] HTML export remains completely self-contained:
    // document markup + extracted document CSS + optional embedded PNG favicon.
    // Favicon failure is non-fatal: the document still downloads normally.
    async function downloadHTML() {
      const doc = DOCS[currentType];
      const id = state.fields.documentId || doc.code;
      const faviconDataURI = await getFaviconDataURI();


      downloadBlob(
        buildDownloadFilename(id, "html"),
        buildStandaloneHTML(faviconDataURI),
        "text/html"
      );
    }

    // 🟩 [UPGRADE] JSON export uses the same River-branded filename convention.
    function downloadJSON() {
      const doc = DOCS[currentType];
      const id = state.fields.documentId || doc.code;

      const payload = {
        documentType: currentType,
        documentTypeLabel: doc.label,
        issuer: ISSUER,
        timezone: TIMEZONE,
        timezoneLabel: TIMEZONE_LABEL,
        fields: state.fields,
        tables: state.tables,
        exportedAtUTC: new Date().toISOString(),
        exportedAtEAT: nowEAT()
      };

      downloadBlob(
        buildDownloadFilename(id, "json"),
        JSON.stringify(payload, null, 2),
        "application/json"
      );
    }
  
    /* ----------------------------------------------------------
       INIT
    ---------------------------------------------------------- */
    function init() {
      populateSelect();
      bindEditorEvents();
      switchType("invoice");
  
      $("downloadHtmlBtn").addEventListener("click", downloadHTML);
      $("downloadJsonBtn").addEventListener("click", downloadJSON);
      $("printBtn").addEventListener("click", () => window.print());
    }
  
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  
  })();