const PORTFOLIO_CONTENT = {
  "projects": [
    {
      "id": "creamline",
      "nav": "Cream line synchronization",
      "tag": "Industry · Kaizen",
      "title": "Cream Filling Line Synchronization & Optimization",
      "sub": "Bottle-count-based control using existing PLCs",
      "meta": [
        [
          "Role",
          "Fault diagnosis, sensor integration & conveyor logic"
        ],
        [
          "Company",
          "Hemas Consumer Brands, Sri Lanka"
        ],
        [
          "Period",
          "2025"
        ]
      ],
      "lead": "Resolved a year-long synchronization issue and enabled higher line speeds by replacing timing-dependent coordination with bottle-count-based control.",
      "metrics": [
        [
          "~1 year",
          "Recurring issue resolved"
        ],
        [
          "14.6%",
          "Reported operating rate improvement"
        ],
        [
          "27.5",
          "Bottles/min improved operating rate"
        ],
        [
          "34",
          "Bottles/min tested rate"
        ],
        [
          "1st",
          "Weekly Kaizen score"
        ]
      ],
      "hero": {
        "src": "images/cream-line.webp",
        "cap": "Cream filling line and bottle conveyor"
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "The conveyor and filling machine operated independently using time-based control. Filling could start with bottles missing, forcing operators to stop, reposition bottles and reset the machine. Increasing speed made synchronization difficult."
          ]
        },
        {
          "h": "Root cause",
          "p": [
            "Separate counting sensors could produce different counts in the IDEC and Haiwell PLCs, causing a mismatch at the filling station."
          ]
        },
        {
          "h": "My solution",
          "l": [
            "Shared one counting sensor signal between both PLCs using a solid-state relay (SSR).",
            "Relocated the second sensor and modified the conveyor logic to release bottles toward the filling station only when eight were available.",
            "Triggered filling when the eighth bottle arrived, coordinating the conveyor and filling machine by bottle count rather than fixed timing."
          ]
        }
      ],
      "results": [
        "Resolved the recurring synchronization issue and enabled speed adjustments without the previous timing mismatch.",
        "Operating rate increased from 24 to 27.5 bottles/min (+14.6%); 34 bottles/min was tested.",
        "Highest Kaizen score for the week."
      ],
      "tools": [
        "IDEC PLC",
        "Haiwell PLC",
        "Solid-state relay (SSR)",
        "Counting sensor",
        "Fault diagnosis",
        "Kaizen"
      ],
      "gallery": [
        {
          "src": "images/cream-counting-sensor.webp",
          "cap": "Bottle-counting sensor on the conveyor"
        },
        {
          "src": "images/cream-control-sequence.svg",
          "cap": "Functional control sequence based on the implemented solution (not an electrical wiring diagram).",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "glove",
      "nav": "Glove pin-hole tester",
      "tag": "Capstone",
      "title": "Automated Glove Pin-Hole Detection Machine",
      "sub": "Differential pressure decay testing system",
      "meta": [
        [
          "Role",
          "Control system design, simulation, costing"
        ],
        [
          "Partner",
          "Lalan Rubbers (Pvt) Ltd"
        ],
        [
          "Team",
          "4 members"
        ],
        [
          "Period",
          "Jan – Aug 2026"
        ]
      ],
      "lead": "An automated leak tester that replaces manual glove inspection with a repeatable pressure-decay measurement, built modular so a vision stage can be added later.",
      "metrics": [
        [
          "4",
          "stations tested in parallel"
        ],
        [
          "0.001 psi",
          "stated measurement requirement"
        ],
        [
          "Modbus",
          "station communication"
        ],
        [
          "Real time",
          "HMI pressure monitoring"
        ]
      ],
      "hero": {
        "src": "images/glove-machine.jpg",
        "cap": "The completed four-station pilot machine"
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "A pinhole destroys the barrier a surgical glove exists to provide. Inspection at the plant was still manual, so it was slow, inconsistent, and hard to repeat at production volume. The brief was an industrial-grade automated tester with room to grow into a hybrid inspection system."
          ]
        },
        {
          "h": "How it works",
          "p": [
            "Gloves mount on mandrels fixed to a rotating door plate that indexes them from loading to testing to unloading. At the test station each glove is inflated and allowed to settle. The controller then takes an initial pressure reading, holds a measurement window, takes a final reading, and computes both total decay and pressure drop rate, producing a PASS or FAIL verdict for each station independently."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Designed the control system architecture and the STM32 test sequencing logic",
            "Ran structural simulations on the pilot frame and load-bearing components",
            "Developed concepts through objective tree, functional analysis and morphological chart",
            "Prepared the budget and bill of materials for the control unit and the full machine",
            "Contributed to fabrication, assembly and commissioning"
          ]
        },
        {
          "h": "Control architecture",
          "p": [
            "Four control architectures were compared. A fully PLC-based system needed expensive analog input modules. A fully microcontroller-based system gave up monitoring maturity. The design-stage hybrid architecture allocated sensing, sequencing and accept/reject logic to the STM32, with a PLC layer proposed for monitoring and HMI integration. The final pilot controller configuration should be confirmed against the as-built documentation."
          ]
        }
      ],
      "results": [
        "Four gloves tested at once, with live pressure, total decay and drop rate shown on the HMI",
        "Pass and fail detection verified across all stations against defined acceptance criteria",
        "Mechanical, pneumatic, electronic and HMI subsystems validated as one integrated system",
        "DIP-switch Modbus addressing means the same board scales to a multi-station machine"
      ],
      "tools": [
        "SolidWorks",
        "SolidWorks Simulation",
        "Embedded C (STM32)",
        "PCB design",
        "Modbus",
        "I²C",
        "Honeywell 24PC sensors",
        "HMI",
        "Pneumatics",
        "ISO 11193-1",
        "ASTM D5151",
        "EN 455-1"
      ],
      "note": "Supervised by Dr. K. C. Wickramasinghe, Department of Mechanical and Manufacturing Engineering, University of Ruhuna.",
      "gallery": [
        {
          "src": "images/glove-hmi.jpg",
          "cap": "HMI showing live pressure, decay and verdict"
        },
        {
          "src": "images/glove-control-panel.jpg",
          "cap": "Control circuit and panel"
        },
        {
          "src": "images/glove-pcb-build.jpg",
          "cap": "Fabricating the custom PCB"
        },
        {
          "src": "images/glove-pcb-etching.jpg",
          "cap": "PCB etching"
        },
        {
          "src": "images/glove-team.jpg",
          "cap": "The project team with our supervisor"
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "boxmachine",
      "nav": "Box forming machine",
      "tag": "Final year design",
      "title": "Double-Feeding Corrugated Box Forming Machine",
      "sub": "High-speed case erector for mixed-model production lines",
      "meta": [
        [
          "Role",
          "Sole designer"
        ],
        [
          "Partner",
          "Hemas Consumer Brands"
        ],
        [
          "Type",
          "Individual final year design project"
        ],
        [
          "Period",
          "Jan – Aug 2026"
        ]
      ],
      "lead": "A dedicated case erector that forms two preset box sizes from a dual magazine, designed to replace a shared six-axis robot arm that had become the bottleneck across two packing lines.",
      "metrics": [
        [
          "10 s",
          "design cycle target; existing ~25 s"
        ],
        [
          "USD 13.9k",
          "total bill of materials"
        ],
        [
          "59",
          "frame FEA factor of safety"
        ],
        [
          "4",
          "concepts evaluated"
        ]
      ],
      "hero": {
        "src": "images/box-cad-main.jpg",
        "cap": "Rendered CAD model of the complete machine",
        "diagram": true
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "One six-axis SZGH robot arm forms boxes for two packing lines at roughly 25 seconds per box. During high-demand runs it becomes the bottleneck, and it brings its own failure modes: misalignment, suction failures, box distortion, and stoppages that need an operator to step in."
          ]
        },
        {
          "h": "Design targets",
          "l": [
            "Above 6 boxes per minute, a 10-second cycle",
            "Box range 350–600 × 200–350 × 150–300 mm, covering four secondary pack sizes",
            "Dual magazine holding two preset sizes",
            "Footprint within 3.0 × 2.5 × 2 m",
            "Components rated for a high-dust soap environment",
            "Manufacturing cost under LKR 5 million"
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Generated four full concepts via objective tree, functional analysis and morphological chart",
            "Sized servo motors, pneumatic cylinders, gearboxes and venturi vacuum ejectors by calculation",
            "Built the complete 3D CAD assembly and ran FEA on frame, sealing rails and feeding stand",
            "Designed the electrical, control and pneumatic architecture with safety interlocks",
            "Prepared the full bill of materials and costing"
          ]
        },
        {
          "h": "Design rationale",
          "p": [
            "The changeover mechanism drove everything else. A centreline-symmetrical layout keeps the centre fixed and adjusts both sides; a fixed datum line fixes one side and adjusts the other. The fixed datum line was selected, so only one conveyor moves during a size change. That single choice cut actuator count, mechanical complexity and cost across the whole machine.",
            "A weighted decision matrix, with flexibility and changeover at 30%, reliability 30%, simplicity 20%, cost 15% and throughput 5%, scored it 3.65, against 3.20 for the fully servo-driven concept and 2.45 for the fully manual one."
          ]
        }
      ],
      "results": [
        "Gantry kinematics: controlled forward stroke at 1 m/s, rapid return at 2 m/s and 4 m/s², supporting the 10-second design target",
        "MJ50 linear rail: 67.36 N linear force, 4.16 Nm at the drive pulley with a 3.0 safety factor, 1091 rpm, resolved to 2182 RPM and 2.08 Nm through a 1:2 gearbox",
        "Side-drive conveyor: 122.64 N drive force, 1.84 Nm shaft torque, 128 rpm, 30.82 W, 1:10 gear head",
        "Inner flap cylinder solved in Linkage v3.16, giving a 100 mm arm, 16 mm bore and 60 mm stroke",
        "FEA minimum factors of safety: frame 59, sealing rails 48 at 0.035 mm displacement, feeding stand 15",
        "Complete BOM at USD 13,884.61 including contingency, against USD 30,000–150,000 for robotic case erectors"
      ],
      "tools": [
        "SolidWorks",
        "FEA",
        "Kinematic analysis",
        "Linkage v3.16",
        "MJ50 servo gantry",
        "AC servo drives",
        "24 V DC PLC",
        "HMI",
        "VFD",
        "Venturi vacuum ejector",
        "Rodless cylinder",
        "6-bar FRL circuit"
      ],
      "note": "Supervised by Mr. K. M. C. Dayananda, Department of Mechanical and Manufacturing Engineering, University of Ruhuna.",
      "gallery": [
        {
          "src": "images/box-cad-alt.jpg",
          "cap": "Rendered CAD model, alternate view",
          "diagram": true
        },
        {
          "src": "images/box-layout.jpg",
          "cap": "Geometric layout and component placement",
          "diagram": true
        },
        {
          "src": "images/box-squaring.jpg",
          "cap": "Box squaring mechanism",
          "diagram": true
        },
        {
          "src": "images/box-flap-folding.jpg",
          "cap": "Bottom flap folding mechanism",
          "diagram": true
        },
        {
          "src": "images/box-sealing.jpg",
          "cap": "Bottom sealing unit",
          "diagram": true
        },
        {
          "src": "images/box-fea-displacement.jpg",
          "cap": "Structural FEA, displacement plot",
          "diagram": true
        },
        {
          "src": "images/box-fea-safety.jpg",
          "cap": "Structural FEA, factor of safety plot",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "cartesian",
      "nav": "Cartesian sorting system",
      "tag": "Freelance Client Project",
      "title": "Cartesian Automated Sorting System",
      "sub": "Low-cost DIY · Rack-based material handling & weight-based sorting",
      "meta": [
        [
          "Role",
          "Mechanical design & 3D modelling"
        ],
        [
          "Status",
          "Design completed"
        ]
      ],
      "lead": "A low-cost DIY Cartesian sorting system designed for a freelance client, integrating horizontal and vertical positioning with a rack and weighing station.",
      "metrics": [],
      "hero": {
        "src": "images/cartesian-render-1.webp",
        "cap": "Original CAD render — rack and positioning mechanism",
        "diagram": true
      },
      "sections": [
        {
          "h": "Design features",
          "l": [
            "Horizontal and vertical lead-screw positioning",
            "Rack-based storage and material transfer",
            "Dedicated weighing station and transfer mechanism"
          ]
        }
      ],
      "results": [],
      "tools": [
        "SolidWorks",
        "Mechanical design",
        "3D modelling",
        "Cartesian mechanisms"
      ],
      "gallery": [
        {
          "src": "images/cartesian-render-2.webp",
          "cap": "Original CAD render — carriage aligned with the weighing station",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "sorting",
      "nav": "Vision sorting system",
      "tag": "Exhibition",
      "title": "Automated Sorting System",
      "sub": "PLC, machine vision and pneumatics",
      "meta": [
        [
          "Role",
          "Controls, HMI, conveyor fabrication"
        ],
        [
          "Built for",
          "ReXtro 2025 Exhibition"
        ],
        [
          "Where",
          "Faculty of Engineering, University of Ruhuna"
        ],
        [
          "Period",
          "Nov – Dec 2025"
        ]
      ],
      "lead": "A working demonstration rig that identifies cylindrical components on a moving conveyor with a Keyence vision camera and sorts them using PLC-controlled pneumatics.",
      "metrics": [
        [
          "2",
          "part types identified"
        ],
        [
          "1",
          "pneumatic reject arm"
        ],
        [
          "GOT2000",
          "HMI developed"
        ]
      ],
      "hero": {
        "src": "images/sorting-conveyor.jpg",
        "cap": "The sorting conveyor with its vision station"
      },
      "sections": [
        {
          "h": "What it does",
          "p": [
            "The system identifies two defined component types moving on a conveyor and sorts them automatically. Anything outside the predefined types is pushed off the line by a pneumatic reject arm. It ran continuously across the exhibition."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Programmed the control system on a Mitsubishi PLC using GX Works2",
            "Developed a Mitsubishi GOT2000 HMI in GT Designer for monitoring and control",
            "Integrated the Keyence vision system for component identification",
            "Handled mechanical design and fabrication of the conveyor structure",
            "Trained junior students on PLC operation so they could run the demonstration themselves"
          ]
        }
      ],
      "results": [
        "Ran continuously as a live demonstration across the event",
        "Control approach drew directly on practical experience from the Hemas internship",
        "Junior students independently operated and explained the system to visitors"
      ],
      "tools": [
        "Mitsubishi PLC",
        "GX Works2",
        "GOT2000 HMI",
        "GT Designer",
        "Keyence vision system",
        "Pneumatic actuation",
        "Conveyor fabrication"
      ],
      "note": "",
      "gallery": [
        {
          "src": "images/sorting-plc.jpg",
          "cap": "Mitsubishi L-series PLC and Keyence I/O card"
        },
        {
          "src": "images/sorting-team.jpg",
          "cap": "The team at the exhibition"
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "labsa",
      "nav": "LABSA dosing automation",
      "tag": "Industry",
      "title": "Automation of the LABSA Pumping System",
      "sub": "Flow-controlled chemical dosing with PLC and HMI",
      "meta": [
        [
          "Role",
          "PLC logic, HMI, instrumentation, wiring"
        ],
        [
          "Company",
          "Hemas Consumer Brands, Sri Lanka"
        ],
        [
          "Context",
          "Cross-functional Kaizen project"
        ],
        [
          "Period",
          "Aug – Sep 2025"
        ]
      ],
      "lead": "Replaced manual sight-mark measurement of Linear Alkylbenzene Sulfonic Acid in the DIVA detergent line with automated, flow-based dosing.",
      "metrics": [
        [
          "99%+",
          "dosing accuracy per batch"
        ],
        [
          "1.2 to 0.8",
          "scrap factor"
        ],
        [
          "LKR 1.2M",
          "estimated annual saving"
        ],
        [
          "Record",
          "Kaizen score at the time"
        ]
      ],
      "hero": {
        "src": "images/labsa-hmi.jpg",
        "cap": "The HMI built for dosing control and monitoring"
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "LABSA transfer relied on operators reading visual level markings. That produced inaccurate dosing, quality variation between batches, and unnecessary risk during chemical handling. The goal was precise dosing, reliable repeatability, and monitoring an operator could actually see."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Developed the PLC control logic for automated pump operation",
            "Designed and configured the HMI for real-time monitoring and operator control",
            "Integrated flow meter pulse output for accurate, flow-based dosing",
            "Implemented safety interlocks and emergency stop",
            "Contributed to panel wiring, labelling and full system integration"
          ]
        }
      ],
      "results": [
        "Over 99% dosing accuracy achieved per batch",
        "Scrap factor reduced from 1.2 to 0.8",
        "Estimated annual cost saving of LKR 1.2 million",
        "Batch-wise LABSA consumption now logged and traceable",
        "Manual intervention eliminated from the transfer process",
        "Achieved the highest Kaizen score recorded at the time; this record was surpassed later in 2025."
      ],
      "tools": [
        "Mitsubishi FX5U-32M PLC",
        "GOT1000 HMI",
        "Mitsubishi PLC programming",
        "GT Designer",
        "Endress+Hauser Promass F 500",
        "Pneumatic diaphragm pump",
        "Safety interlocks",
        "Panel wiring"
      ],
      "note": "",
      "gallery": [
        {
          "src": "images/labsa-panel.jpg",
          "cap": "Panel box wiring and tagging"
        },
        {
          "src": "images/labsa-flowmeter.jpg",
          "cap": "The installed Coriolis flow meter"
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "changeover",
      "nav": "Filling machine changeover",
      "tag": "Industry",
      "title": "Changeover Time Reduction in a Volumetric Filling Machine",
      "sub": "Bypass reed-switch control",
      "meta": [
        [
          "Role",
          "Design and implementation"
        ],
        [
          "Company",
          "Hemas Consumer Brands, Sri Lanka"
        ],
        [
          "Line",
          "Shampoo filling, about 120 bottles per minute"
        ],
        [
          "Period",
          "2025"
        ]
      ],
      "lead": "Removed manual reed-switch repositioning from every product changeover on a high-speed filling line, using a bypass switching system that needed no change to the PLC program.",
      "metrics": [
        [
          "6 min",
          "saved per changeover"
        ],
        [
          "120",
          "bottles per minute"
        ],
        [
          "0",
          "changes to the PLC program"
        ]
      ],
      "hero": {
        "src": "images/changeover-machine.jpg",
        "cap": "The volumetric filling machine"
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "Piston stroke sets the filling volume, and stroke is controlled by a magnetic reed switch mounted on the cylinder via an adjustable screw. At every changeover, operators physically repositioned that switch to move between full stroke and the required filling stroke, roughly 6 to 7 minutes each time, on a line running at about 120 bottles per minute."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Designed and implemented a bypass switching system that removes manual adjustment",
            "Enabled instant switching between full stroke and preset filling stroke",
            "Integrated additional reed switches to simplify cylinder control",
            "Reorganised and tagged the wiring to cut wrench time and improve access"
          ]
        },
        {
          "h": "Design rationale",
          "p": [
            "A bypass switch toggles between the adjustable reed switch and a fixed end-position reed switch, so the machine moves between two predefined stroke positions without anyone relocating a sensor. The PLC program was left completely untouched, because it responds to the input signal regardless of which physical switch produced it. Keeping the control logic out of scope is what made this cheap, robust, and deployable inside a shift."
          ]
        }
      ],
      "results": [
        "Changeover time cut by 6 minutes per product change",
        "Machine availability improved on a high-speed line",
        "Maintenance effort reduced and operator access improved"
      ],
      "tools": [
        "PLC-controlled systems",
        "Pneumatic cylinders",
        "Magnetic reed switches",
        "Electrical control circuits",
        "Changeover reduction",
        "SMED thinking"
      ],
      "note": "",
      "gallery": [
        {
          "src": "images/changeover-wiring.jpg",
          "cap": "Wiring and selector switch installation"
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "rolls",
      "nav": "Chinese rolls line",
      "tag": "Academic",
      "title": "Fully Automated Chinese Rolls Production Line",
      "sub": "Electro-pneumatic and PLC system design",
      "meta": [
        [
          "Role",
          "Circuit design, PLC logic, documentation"
        ],
        [
          "Module",
          "Industrial Automation"
        ],
        [
          "Where",
          "University of Ruhuna"
        ],
        [
          "Type",
          "Team project"
        ]
      ],
      "lead": "An end-to-end automation concept for a food production line, covering every stage from pastry sheet preparation through to final packing.",
      "metrics": [
        [
          "Full line",
          "automation sequence simulated"
        ],
        [
          "AC16SOT/P",
          "Haiwell PLC selected"
        ]
      ],
      "hero": {
        "src": "images/rolls-layout.jpg",
        "cap": "Process layout across the full line"
      },
      "sections": [
        {
          "h": "The brief",
          "p": [
            "Automate a complete Chinese rolls production line, combining mechanical systems, PLC control and electro-pneumatics, with the goal of raising efficiency, hygiene and consistency at production scale."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Mapped and configured the full process sequence",
            "Designed the electro-pneumatic control circuit in Festo FluidSim",
            "Selected the PLC, sensors and actuators for each stage",
            "Developed ladder logic in Haiwell Happy",
            "Simulated and validated system operation, and compiled the technical report and diagrams"
          ]
        }
      ],
      "results": [
        "Validated sequence covering filling, folding, rolling, frying and batching",
        "Complete electro-pneumatic circuit and ladder logic package delivered",
        "Practical experience selecting sensors and actuators against real constraints"
      ],
      "tools": [
        "Festo FluidSim",
        "Haiwell Happy",
        "Haiwell AC16SOT/P PLC",
        "Ladder logic",
        "Electro-pneumatics",
        "Sensor and actuator selection"
      ],
      "note": "",
      "gallery": [
        {
          "src": "images/rolls-circuit.jpg",
          "cap": "Electro-pneumatic circuit diagram",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "sprinkler",
      "nav": "Spice sprinkler",
      "tag": "Internship",
      "title": "Vibrating Spice Sprinkler Machine",
      "sub": "Design, fabrication and trial",
      "meta": [
        [
          "Role",
          "Design contributor, CAD, trials"
        ],
        [
          "Company",
          "Ceylon Biscuits Limited"
        ],
        [
          "Requested by",
          "Chief Engineer"
        ],
        [
          "Period",
          "Jun – Aug 2024"
        ]
      ],
      "lead": "A vibrating-plate spice applicator designed to replace a roller-brush system that clogged with spice clumps and distributed unevenly over the biscuit line.",
      "metrics": [],
      "hero": {
        "src": "images/sprinkler-built.jpg",
        "cap": "The fabricated vibrating conveyor under trial"
      },
      "sections": [
        {
          "h": "The problem and the design",
          "p": [
            "The existing roller-brush applicator needed constant cleaning as spice clumped on the brush, and large lumps dropped onto the biscuits. The engineering team initiated a vibrating-plate alternative and I was asked to contribute.",
            "The design used a stainless-steel plate driven by a horizontal vibrator. A 2×2 steel box-bar support structure damped unwanted vibration; a triangular plate replaced the rectangular one to improve spread; two slots took an adjustable knife mechanism to control spice flow; and the plate was aligned with the vibrator direction, feeding spice at the vibrator end rather than mid-plate. The full structure was modelled in SolidWorks before fabrication."
          ]
        },
        {
          "h": "What happened in testing",
          "p": [
            "Trials with the red spice mix initially showed uneven distribution. After iterating on vibration frequency, amplitude and plate orientation, we achieved uniform distribution.",
            "Onion powder behaved differently. It adhered to the plate and accumulated, degrading distribution over time. Despite repeated design adjustments the problem persisted, and the team reverted to the roller-brush method while tackling its clogging separately."
          ]
        },
        {
          "h": "What I took from it",
          "p": [
            "A working understanding of how bulk solids behave under vibration, real experience of iterative design under uncertainty, and the judgement to recognise when a limitation is fundamental to the approach rather than something another iteration will fix."
          ]
        }
      ],
      "results": [],
      "tools": [
        "SolidWorks",
        "Mechanical design",
        "Vibration behaviour",
        "Fabrication",
        "Design iteration",
        "Trial and validation"
      ],
      "note": "",
      "gallery": [
        {
          "src": "images/sprinkler-cad.jpg",
          "cap": "SolidWorks model of the plate assembly",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "stacking",
      "nav": "Biscuit stacking mechanism",
      "tag": "Internship",
      "title": "Sandwich Biscuit Stacking Mechanism",
      "sub": "Concept design for the pile packing operation",
      "meta": [
        [
          "Role",
          "CAD design under the Factory Mechanical Engineer"
        ],
        [
          "Company",
          "Ceylon Biscuits Limited"
        ],
        [
          "Status",
          "Concept stage"
        ],
        [
          "Period",
          "Jun – Aug 2024"
        ]
      ],
      "lead": "A stacking mechanism able to handle premade cream sandwich biscuits for two-biscuit canteen packs, a capability the existing pile pack machine did not have.",
      "metrics": [],
      "hero": {
        "src": "images/stacking-iso.jpg",
        "cap": "Isometric view of the stacking mechanism",
        "diagram": true
      },
      "sections": [
        {
          "h": "The concept",
          "p": [
            "The existing stacking system could only handle regular biscuits. Working under Factory Mechanical Engineer Mr. Udaya Kumara, the concept separates biscuits fed into the magazine loader and opens gaps between them using conveyors running at different speeds. An inclined placement path using lugs and chain positions one biscuit on top of another, and twin chains replace a single chain to improve lug stability."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Designed the full CAD model of the stacking mechanism in SolidWorks",
            "Ran frequent design iterations to refine the mechanism geometry",
            "Modelled complex multi-part assemblies, a significant step up in CAD capability at the time"
          ]
        }
      ],
      "results": [],
      "tools": [
        "SolidWorks",
        "Mechanism design",
        "Conveyor systems",
        "Chain and lug drives",
        "Iterative CAD modelling"
      ],
      "note": "The machine remained at concept stage during the internship period; the design package was handed over for further development.",
      "gallery": [
        {
          "src": "images/stacking-closeup.jpg",
          "cap": "Close-up view",
          "diagram": true
        },
        {
          "src": "images/stacking-side.jpg",
          "cap": "Side view",
          "diagram": true
        },
        {
          "src": "images/stacking-top.jpg",
          "cap": "Top view",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "airtrap",
      "nav": "Air-trapping mechanism",
      "tag": "Internship",
      "title": "Air-Trapping Mechanism for a Vertical Form-Fill-Seal Machine",
      "sub": "Servo-driven design inside a tight envelope",
      "meta": [
        [
          "Role",
          "Concept and CAD design"
        ],
        [
          "Company",
          "Ceylon Biscuits Limited"
        ],
        [
          "Constraint",
          "150 × 150 × 500 mm available space"
        ],
        [
          "Period",
          "Jun – Aug 2024"
        ]
      ],
      "lead": "A compact mechanism that traps air inside biscuit packets before sealing, so packs leave the machine looking filled rather than shrunken.",
      "metrics": [
        [
          "150×150×500",
          "mm design envelope"
        ],
        [
          "1",
          "servo driving both wheels"
        ]
      ],
      "hero": {
        "src": "images/airtrap-cad.jpg",
        "cap": "CAD model of the air-trapping mechanism",
        "diagram": true
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "The horizontal sealing jaws close packets without trapping air, leaving shrunken packs with poor shelf appeal. The mechanism uses rotating half-wheels driven by a servo motor through a dual-sided timing belt."
          ]
        },
        {
          "h": "How it works",
          "p": [
            "Biscuits fill the packet. The flat faces of the half-wheels sit open as the packet passes, letting it retain air. Just before sealing, the half-wheels rotate to squeeze the packet, trapping the air and shaping the pack."
          ]
        },
        {
          "h": "Design features",
          "l": [
            "Servo motor control for precise wheel rotation timed against the sealing operation",
            "Dual-sided timing belt driving both half-wheels in synchronised motion from one motor",
            "Compact mounting structure fitting the 150 × 150 × 500 mm space available",
            "Full SolidWorks model built to verify clearance against existing machine components"
          ]
        }
      ],
      "results": [],
      "tools": [
        "SolidWorks",
        "Servo motor integration",
        "Timing belt drives",
        "Packaging machinery",
        "Space-constrained design",
        "Motion timing"
      ],
      "note": "Not implemented during the internship period, but the design established a workable approach to a long-standing presentation issue within tight spatial constraints.",
      "gallery": [
        {
          "src": "images/airtrap-top.jpg",
          "cap": "Top view without the motor",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    },
    {
      "id": "hopper",
      "nav": "Weigher hopper redesign",
      "tag": "Internship",
      "title": "Multihead Weigher Hopper Modification",
      "sub": "Reverse engineering and design adaptation",
      "meta": [
        [
          "Role",
          "Measurement, adaptation, CAD"
        ],
        [
          "Company",
          "Ceylon Biscuits Limited"
        ],
        [
          "Machines",
          "Simionato and ISHIDA weighers"
        ],
        [
          "Period",
          "Jun – Aug 2024"
        ]
      ],
      "lead": "Redesigned the hopper of a Simionato multihead weigher to reduce biscuit breakage from excessive drop height, benchmarking against the plant's newer ISHIDA unit.",
      "metrics": [],
      "hero": {
        "src": "images/hopper-comparison.jpg",
        "cap": "Existing hopper against the proposed design",
        "diagram": true
      },
      "sections": [
        {
          "h": "The problem",
          "p": [
            "A multihead weigher governs precise, efficient weighing ahead of packaging. Of the plant's two units, the Simionato machine showed noticeably higher biscuit breakage than the ISHIDA machine, traced to hopper geometry and the resulting drop height."
          ]
        },
        {
          "h": "What I did",
          "l": [
            "Measured the hoppers on both machines and calculated the height differences",
            "Scaled and adapted the ISHIDA hopper geometry to the Simionato mounting requirements",
            "Modelled the modified hopper in SolidWorks against dimensional and installation constraints"
          ]
        }
      ],
      "results": [],
      "tools": [
        "SolidWorks",
        "Reverse engineering",
        "Design scaling",
        "Measurement and benchmarking",
        "Packaging equipment"
      ],
      "note": "The redesigned hopper was not fabricated within the internship period. The work built practical skill in measurement technique, design scaling, and adapting a proven solution to a different machine.",
      "gallery": [
        {
          "src": "images/hopper-cad.jpg",
          "cap": "Proposed hopper CAD model",
          "diagram": true
        }
      ],
      "visibility": "Published",
      "featured": false
    }
  ],
  "info": {
    "creamline": {
      "status": "Industrial implementation",
      "disc": [
        "Automation",
        "Process Improvement",
        "Manufacturing",
        "Maintenance"
      ],
      "type": "Industrial"
    },
    "cartesian": {
      "status": "Design completed",
      "disc": [
        "Mechanical Design",
        "Manufacturing"
      ],
      "type": "Freelance"
    },
    "glove": {
      "status": "Working pilot prototype",
      "disc": [
        "Automation",
        "Mechanical Design",
        "Embedded Systems",
        "Simulation"
      ],
      "type": "Academic",
      "review": "The 0.001 psi figure is a stated measurement requirement; experimental accuracy and final controller configuration should be confirmed before claiming a validated specification."
    },
    "boxmachine": {
      "status": "Design & simulation",
      "disc": [
        "Mechanical Design",
        "Automation",
        "Simulation",
        "Manufacturing"
      ],
      "type": "Academic",
      "review": "Cycle time and costs are design estimates, not measured production results. FEA factors of safety are specific to each simulated component."
    },
    "sorting": {
      "status": "Working demonstration",
      "disc": [
        "Automation",
        "Mechanical Design",
        "Manufacturing"
      ],
      "type": "Academic"
    },
    "labsa": {
      "status": "Industrial implementation",
      "disc": [
        "Automation",
        "Process Improvement",
        "Manufacturing"
      ],
      "type": "Industrial",
      "review": "Annual savings are estimated. Dosing accuracy and scrap factor are reported project results."
    },
    "changeover": {
      "status": "Industrial implementation",
      "disc": [
        "Automation",
        "Process Improvement",
        "Manufacturing",
        "Maintenance"
      ],
      "type": "Industrial"
    },
    "rolls": {
      "status": "Simulated concept",
      "disc": [
        "Automation",
        "Simulation",
        "Manufacturing"
      ],
      "type": "Academic"
    },
    "sprinkler": {
      "status": "Fabricated & trialled",
      "disc": [
        "Mechanical Design",
        "Manufacturing",
        "Process Improvement"
      ],
      "type": "Industrial"
    },
    "stacking": {
      "status": "Concept design",
      "disc": [
        "Mechanical Design",
        "Manufacturing"
      ],
      "type": "Industrial"
    },
    "airtrap": {
      "status": "Concept design",
      "disc": [
        "Mechanical Design",
        "Automation",
        "Manufacturing"
      ],
      "type": "Industrial"
    },
    "hopper": {
      "status": "Design completed",
      "disc": [
        "Mechanical Design",
        "Manufacturing",
        "Process Improvement"
      ],
      "type": "Industrial"
    }
  },
  "videos": {
    "creamline": [
      [
        "videos/cream-line-operation.mp4",
        "Actual cream filling line in operation"
      ]
    ],
    "glove": [
      [
        "https://youtu.be/sUWKrGSTWQY",
        "Marketing video"
      ]
    ],
    "boxmachine": [],
    "sorting": [],
    "labsa": [],
    "changeover": [],
    "rolls": [],
    "sprinkler": [],
    "stacking": [],
    "airtrap": [],
    "hopper": [],
    "cartesian": []
  },
  "pages": [
    {
      "id": "about",
      "nav": "About",
      "title": "About me",
      "sub": "Mechanical and manufacturing engineer | Design, automation and manufacturing",
      "lead": "I develop practical engineering solutions by combining mechanical design, industrial automation and manufacturing improvement.",
      "blocks": [
        {
          "h": "Who I am",
          "p": [
            "Mechanical and Manufacturing Engineering graduate, University of Ruhuna. Focused on machine design, automation, instrumentation and manufacturing improvement.",
            "Industrial experience through two FMCG manufacturing internships."
          ]
        },
        {
          "h": "What I work on",
          "chips": [
            "Machine design",
            "Industrial automation",
            "PLC and HMI programming",
            "Pneumatic and electro-pneumatic systems",
            "Instrumentation and sensors",
            "CAD and FEA",
            "Process improvement",
            "Maintenance engineering"
          ]
        },
        {
          "h": "Experience",
          "timeline": [
            {
              "when": "Dec 2026 – Present",
              "what": "Temporary Instructor",
              "where": "Department of Mechanical and Manufacturing Engineering, University of Ruhuna",
              "l": [
                "Contributing to undergraduate teaching and academic activities within the Department of Mechanical and Manufacturing Engineering."
              ],
              "logo": "images/profile-1797570820178-09gc5-whatsapp-image-2026-08-23-at-16-24-50.jpeg"
            },
            {
              "when": "Aug – Nov 2025",
              "what": "Intern, Automation Engineer",
              "where": "Hemas Consumer Brands",
              "l": [
                "Delivered automation and continuous-improvement projects on live FMCG production lines",
                "Developed and modified PLC and HMI control systems across Mitsubishi, Siemens and Allen-Bradley platforms",
                "Executed control panel wiring and instrumentation integration",
                "Applied TPM, RBM, CBM, Lean, TQM and 5S practices to equipment reliability"
              ],
              "logo": "images/profile-1796490111093-pjyd0-hcb.jpg"
            },
            {
              "when": "May – Aug 2024",
              "what": "Mechanical Engineering Trainee",
              "where": "Ceylon Biscuits Limited",
              "l": [
                "Maintained conveyors, gearboxes, boilers and packaging machines in a large-scale food plant",
                "Diagnosed pneumatic and electromechanical faults on live production lines",
                "Designed a vibrating conveyor for spice application and an air-entrapment reduction mechanism",
                "Managed maintenance planning and inventory control in SAP ERP"
              ],
              "logo": "images/profile-1796489194582-2c1ac-cbl-group-logo-png-seeklogo-487057.png"
            }
          ]
        },
        {
          "h": "Education",
          "timeline": [
            {
              "where": "University of Ruhuna",
              "what": "BSc.Eng. (Hons) in Mechanical and Manufacturing Engineering",
              "when": "2026",
              "l": [
                "Faculty of Engineering"
              ],
              "logo": "images/university-of-ruhuna.webp"
            },
            {
              "where": "St. Sylvester’s College, Kandy",
              "what": "G.C.E. Advanced Level, Physical Science",
              "when": "2015–2020",
              "l": [
                "2020 results: Physics A, Chemistry A, Combined Mathematics B"
              ],
              "logo": "images/st-sylvesters-college.webp"
            }
          ]
        },
        {
          "h": "Software",
          "chips": [
            "SolidWorks",
            "AutoCAD",
            "SolidCAM",
            "Onshape",
            "ANSYS",
            "MATLAB and Simulink",
            "JMAG Designer",
            "Festo FluidSim",
            "GX Works2",
            "GT Designer",
            "Haiwell Happy",
            "Linkage",
            "SAP ERP",
            "MS Project"
          ]
        },
        {
          "h": "Hardware and controls",
          "chips": [
            "Mitsubishi PLC",
            "Siemens PLC",
            "Allen-Bradley PLC",
            "Haiwell PLC",
            "IDEC",
            "Delta",
            "GOT1000 and GOT2000 HMI",
            "AC servo drives",
            "VFDs",
            "Keyence vision systems",
            "Sensors and instrumentation",
            "Control panel wiring",
            "PCB design",
            "STM32"
          ]
        },
        {
          "h": "Awards & Certifications",
          "l": [
            "CAD Vortex SOLIDWORKS Competition 2026, Champions",
            "Auto Mech PLC Competition 2026, Champions",
            "Lean Six Sigma Yellow Belt Certification, MF Treinamentos",
            "Highest weekly Kaizen score, cream filling line synchronization, Hemas 2025",
            "LABSA automation: record Kaizen score at the time, later surpassed in 2025"
          ],
          "logos": [
            "images/about-1796489543174-0el3q-mmess.png",
            "images/about-1796489550121-7pmme-mmess.png",
            "images/about-1796489488448-vpurn-oip.webp",
            "images/about-1796489374920-i45p0-hemas-consumer-brands-scaled.jpg",
            "images/about-1796489366500-vu5uq-hemas-consumer-brands-scaled.jpg"
          ]
        },
        {
          "h": "Outside the workshop",
          "l": [
            "President 2026, Vice President 2025 and Editor 2024, REF Media, Ruhuna Engineering Faculty Media Unit",
            "Editor 2024, Ruhuna Engineering Student Chapter of the IESL",
            "Student volunteer, Mehewara, Students' Union, Faculty of Engineering"
          ]
        }
      ]
    }
  ],
  "contact": [
    [
      "Email",
      "vspolgolla@icloud.com",
      "mailto:vspolgolla@icloud.com",
      "mail"
    ],
    [
      "Phone",
      "+94 77 208 0395",
      "tel:+94772080395",
      "phone"
    ],
    [
      "LinkedIn",
      "vidhura-polgolla",
      "https://www.linkedin.com/in/vidhura-polgolla/",
      "linkedin"
    ],
    [
      "Location",
      "Dambulla, Sri Lanka",
      "",
      "pin"
    ]
  ],
  "profile": {
    "name": "Vidhura Polgolla",
    "title": "Mechanical & Manufacturing Engineer",
    "footer": "Vidhura Polgolla, Mechanical & Manufacturing Engineering, University of Ruhuna",
    "footerLocation": "Dambulla, Sri Lanka",
    "heroProjects": [
      "glove",
      "boxmachine"
    ],
    "headline": "Practical engineering for modern manufacturing.",
    "summary": "Mechanical design · Industrial automation · Manufacturing improvement.",
    "available": true,
    "stats": [
      [
        "2",
        "industrial internships"
      ],
      [
        "LKR 1.2M",
        "estimated annual savings at Hemas"
      ],
      [
        "2",
        "CAD & PLC competition championships"
      ]
    ],
    "availabilityText": "Open to engineering opportunities",
    "contactNote": "Available now for design, automation, production and maintenance engineering roles, in Sri Lanka or abroad."
  },
  "blogPosts": [
    {
      "id": "post-mxa2qogb-34dmg",
      "title": "Cracking the First Law of Thermodynamics: \"The Secret Code\"",
      "summary": "A detective-style mystery short film created for a first-year engineering assignment at the University of Ruhuna, illustrating everyday energy conversions and the conservation of energy.",
      "category": "Engineering & Creative Media",
      "date": "2023-01-02",
      "tags": [
        "Thermodynamics",
        "First Law of Thermodynamics",
        "Energy Conversion",
        "Short Film",
        "University of Ruhuna"
      ],
      "blocks": [
        {
          "type": "text",
          "text": "One of the standout moments of my first year in Mechanical and Manufacturing Engineering at the University of Ruhuna was turning core engineering theory into a short film. For our assignment on the practical applications of the first law of thermodynamics, my team and I created \"The Secret Code,\" a detective-style mystery built around decoding a scientist's safe lock. I collaborated with teammates Thasmitha Thiruchelvam, Sanjana Fernando, Kuhajan Vanniyasingam, and Ruchira Lakshan under the guidance of Dr. Thilini De Silva to brainstorm, film, and edit the story."
        },
        {
          "type": "youtube",
          "url": "https://youtu.be/S1nLwZ2Rdu4",
          "caption": " The Secret Code - A short movie about Applications of the First Law of Thermodynamics"
        },
        {
          "type": "heading",
          "text": "What the film illustrates"
        },
        {
          "type": "text",
          "text": "In the key deduction scene, the detective cracks the scientist's combination lock by linking everyday observations to the First Law of Thermodynamics, which states that energy cannot be created or destroyed, only transformed from one form to another. Starting with fuel combusting inside a car engine (chemical to mechanical energy), the clues move to a roadside drummer striking a drum kit (mechanical to sound energy), a microphone capturing the beat (sound to electrical energy), and colorful stage lights illuminating in sync (electrical to light energy). Building this narrative taught me that translating abstract equations into relatable visual storytelling makes engineering concepts far easier to grasp and remember."
        }
      ],
      "cover": "images/blog-1796455908514-052ec-tsc.webp",
      "coverAlt": "The Secret Code Cover",
      "visibility": "Published",
      "featured": true
    }
  ],
  "settings": {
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
        "visible": true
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
    }
  },
  "milestones": [],
  "cadIds": [
    "cartesian",
    "boxmachine"
  ]
};
