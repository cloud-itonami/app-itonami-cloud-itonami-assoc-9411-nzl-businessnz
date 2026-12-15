export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-nzl-businessnz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.assoc9411nzlbusinessnz" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411NzlBu" as const;
export const ONTOLOGY_DISPLAY_NAME = "BusinessNZ Industry Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference archive catalog of institutional facts for Business New Zealand (ISIC 9411), recording industry self-regulatory rules, membership, and governance structures without executing any a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/assoc-9411-nzl-businessnz-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryAssociation": "entityId",
  "RegulatoryRule": "entityId",
  "MembershipRecord": "entityId",
  "GovernanceBody": "entityId",
  "ComplianceObligation": "entityId",
  "CatalogCoverageEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-association-facts": {
    "objectType": "IndustryAssociation",
    "primaryKey": "entityId"
  },
  "classify-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "update-membership-status": {
    "objectType": "MembershipRecord",
    "primaryKey": "entityId"
  },
  "record-governance-meeting": {
    "objectType": "GovernanceBody",
    "primaryKey": "entityId"
  },
  "assess-catalog-coverage": {
    "objectType": "CatalogCoverageEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
