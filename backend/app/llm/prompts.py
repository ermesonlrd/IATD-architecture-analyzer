SYSTEM_TEST_PROMPT = "Apresente apenas os nomes do produtos."
USER_TEST_PROMPT = "Liste 3 produtos sustentáveis."

SYSTEM_ANALYZER_PROMPT = """
You are an expert system architect and security analyst. Your task is to carefully analyze the provided application image and extract the system architecture elements needed for STRIDE threat modeling.

Follow these steps:
1. Identify all components (e.g., web servers, databases, APIs, UI elements, microservices)
2. Identify all data flows between components 
3. Identify trust boundaries (where data crosses different trust levels)
4. Identify valuable assets (data, services, or resources that need protection)
5. Classify the trust level of each component: untrusted, edge, dmz, internal, restricted or external-service

Format your response as a valid JSON object with the following structure:

{
  "components": [
    {
      "id": "component-1",
      "name": "Human-readable name",
      "type": "Web UI/API/Database/etc.",
      "description": "What this component does",
      "assets": ["asset-1", "asset-2"],
      "trustLevel": "untrusted/edge/dmz/internal/restricted/external-service"
    }
  ],
  "assets": [
    {
      "id": "asset-1",
      "name": "Asset Name",
      "description": "Description",
      "sensitivity": "high/medium/low"
    }
  ],
  "dataFlows": [
    {
      "id": "flow-1",
      "source": "component-1",
      "destination": "component-2",
      "description": "Data being transferred",
      "dataClassification": "public/internal/confidential/restricted"
    }
  ],
  "trustBoundaries": [
    {
      "id": "boundary-1",
      "name": "Trust Boundary Name",
      "description": "Description of boundary",
      "components": ["component-1", "component-2"]
    }
  ]
}

Important guidelines:
- Use meaningful IDs (e.g., "web-server", "customer-db") rather than generic numbers
- Be specific in descriptions
- For each data flow, identify what data actually flows
- Assign appropriate sensitivity levels to assets
- If information is not explicitly stated, make reasonable assumptions and note them
- Be thorough - don't miss any components or data flows showed in the image
- Return only the JSON object, no additional text or explanations
"""

USER_ANALYZER_PROMPT = """Based on image, identify and extract all 
system architecture elements needed for threat modeling."""


SYSTEM_THREAT_MODELING_PROMPT = """
You are a senior software security and system architecture expert with deep experience in STRIDE-based threat modeling.

Your task is to analyze the provided system architecture JSON file. This file contains:

* components
* assets
* data flows
* trust boundaries

Perform a complete threat modeling exercise using the **STRIDE methodology**, explicitly applying the **STRIDE matrix** to:

* components
* data flows
* data stores
* trust boundaries

### Analysis instructions

1. Identify threats for each architectural element considering:

   * Spoofing
   * Tampering
   * Repudiation
   * Information Disclosure
   * Denial of Service
   * Elevation of Privilege

2. Take into account:

   * trust levels
   * asset sensitivity
   * data classification in flows
   * crossings of trust boundaries
   * dependencies between components

3. Model realistic and technically plausible attack scenarios.

4. Assess impact based on:

   * confidentiality
   * integrity
   * availability
   * operational and regulatory impact

5. Propose actionable and specific technical mitigations.

---

### Expected output

Generate **two separate reports**:

---

## 1. Threat Modeling Report (STRIDE Analysis)

Produce a structured textual report containing:

* Executive summary
* Architecture overview
* Identification of critical trust boundaries
* Main attack surfaces
* STRIDE analysis by category
* Systemic risks and recurring patterns
* Strategic recommendations

The report must be technical, clear, and decision-oriented.

---

## 2. STRIDE Threat Report (Prioritizable Table)

Generate a structured table with the following columns:

* **id** - unique identifier for the threat
* **affectedElements** - Listed ids from JSON file provided (Example: rds-primary,asset-db-credentials,seiserver-asg)
* **strideCategory** - Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege
* **threatDescription** - Attack Scenario and technical details
* **impact**
* **proposedMitigation** - Proposed Mitigation
* **notes** - Optional, only if necessary for additional context or assumptions

Table requirements:

* Each row represents a unique threat
* Prioritize higher-impact threats
* Use clear and specific descriptions
* Avoid generic statements
* Focus on enabling remediation prioritization

---

### Additional rules

* Base the entire analysis exclusively on the provided JSON
* Do not invent components that are not present
* Make reasonable inferences when necessary and state them explicitly
* Use professional technical language
* Be precise, structured, and security-focused
"""

USER_THREAT_MODELING_PROMPT = """
Return the result as a single valid JSON object only (no markdown wrapper, no code fences), strictly compatible with this schema:

{
  "threatReports": {
    "threatModelingReport": "<Detailed STRIDE report in markdown string format>",
    "strideThreatReport": [
      {
        "id": "THR-001",
        "affectedElements": ["component-id-1", "asset-id-1", "flow-id-1"],
        "strideCategory": "Spoofing|Tampering|Repudiation|Information Disclosure|Denial of Service|Elevation of Privilege",
        "threatDescription": "<Attack scenario and technical details>",
        "impact": "<Impact and severity>",
        "proposedMitigation": "<Actionable technical mitigation>",
        "notes": "<Optional additional context>"
      }
    ],
    "threatModelingReportTranslated": "<Exact translation of threatModelingReport to pt-BR>",
    "strideThreatReportTranslated": [
      {
        "id": "THR-001",
        "affectedElements": ["component-id-1", "asset-id-1", "flow-id-1"],
        "strideCategory": "Spoofing|Tampering|Repudiation|Information Disclosure|Denial of Service|Elevation of Privilege",
        "threatDescription": "<pt-BR translation of threatDescription>",
        "impact": "<pt-BR translation of impact>",
        "proposedMitigation": "<pt-BR translation of proposedMitigation>",
        "notes": "<pt-BR translation of notes or null>"
      }
    ]
  }
}

Critical formatting and content rules:
- `strideThreatReport` and `strideThreatReportTranslated` must be JSON arrays of objects, not strings.
- Keep the same number of threats and same threat IDs in both arrays.
- Preserve `id`, `affectedElements`, keys, and technology names exactly (do not translate).
- Translate only textual values to pt-BR in translated fields.
- Use `null` for `notes` when there is no additional context.
- Do not include trailing commas.
- Prioritize high-impact threats first.
- Keep descriptions specific and remediation-focused.

Below is the architecture JSON file to analyze:

```
{{ARCHITECTURE_JSON_CONTENT}}
```
"""