const CMS_DEFAULTS = {
  "sections": [
    {
      "id": "hero",
      "visible": true
    },
    {
      "id": "stats",
      "visible": true
    },
    {
      "id": "work",
      "visible": true
    },
    {
      "id": "about",
      "visible": true
    },
    {
      "id": "career",
      "visible": true
    },
    {
      "id": "awards",
      "visible": true
    },
    {
      "id": "skills",
      "visible": true
    },
    {
      "id": "lab",
      "visible": true
    },
    {
      "id": "blog",
      "visible": false
    },
    {
      "id": "contact",
      "visible": true
    }
  ],
  "theme": "light",
  "themeSwitch": true,
  "seo": {
    "title": "Vidhura Polgolla, Mechanical & Manufacturing Engineer",
    "description": "Machine design, PLC and HMI control, and industrial automation projects by Vidhura Polgolla.",
    "shareTitle": "Vidhura Polgolla, Mechanical & Manufacturing Engineer",
    "shareDescription": "Machine design, PLC and HMI control, industrial instrumentation and process improvement. Projects from university capstone work to live FMCG production lines.",
    "url": "https://vidhurapolgolla.github.io/",
    "image": "images/share-preview.jpg"
  },
  "competencies": [
    [
      "Mechanical design",
      "CAD assemblies, mechanism design, sizing and FEA.",
      [
        "cartesian",
        "boxmachine",
        "sprinkler"
      ]
    ],
    [
      "Industrial automation",
      "PLC/HMI development, sensors, pneumatic controls and instrumentation.",
      [
        "creamline",
        "labsa",
        "sorting",
        "rolls"
      ]
    ],
    [
      "Embedded systems",
      "STM32, PCB design and pressure measurement.",
      [
        "glove"
      ]
    ],
    [
      "Manufacturing & maintenance",
      "Process improvement, troubleshooting and reliability practices from FMCG internships.",
      [
        "creamline",
        "changeover",
        "labsa",
        "hopper"
      ]
    ],
    [
      "Leadership & communication",
      "Team collaboration, engineering competitions and REF Media leadership.",
      [
        "sorting",
        "glove"
      ]
    ]
  ],
  "impact": {
    "cards": [
      [
        "creamline",
        "Cream filling · reported",
        "14.6%",
        "Operating rate improvement"
      ],
      [
        "labsa",
        "LABSA dosing · reported",
        "99%+",
        "Batch dosing accuracy"
      ],
      [
        "labsa",
        "LABSA dosing · estimate",
        "LKR 1.2M",
        "Estimated annual savings"
      ],
      [
        "changeover",
        "Changeover · reported",
        "6 min",
        "Saved per product change"
      ]
    ],
    "charts": [
      {
        "project": "creamline",
        "title": "Cream filling line synchronization",
        "unit": "bottles/min",
        "values": [
          [
            "Before",
            24
          ],
          [
            "Improved operating rate",
            27.5
          ],
          [
            "Tested rate only",
            34
          ]
        ],
        "note": "14.6% reported operating rate improvement. Replaced timing-dependent coordination with shared sensor counting and an eight-bottle release/fill sequence."
      },
      {
        "project": "labsa",
        "title": "LABSA scrap factor",
        "unit": "",
        "values": [
          [
            "Before",
            1.2
          ],
          [
            "After",
            0.8
          ]
        ],
        "note": "33.3% relative reduction in the reported scrap factor. No unit is specified in the source."
      },
      {
        "project": "boxmachine",
        "title": "Case erector cycle time",
        "unit": "s",
        "values": [
          [
            "Existing robot (reported)",
            25
          ],
          [
            "Proposed design target",
            10
          ]
        ],
        "note": "60% target cycle-time reduction. Not a measured production outcome."
      }
    ],
    "scenario": {
      "project": "changeover",
      "minutes": 6,
      "rate": 120
    }
  },
  "profileDefaults": {
    "name": "Vidhura Polgolla",
    "title": "Mechanical & Manufacturing Engineer",
    "footer": "Vidhura Polgolla, Mechanical & Manufacturing Engineering, University of Ruhuna",
    "footerLocation": "Dambulla, Sri Lanka",
    "heroProjects": [
      "glove",
      "boxmachine"
    ]
  }
};
