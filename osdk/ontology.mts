import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-kor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A single statute or regulation entry in the South Korean compliance catalog, keyed by uppercase ISO3 code, with mandatory source-URL provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    statuteTitle: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    specBasisVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single regional-culture catalog item (national dish, protected product, craft, festival, heritage site, etc.) for South Korea, with mandatory source provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    itemName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the public-sector market-entry compliance workflow for a given entity, tracked through the governor contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    governorStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryRecord = defineObject({
  apiName: "RegistryRecord",
  displayName: "Registry Record",
  pluralDisplayName: "Registry Records",
  description: "An entity registered in the market-entry registry, representing a public-sector procurement participant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    entityName: str(),
    iso3Code: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The market-entry compliance governor responsible for enforcing contract invariants across statute, culture, and registry domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3Code: str(),
    contractVersion: str(),
    lastEnforcementAt: ts(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceAudit = defineObject({
  apiName: "ProvenanceAudit",
  displayName: "Provenance Audit",
  pluralDisplayName: "Provenance Audits",
  description: "An audit record verifying that a catalog entry (statute or culture) was sourced from a URL that was actually fetched and read.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetEntryId: str(),
    sourceUrl: str(),
    fetchedAt: ts(),
    contentHash: str(),
    auditPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatuteBelongsToCountry = defineLink({
  apiName: "statuteBelongsToCountry",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "governedStatutes",
      displayName: "governedStatutes",
      pluralDisplayName: "governedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureEntryBelongsToCountry = defineLink({
  apiName: "cultureEntryBelongsToCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "governedCultureEntries",
      displayName: "governedCultureEntries",
      pluralDisplayName: "governedCultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governingEntityRef2",
      displayName: "governingEntityRef2",
      pluralDisplayName: "governingEntityRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryRecordHasPhases = defineLink({
  apiName: "registryRecordHasPhases",
  one: {
    object: objRegistryRecord,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvenanceAuditCoversEntry = defineLink({
  apiName: "provenanceAuditCoversEntry",
  one: {
    object: objProvenanceAudit,
    metadata: {
      apiName: "auditedStatutes",
      displayName: "auditedStatutes",
      pluralDisplayName: "auditedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvenanceAuditCoversCultureEntry = defineLink({
  apiName: "provenanceAuditCoversCultureEntry",
  one: {
    object: objProvenanceAudit,
    metadata: {
      apiName: "auditedCultureEntries",
      displayName: "auditedCultureEntries",
      pluralDisplayName: "auditedCultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatuteProvenance = defineCreateObjectAction({
  objectType: objStatuteRecord,
  apiName: "verify-statute-provenance",
  displayName: "Verify Statute Provenance",
  description: "Fetches the cited source URL for a statute record, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    statuteTitle: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureProvenance = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "verify-culture-provenance",
  displayName: "Verify Culture Entry Provenance",
  description: "Fetches the cited source URL for a culture catalog entry, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    itemName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Marks the current market-entry phase as completed and transitions to the next phase in the workflow, updating the governor contract status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Creates a new registry record for a public-sector procurement participant, assigning a registration number and initializing the phase workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityName: reqStr(),
    iso3Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunProvenanceAudit = defineCreateObjectAction({
  objectType: objProvenanceAudit,
  apiName: "run-provenance-audit",
  displayName: "Run Provenance Audit",
  description: "Initiates a provenance audit for a catalog entry by fetching the source URL, computing a content hash, and recording the audit result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetEntryId: reqStr(),
    sourceUrl: reqStr(),
    fetchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRegistryRecord = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "deactivate-registry-record",
  displayName: "Deactivate Registry Record",
  description: "Sets isActive to false on a registry record, halting further market-entry phase progression for the entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityName: reqStr(),
    iso3Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
