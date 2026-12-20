/**
 * ============================================================================
 * SHOP CONFIGURATION FILE
 * ============================================================================
 * Edit the values below to customize your shop name, WhatsApp number,
 * shop hours, address, and services. Save this file and refresh the website.
 */

window.SHOP_CONFIG = {
  // Replace "Online Service Shop" with your actual shop name anytime
  shopName: "Online Service Shop",
  tagline: "Trusted Digital Seva, Exam Applications & Xerox Center in Tamil Nadu",
  locationBadge: "Serving Customers Across Tamil Nadu",

  // WhatsApp contact details
  // whatsappNumber: digits only with country code (no + or spaces), used for wa.me links
  whatsappNumber: "919360540752",
  whatsappDisplay: "+91 93605 40752",

  // Editable shop hours (add, edit, or remove rows as needed)
  shopHours: [
    { days: "Monday – Saturday", time: "9:00 AM – 8:30 PM (Placeholder)" },
    { days: "Sunday", time: "10:00 AM – 2:00 PM (Placeholder)" }
  ],

  // Editable shop address / landmark placeholder
  address: "Shop No. 12, Main Road, Near Bus Stand, Tamil Nadu – 600001 (Placeholder Address)",
  serviceNote: "Walk-in & WhatsApp support available. Documents are handled securely and confidentially.",

  // Xerox upload limits and accepted types
  xeroxSettings: {
    maxFileSizeMB: 15,
    acceptedMimeTypes: [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp"
    ],
    acceptedExtensions: [".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp"]
  },

  /**
   * SERVICE CATEGORIES
   * To add a new service in "Other Online Services" (or any category),
   * copy one of the item objects inside `items: [ ... ]` and update its fields.
   */
  serviceCategories: [
    {
      id: "pan-card",
      title: "PAN Card Services",
      badge: "Identity & Tax",
      summary: "Quick and accurate assistance for new PAN card applications and corrections.",
      items: [
        {
          id: "new-pan",
          title: "New PAN Card Application",
          description: "Apply for a fresh individual PAN card (Form 49A) with proper document verification and acknowledgement tracking.",
          requirements: [
            "Aadhaar Card (linked mobile number helpful for e-KYC)",
            "2 recent passport-size photographs",
            "Active mobile number & email ID"
          ],
          whatsappText: "Hello! I would like to enquire about a New PAN Card Application."
        },
        {
          id: "pan-correction",
          title: "PAN Name Correction or Change",
          description: "Update or correct spelling mistakes, name changes after marriage, date of birth, or photo/signature on your existing PAN card.",
          requirements: [
            "Existing PAN Card copy or PAN number",
            "Aadhaar Card with updated details",
            "Supporting proof (Gazette / Marriage certificate if applicable)"
          ],
          whatsappText: "Hello! I would like to enquire about PAN Card Name Correction / Change."
        }
      ]
    },
    {
      id: "voter-id",
      title: "Voter ID Services",
      badge: "Electoral Roll",
      summary: "Register as a voter and receive guidance on tracking your EPIC card status.",
      items: [
        {
          id: "new-voter-id",
          title: "New Voter ID Application",
          description: "First-time voter registration (Form 6) for eligible citizens aged 18 and above in Tamil Nadu.",
          requirements: [
            "Age proof (Birth certificate, Marksheet, or Aadhaar)",
            "Address proof (Aadhaar, Ration card, or Electricity bill)",
            "1 recent passport-size photograph",
            "Family member's EPIC number (optional, if available)"
          ],
          whatsappText: "Hello! I would like to enquire about a New Voter ID Application."
        }
      ]
    },
    {
      id: "exam-applications",
      title: "Exam Applications",
      badge: "Govt & Entrance Exams",
      summary: "Error-free online form filling, photo/signature resizing, and hall ticket support.",
      items: [
        {
          id: "tnpsc-exams",
          title: "TNPSC Exams",
          description: "One-Time Registration (OTR), Group I / II / IIA / IV, VAO, and departmental exam applications with proper photo & signature formatting.",
          requirements: [
            "TNPSC OTR Login ID (or Aadhaar for new OTR)",
            "10th, 12th, Degree / Diploma & Community certificates",
            "PSTM certificate (if applicable) & passport photo"
          ],
          whatsappText: "Hello! I would like to enquire about TNPSC Exam Application."
        },
        {
          id: "gate-exam",
          title: "GATE Entrance Exam",
          description: "Complete GATE application filing, document scanning, signature sizing, and fee payment support.",
          requirements: [
            "College ID / Provisional or Degree certificate",
            "Valid Photo ID (Aadhaar / PAN / Passport)",
            "Category / PwD certificate (if applicable)",
            "Passport photo & signature on white paper"
          ],
          whatsappText: "Hello! I would like to enquire about GATE Entrance Exam Application."
        },
        {
          id: "other-exams",
          title: "Other Exam Applications",
          description: "Applications for SSC, RRB, UPSC, TRB, TANCET, NEET, JEE, university admissions, and scholarship portals.",
          requirements: [
            "Exam notification name or portal link",
            "Educational & community certificates",
            "Photo, signature, and active mobile/email for OTP"
          ],
          whatsappText: "Hello! I would like to enquire about applying for an exam."
        }
      ]
    },
    {
      id: "other-services",
      title: "Other Online Services",
      badge: "Flexible & Custom",
      summary: "Additional everyday online services available at our center. Easily customizable in config.js.",
      isFlexible: true,
      items: [
        {
          id: "certificate-services",
          title: "Income, Community & Nativity Certificates",
          description: "Assistance with Tamil Nadu e-Sevai online applications, status tracking, and downloadable printouts.",
          requirements: [
            "Aadhaar Card & Smart Ration Card",
            "Passport-size photo & self-declaration form",
            "Supporting proof (Salary slip / TC / Address proof)"
          ],
          whatsappText: "Hello! I would like to enquire about Community / Income / Nativity Certificate services."
        },
        {
          id: "document-print-scan",
          title: "Document Scanning, PDF & Printouts",
          description: "High-clarity scanning, PDF merging/compression for portals, resume typing, and color or B&W printouts.",
          requirements: [
            "Original document or soft copy via WhatsApp",
            "Required file size limit or print instructions"
          ],
          whatsappText: "Hello! I would like to enquire about Document Scanning / PDF / Printout services."
        },
        {
          id: "custom-online-service",
          title: "Custom Online Form & Portal Help",
          description: "Need help with another government form, bill payment, ticket booking, or online registration? Message us directly.",
          requirements: [
            "Tell us the service or website name on WhatsApp",
            "We will confirm required documents and service charges"
          ],
          whatsappText: "Hello! I need help with an online service. Could you please assist?"
        }
      ]
    }
  ]
};
