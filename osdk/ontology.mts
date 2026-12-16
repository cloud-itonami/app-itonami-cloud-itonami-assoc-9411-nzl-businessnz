import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objIndustryAssociation = defineObject({
  apiName: "IndustryAssociation",
  displayName: "Industry Association",
  pluralDisplayName: "Industry Associations",
  description: "A registered industry or professional membership organisation aligned to ISIC 9411, such as BusinessNZ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officialName: str(),
    isicCode: str(),
    iso3166Country: str(),
    foundedYear: int(),
    membershipCount: int(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "An institutional rule or code of conduct published by an industry association for self-regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembershipRecord = defineObject({
  apiName: "MembershipRecord",
  displayName: "Membership Record",
  pluralDisplayName: "Membership Records",
  description: "An institutional fact recording an entity's membership status within an industry association.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberEntityName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    status: str(),
    annualDuesAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceBody = defineObject({
  apiName: "GovernanceBody",
  displayName: "Governance Body",
  pluralDisplayName: "Governance Bodys",
  description: "A board, council, or committee within an industry association responsible for oversight and rule-making.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    bodyType: str(),
    memberCount: int(),
    termLengthMonths: int(),
    lastConvenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation derived from a regulatory rule that member entities must fulfil.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    frequency: str(),
    penaltyDescription: str(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogCoverageEntry = defineObject({
  apiName: "CatalogCoverageEntry",
  displayName: "Catalog Coverage Entry",
  pluralDisplayName: "Catalog Coverage Entrys",
  description: "A record indicating whether a specific association has spec-basis coverage in the catalog, ensuring no fabrication of absent associations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    hasSpecBasis: bool(),
    coverageSource: str(),
    lastAssessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssociationPublishesRule = defineLink({
  apiName: "associationPublishesRule",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "publishedRules",
      displayName: "publishedRules",
      pluralDisplayName: "publishedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "publishingAssociation",
      displayName: "publishingAssociation",
      pluralDisplayName: "publishingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationMaintainsMembership = defineLink({
  apiName: "associationMaintainsMembership",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "membershipRecords",
      displayName: "membershipRecords",
      pluralDisplayName: "membershipRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMembershipRecord,
    metadata: {
      apiName: "maintainingAssociation",
      displayName: "maintainingAssociation",
      pluralDisplayName: "maintainingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationOperatesGovernance = defineLink({
  apiName: "associationOperatesGovernance",
  one: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "governanceBodies",
      displayName: "governanceBodies",
      pluralDisplayName: "governanceBodies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceBody,
    metadata: {
      apiName: "operatingAssociation",
      displayName: "operatingAssociation",
      pluralDisplayName: "operatingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleDerivesObligation = defineLink({
  apiName: "ruleDerivesObligation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "derivingRule",
      displayName: "derivingRule",
      pluralDisplayName: "derivingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogAssessesAssociation = defineLink({
  apiName: "catalogAssessesAssociation",
  one: {
    object: objCatalogCoverageEntry,
    metadata: {
      apiName: "assessedAssociation",
      displayName: "assessedAssociation",
      pluralDisplayName: "assessedAssociation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryAssociation,
    metadata: {
      apiName: "coverageEntries",
      displayName: "coverageEntries",
      pluralDisplayName: "coverageEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyAssociationFacts = defineCreateObjectAction({
  objectType: objIndustryAssociation,
  apiName: "verify-association-facts",
  displayName: "Verify Association Facts",
  description: "Re-validate the institutional facts of an association record against the authoritative source, updating the lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialName: reqStr(),
    isicCode: reqStr(),
    iso3166Country: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "classify-regulatory-rule",
  displayName: "Classify Regulatory Rule",
  description: "Assign or update the ruleCategory classification for a regulatory rule based on its content and scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMembershipStatus = defineCreateObjectAction({
  objectType: objMembershipRecord,
  apiName: "update-membership-status",
  displayName: "Update Membership Status",
  description: "Record a change in membership status (active, lapsed, resigned) for a membership record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberEntityName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceMeeting = defineCreateObjectAction({
  objectType: objGovernanceBody,
  apiName: "record-governance-meeting",
  displayName: "Record Governance Meeting",
  description: "Log a new governance body meeting occurrence, updating the lastConvenedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bodyName: reqStr(),
    bodyType: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessCatalogCoverage = defineCreateObjectAction({
  objectType: objCatalogCoverageEntry,
  apiName: "assess-catalog-coverage",
  displayName: "Assess Catalog Coverage",
  description: "Perform or re-perform a coverage assessment for an association, determining whether spec-basis exists in the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    associationName: reqStr(),
    hasSpecBasis: reqBool(),
    coverageSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
