export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166kormarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kor" as const;
export const ONTOLOGY_DISPLAY_NAME = "South Korea Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the public-sector market-entry, statute, and regional-culture catalog for South Korea (ISO3166 KOR), ensuring every catalog entry carries verified provenance and spec-basis before publication." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-kor-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteRecord": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "RegistryRecord": "entityId",
  "ComplianceGovernor": "entityId",
  "ProvenanceAudit": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-provenance": {
    "objectType": "StatuteRecord",
    "primaryKey": "entityId"
  },
  "verify-culture-provenance": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "register-market-entry-entity": {
    "objectType": "RegistryRecord",
    "primaryKey": "entityId"
  },
  "run-provenance-audit": {
    "objectType": "ProvenanceAudit",
    "primaryKey": "entityId"
  },
  "deactivate-registry-record": {
    "objectType": "RegistryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
