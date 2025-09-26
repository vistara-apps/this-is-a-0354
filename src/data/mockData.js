export const mockRightsCards = [
  {
    cardId: "ca-traffic-001",
    state: "California",
    situationCategory: "Traffic Stops",
    title: "Traffic Stop Rights in California",
    summary: "Know your rights during a traffic stop in California, including what you must provide and what you can refuse.",
    contentHash: "0x1234567890abcdef",
    version: "1.2",
    isOfficial: true,
    lastUpdated: "2024-01-15",
    verifier: {
      name: "Sarah Chen, Esq.",
      specialization: "Criminal Defense Attorney"
    },
    sections: [
      {
        title: "Your Rights During a Traffic Stop",
        content: [
          "You have specific rights during a traffic stop in California that are protected by both state and federal law.",
          "Understanding these rights can help you navigate the situation safely and protect yourself legally."
        ]
      },
      {
        title: "What You Must Provide",
        content: [
          "In California, you are required to provide your driver's license, vehicle registration, and proof of insurance when requested by law enforcement.",
          "Failure to provide these documents can result in additional citations."
        ],
        bullets: [
          "Driver's license",
          "Vehicle registration", 
          "Proof of insurance"
        ]
      },
      {
        title: "What You Can Refuse",
        content: [
          "You have the right to remain silent beyond providing the required documents.",
          "You can refuse to answer questions about where you're going, where you've been, or other personal matters."
        ],
        bullets: [
          "Answering questions beyond identification",
          "Consenting to vehicle searches without a warrant",
          "Field sobriety tests (with consequences)",
          "Getting out of the vehicle unless ordered"
        ]
      }
    ]
  },
  {
    cardId: "ca-traffic-002", 
    state: "California",
    situationCategory: "Traffic Stops",
    title: "DUI Checkpoint Rights",
    summary: "Understanding your rights at DUI checkpoints and sobriety checkpoints in California.",
    contentHash: "0x2345678901bcdef0",
    version: "1.1",
    isOfficial: true,
    lastUpdated: "2024-01-10",
    verifier: {
      name: "Michael Rodriguez, Esq.",
      specialization: "DUI Defense Attorney"
    },
    sections: [
      {
        title: "DUI Checkpoint Basics",
        content: [
          "DUI checkpoints are legal in California when conducted according to specific guidelines.",
          "Officers can stop vehicles at checkpoints without reasonable suspicion."
        ]
      },
      {
        title: "Your Rights at Checkpoints",
        content: [
          "You must comply with basic identification requests but have additional rights."
        ],
        bullets: [
          "Right to remain silent beyond providing license",
          "Right to refuse field sobriety tests",
          "Right to refuse preliminary alcohol screening",
          "Right to avoid checkpoints by legal routes"
        ]
      }
    ]
  },
  {
    cardId: "ca-landlord-001",
    state: "California", 
    situationCategory: "Landlord Disputes",
    title: "Tenant Rights in California",
    summary: "Essential tenant rights including security deposits, repairs, and eviction protections.",
    contentHash: "0x3456789012cdef01",
    version: "1.3",
    isOfficial: true,
    lastUpdated: "2024-01-12",
    verifier: {
      name: "Lisa Park, Esq.",
      specialization: "Housing Rights Attorney"
    },
    sections: [
      {
        title: "Security Deposit Rights",
        content: [
          "California law provides strong protections for tenant security deposits.",
          "Landlords must follow specific procedures for collecting and returning deposits."
        ],
        bullets: [
          "Maximum deposit is 2x monthly rent (unfurnished)",
          "Must be returned within 21 days",
          "Landlord must provide itemized deductions",
          "Interest required in some cities"
        ]
      },
      {
        title: "Repair and Habitability",
        content: [
          "Landlords must maintain rental properties in habitable condition.",
          "Tenants have remedies when landlords fail to make necessary repairs."
        ]
      }
    ]
  }
];

export const mockCategories = [
  {
    id: "traffic-stops",
    name: "Traffic Stops", 
    description: "Rights during traffic stops, DUI checkpoints, and vehicle searches",
    cardCount: 2,
    scenarioCount: 3
  },
  {
    id: "landlord-disputes",
    name: "Landlord Disputes",
    description: "Tenant rights, evictions, security deposits, and housing issues", 
    cardCount: 1,
    scenarioCount: 2
  },
  {
    id: "workplace-issues",
    name: "Workplace Issues",
    description: "Employment rights, discrimination, wages, and workplace safety",
    cardCount: 0,
    scenarioCount: 2
  },
  {
    id: "police-encounters", 
    name: "Police Encounters",
    description: "Know your rights during police interactions and searches",
    cardCount: 0,
    scenarioCount: 1
  },
  {
    id: "consumer-rights",
    name: "Consumer Rights", 
    description: "Protection against fraud, debt collection, and unfair practices",
    cardCount: 0,
    scenarioCount: 1
  },
  {
    id: "emergency-situations",
    name: "Emergency Situations",
    description: "Rights during arrests, medical emergencies, and crisis situations",
    cardCount: 0,
    scenarioCount: 2
  }
];

