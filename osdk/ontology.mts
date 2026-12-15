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
  description: "Common governed interface for cloud-itonami/app-itonami-vin-actor under ADR-2608130100 and ADR-0093.",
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

export const objVinAttestationGate = defineObject({
  apiName: "VinAttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A required attestation that must be present before the planner emits any effect; the gate is the sole authority for allowing or denying a cell invocation.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    isSatisfied: bool(),
    satisfiedAt: ts(),
    requiredForEffect: bool(),
    invocationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlannerEffect = defineObject({
  apiName: "PlannerEffect",
  displayName: "Planned Effect",
  pluralDisplayName: "Planned Effects",
  description: "A single :mst/put-record effect produced by the planner when all attestation gates are satisfied; represents the planned mutation against the storage profile.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectType: str(),
    recordKey: str(),
    payloadHash: str(),
    emittedAt: ts(),
    isEmitted: bool(),
    invocationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellInvocation = defineObject({
  apiName: "CellInvocation",
  displayName: "Cell Invocation",
  pluralDisplayName: "Cell Invocations",
  description: "An incoming invocation of the vin-actor cell, representing the request to plan effects for a VIN-related operation.",
  primaryKeyPropertyApiName: "invocationId",
  titlePropertyApiName: "invocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    invocationId: str(),
    vinValue: str(),
    invokedAt: ts(),
    invocationSource: str(),
    isDenied: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfileChunk = defineObject({
  apiName: "StorageProfileChunk",
  displayName: "Storage Profile Chunk",
  pluralDisplayName: "Storage Profile Chunks",
  description: "A chunk of the :kotoba/local-agent-kagi-chunks-v1 storage profile, representing a segment of the local agent's key-value store configuration.",
  primaryKeyPropertyApiName: "chunkId",
  titlePropertyApiName: "chunkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chunkId: str(),
    chunkIndex: int(),
    chunkSizeBytes: int(),
    isVerified: bool(),
    verifiedAt: ts(),
    effectId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifestEntry = defineObject({
  apiName: "ActorManifestEntry",
  displayName: "Actor Manifest Entry",
  pluralDisplayName: "Actor Manifest Entrys",
  description: "A single entry from the actor-manifest.jsonld declaring capabilities, triggers, runtime, or pipelines for the vin-actor boundary.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryType: str(),
    entryLabel: str(),
    isActive: bool(),
    declaredAt: ts(),
    fragmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocumentFragment = defineObject({
  apiName: "DidDocumentFragment",
  displayName: "DID Document Fragment",
  pluralDisplayName: "DID Document Fragments",
  description: "A fragment from the published .well-known/did.json, representing a verifiable identity declaration for the vin-actor boundary.",
  primaryKeyPropertyApiName: "fragmentId",
  titlePropertyApiName: "fragmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fragmentId: str(),
    didValue: str(),
    verificationMethodCount: int(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInvocationRequiresGates = defineLink({
  apiName: "invocationRequiresGates",
  one: {
    object: objCellInvocation,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVinAttestationGate,
    metadata: {
      apiName: "invocationsRequiring",
      displayName: "invocationsRequiring",
      pluralDisplayName: "invocationsRequiring",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkInvocationProducesEffects = defineLink({
  apiName: "invocationProducesEffects",
  one: {
    object: objCellInvocation,
    metadata: {
      apiName: "producedEffects",
      displayName: "producedEffects",
      pluralDisplayName: "producedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlannerEffect,
    metadata: {
      apiName: "producingInvocation",
      displayName: "producingInvocation",
      pluralDisplayName: "producingInvocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "invocationId",
});

export const linkEffectTargetsChunk = defineLink({
  apiName: "effectTargetsChunk",
  one: {
    object: objPlannerEffect,
    metadata: {
      apiName: "targetedChunks",
      displayName: "targetedChunks",
      pluralDisplayName: "targetedChunks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfileChunk,
    metadata: {
      apiName: "targetingEffects",
      displayName: "targetingEffects",
      pluralDisplayName: "targetingEffects",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "effectId",
});

export const linkManifestDeclaresCapability = defineLink({
  apiName: "manifestDeclaresCapability",
  one: {
    object: objActorManifestEntry,
    metadata: {
      apiName: "declaredInvocations",
      displayName: "declaredInvocations",
      pluralDisplayName: "declaredInvocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellInvocation,
    metadata: {
      apiName: "declaringManifestEntry",
      displayName: "declaringManifestEntry",
      pluralDisplayName: "declaringManifestEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkDidFragmentIdentifiesActor = defineLink({
  apiName: "didFragmentIdentifiesActor",
  one: {
    object: objDidDocumentFragment,
    metadata: {
      apiName: "identifiedEntries",
      displayName: "identifiedEntries",
      pluralDisplayName: "identifiedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestEntry,
    metadata: {
      apiName: "identifyingFragment",
      displayName: "identifyingFragment",
      pluralDisplayName: "identifyingFragment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fragmentId",
});

export const actionVerifyAttestationGate = defineCreateObjectAction({
  objectType: objVinAttestationGate,
  apiName: "verify-attestation-gate",
  displayName: "Verify Attestation Gate",
  description: "Marks an attestation gate as satisfied, updating isSatisfied and satisfiedAt. This is a prerequisite for any effect emission.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    isSatisfied: reqBool(),
    satisfiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitPlannerEffect = defineCreateObjectAction({
  objectType: objPlannerEffect,
  apiName: "emit-planner-effect",
  displayName: "Emit Planner Effect",
  description: "Emits a planned :mst/put-record effect by setting isEmitted to true and recording emittedAt. Blocked if any required gate is unsatisfied.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectType: reqStr(),
    recordKey: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDenyCellInvocation = defineCreateObjectAction({
  objectType: objCellInvocation,
  apiName: "deny-cell-invocation",
  displayName: "Deny Cell Invocation",
  description: "Denies an incoming cell invocation by setting isDenied to true, preventing any effect emission for this invocation.",
  status: "active",
  parameterConfiguration: {
    invocationId: reqStr(),
    vinValue: reqStr(),
    invokedAt: reqTs(),
    invocationSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStorageChunk = defineCreateObjectAction({
  objectType: objStorageProfileChunk,
  apiName: "verify-storage-chunk",
  displayName: "Verify Storage Chunk",
  description: "Marks a storage profile chunk as verified, setting isVerified to true and recording verifiedAt.",
  status: "active",
  parameterConfiguration: {
    chunkId: reqStr(),
    chunkIndex: reqInt(),
    chunkSizeBytes: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateManifestEntry = defineCreateObjectAction({
  objectType: objActorManifestEntry,
  apiName: "activate-manifest-entry",
  displayName: "Activate Manifest Entry",
  description: "Activates a manifest entry by setting isActive to true, enabling the associated capability, trigger, runtime, or pipeline.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    entryType: reqStr(),
    entryLabel: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDidFragment = defineCreateObjectAction({
  objectType: objDidDocumentFragment,
  apiName: "publish-did-fragment",
  displayName: "Publish DID Fragment",
  description: "Publishes a DID document fragment by setting isPublished to true and recording publishedAt.",
  status: "active",
  parameterConfiguration: {
    fragmentId: reqStr(),
    didValue: reqStr(),
    verificationMethodCount: reqInt(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
