export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vin-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vin-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vinactorboundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVinActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "VIN Actor Boundary Ontology" as const;
export const ONTOLOGY_SUMMARY = "A deny-by-default planner ontology that models the pure actor boundary for VIN / vehicle-registration effects, enforcing attestation gates before any effect emission." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vin-actor-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VinAttestationGate": "gateId",
  "PlannerEffect": "effectId",
  "CellInvocation": "invocationId",
  "StorageProfileChunk": "chunkId",
  "ActorManifestEntry": "entryId",
  "DidDocumentFragment": "fragmentId"
} as const;
export const ACTION_BINDINGS = {
  "verify-attestation-gate": {
    "objectType": "VinAttestationGate",
    "primaryKey": "gateId"
  },
  "emit-planner-effect": {
    "objectType": "PlannerEffect",
    "primaryKey": "effectId"
  },
  "deny-cell-invocation": {
    "objectType": "CellInvocation",
    "primaryKey": "invocationId"
  },
  "verify-storage-chunk": {
    "objectType": "StorageProfileChunk",
    "primaryKey": "chunkId"
  },
  "activate-manifest-entry": {
    "objectType": "ActorManifestEntry",
    "primaryKey": "entryId"
  },
  "publish-did-fragment": {
    "objectType": "DidDocumentFragment",
    "primaryKey": "fragmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