export const mockScenarios = [
  {
    scenarioId: "traffic-001",
    category: "Traffic Stops",
    title: "Police Vehicle Search Scenario",
    description: "You're pulled over and the officer asks to search your car. Navigate this situation while protecting your rights.",
    estimatedTime: 5,
    steps: [
      {
        title: "Initial Stop",
        description: "You've been pulled over for speeding. The officer approaches your window and asks for your license and registration.",
        context: "The officer seems friendly but professional. Traffic is light on this suburban street.",
        choices: [
          {
            text: "Immediately provide license and registration",
            isPositive: true,
            explanation: "Compliance with basic requirements"
          },
          {
            text: "Ask why you were pulled over first", 
            isPositive: false,
            explanation: "Can escalate the situation unnecessarily"
          },
          {
            text: "Provide documents and remain silent",
            isPositive: true,
            explanation: "Complies while exercising right to remain silent"
          }
        ]
      },
      {
        title: "Search Request",
        description: "After checking your documents, the officer asks: 'Do you mind if I search your vehicle?'",
        context: "You have nothing illegal in your car, but you want to protect your constitutional rights.",
        choices: [
          {
            text: "Say 'I do not consent to searches'",
            isPositive: true,
            explanation: "Clearly exercises Fourth Amendment rights"
          },
          {
            text: "Agree to the search to avoid trouble",
            isPositive: false,
            explanation: "Gives up constitutional protections unnecessarily"
          },
          {
            text: "Ask if you're required to consent",
            isPositive: true,
            explanation: "Shows knowledge of rights while seeking clarification"
          }
        ]
      },
      {
        title: "Officer's Response",
        description: "The officer says 'If you have nothing to hide, why won't you let me search?'",
        context: "This is a common pressure tactic. The officer cannot search without consent, a warrant, or probable cause.",
        choices: [
          {
            text: "Maintain: 'I do not consent to searches'",
            isPositive: true,
            explanation: "Firmly exercises constitutional rights"
          },
          {
            text: "Change your mind and consent",
            isPositive: false,
            explanation: "Gives in to pressure tactics"
          },
          {
            text: "Explain you're exercising your rights",
            isPositive: true,
            explanation: "Educational approach while maintaining position"
          }
        ]
      }
    ],
    outcomes: {
      positive: {
        type: "positive",
        title: "Rights Protected Successfully",
        description: "You successfully exercised your Fourth Amendment rights while remaining respectful and compliant with lawful orders.",
        nextSteps: [
          "The officer cannot search without consent, warrant, or probable cause",
          "You should receive your citation (if applicable) and be free to go",
          "Document the encounter details if anything unusual occurred",
          "Contact an attorney if you believe your rights were violated"
        ]
      },
      neutral: {
        type: "neutral", 
        title: "Mixed Results",
        description: "You protected some rights but could have handled certain aspects better.",
        nextSteps: [
          "Review what constitutional rights you have during traffic stops",
          "Practice staying calm and assertive in stressful situations",
          "Remember you can remain silent beyond providing required documents",
          "Consider consulting with an attorney if you have questions"
        ]
      },
      negative: {
        type: "negative",
        title: "Rights Not Fully Protected",
        description: "You may have unnecessarily given up some constitutional protections.",
        nextSteps: [
          "Learn about your Fourth Amendment rights against unreasonable searches",
          "Understand you're not required to consent to vehicle searches",
          "Know that having 'nothing to hide' doesn't mean you must give up rights",
          "Consider consulting with a criminal defense attorney for guidance"
        ]
      }
    }
  },
  {
    scenarioId: "traffic-002",
    category: "Traffic Stops", 
    title: "DUI Checkpoint Navigation",
    description: "You encounter a DUI checkpoint after dinner. Make the right choices to navigate legally and safely.",
    estimatedTime: 4,
    steps: [
      {
        title: "Approaching Checkpoint",
        description: "You see a DUI checkpoint ahead with signs and officers directing traffic.",
        context: "You had one glass of wine with dinner 2 hours ago. You feel completely sober.",
        choices: [
          {
            text: "Continue through the checkpoint normally",
            isPositive: true,
            explanation: "Complying with lawful checkpoint"
          },
          {
            text: "Make a legal U-turn to avoid it",
            isPositive: true,
            explanation: "Legal to avoid checkpoints if done lawfully"
          },
          {
            text: "Try to quickly change lanes to avoid",
            isPositive: false,
            explanation: "Could be dangerous or create suspicion"
          }
        ]
      },
      {
        title: "Officer Contact",
        description: "The officer asks for your license and asks 'Have you been drinking tonight?'",
        context: "This is the standard checkpoint question. You are not required to answer beyond providing identification.",
        choices: [
          {
            text: "Say 'I had one glass of wine hours ago'",
            isPositive: false,
            explanation: "Provides potentially incriminating information"
          },
          {
            text: "Provide license and say 'I invoke my right to remain silent'",
            isPositive: true,
            explanation: "Exercises Fifth Amendment rights properly"
          },
          {
            text: "Lie and say 'No, I haven't been drinking'",
            isPositive: false,
            explanation: "Lying to police can create additional problems"
          }
        ]
      }
    ],
    outcomes: {
      positive: {
        type: "positive",
        title: "Checkpoint Navigated Successfully", 
        description: "You handled the checkpoint appropriately while protecting your constitutional rights.",
        nextSteps: [
          "You should be released quickly if no signs of impairment",
          "Remember you can remain silent beyond providing license",
          "Field sobriety tests are optional (with consequences)",
          "Know your rights for future encounters"
        ]
      },
      neutral: {
        type: "neutral",
        title: "Adequate Handling",
        description: "You got through but could improve your approach for future checkpoints.",
        nextSteps: [
          "Learn about your rights at DUI checkpoints",
          "Understand the difference between required and voluntary actions",
          "Practice invoking your right to remain silent respectfully",
          "Consider consulting with a DUI attorney for education"
        ]
      },
      negative: {
        type: "negative", 
        title: "Rights Not Optimally Protected",
        description: "Your choices may have created unnecessary complications or legal exposure.",
        nextSteps: [
          "Study your Fifth Amendment right to remain silent",
          "Learn about voluntary vs. mandatory checkpoint procedures",
          "Understand consequences of providing potentially incriminating statements",
          "Consult with a DUI defense attorney for guidance"
        ]
      }
    }
  },
  {
    scenarioId: "landlord-001",
    category: "Landlord Disputes",
    title: "Security Deposit Dispute",
    description: "Your landlord is withholding your security deposit unfairly. Learn how to protect your rights.",
    estimatedTime: 6,
    steps: [
      {
        title: "Move-Out Inspection",
        description: "You're doing a final walk-through with your landlord before moving out.",
        context: "You've lived here 2 years and kept the place in good condition with normal wear and tear.",
        choices: [
          {
            text: "Document everything with photos and video",
            isPositive: true,
            explanation: "Creates evidence of property condition"
          },
          {
            text: "Just do a quick visual check",
            isPositive: false,
            explanation: "Insufficient documentation for protection"
          },
          {
            text: "Have the landlord sign off on condition",
            isPositive: true,
            explanation: "Creates written agreement on condition"
          }
        ]
      },
      {
        title: "Deposit Demand",
        description: "Three weeks later, your landlord sends a deduction list claiming $800 from your $1000 deposit for 'excessive cleaning' and 'paint touch-ups'.",
        context: "In California, landlords have 21 days to return deposits and must provide itemized deductions.",
        choices: [
          {
            text: "Accept the deductions to avoid conflict",
            isPositive: false,
            explanation: "May be giving up legitimate rights"
          },
          {
            text: "Send a formal demand letter citing state law",
            isPositive: true,
            explanation: "Exercises legal rights properly"
          },
          {
            text: "Call and argue with the landlord",
            isPositive: false,
            explanation: "Could escalate without legal basis"
          }
        ]
      }
    ],
    outcomes: {
      positive: {
        type: "positive",
        title: "Deposit Rights Protected",
        description: "You took the right steps to document and formally assert your legal rights.",
        nextSteps: [
          "Send a formal demand letter citing California Civil Code 1950.5",
          "Demand return of wrongfully withheld deposit within 10 days",
          "Consider small claims court if landlord doesn't comply", 
          "You may be entitled to up to twice the deposit amount in damages"
        ]
      },
      neutral: {
        type: "neutral",
        title: "Partial Protection",
        description: "You made some good choices but missed opportunities to better protect yourself.",
        nextSteps: [
          "Learn California security deposit laws (Civil Code 1950.5)",
          "Always document property condition at move-in and move-out",
          "Know that normal wear and tear cannot be deducted",
          "Consider consulting with a tenant rights attorney"
        ]
      },
      negative: {
        type: "negative",
        title: "Rights Not Adequately Protected", 
        description: "You may have missed important opportunities to protect your deposit rights.",
        nextSteps: [
          "Study California tenant rights regarding security deposits",
          "Learn the difference between normal wear and damage",
          "Understand landlords must provide itemized deductions within 21 days",
          "Contact a tenant rights organization or attorney for help"
        ]
      }
    }
  }
];