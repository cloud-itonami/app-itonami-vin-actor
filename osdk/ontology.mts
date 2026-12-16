import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorManifestEntry = defineObject({
  apiName: "ActorManifestEntry",
  displayName: "Actor Manifest Entry",
  pluralDisplayName: "Actor Manifest Entrys",
  description: "A tracked declaration entry within the actor-manifest.jsonld, describing capabilities, triggers, runtime, or pipeline segments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryKind: str(),
    manifestDigest: str(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellInvocation = defineObject({
  apiName: "CellInvocation",
  displayName: "Cell Invocation",
  pluralDisplayName: "Cell Invocations",
  description: "An inbound invocation request targeting a Murakumo cell, representing the unit of work the actor must evaluate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invocationPayload: str(),
    vinIdentifier: str(),
    invokedAt: ts(),
    isDenied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlannerEffect = defineObject({
  apiName: "PlannerEffect",
  displayName: "Planner Effect",
  pluralDisplayName: "Planner Effects",
  description: "A :mst/put-record effect emitted by the Murakumo planner after all attestation gates pass.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectType: str(),
    effectPayload: str(),
    emittedAt: ts(),
    isEmitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocumentFragment = defineObject({
  apiName: "DidDocumentFragment",
  displayName: "DID Document Fragment",
  pluralDisplayName: "DID Document Fragments",
  description: "A published fragment of the Decentralized Identifier document for the vin-actor boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    fragmentDigest: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVinAttestationGate = defineObject({
  apiName: "VinAttestationGate",
  displayName: "VIN Attestation Gate",
  pluralDisplayName: "VIN Attestation Gates",
  description: "A required attestation gate that must be satisfied before the planner may emit any effect for a cell invocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateKind: str(),
    isSatisfied: bool(),
    satisfiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfileChunk = defineObject({
  apiName: "StorageProfileChunk",
  displayName: "Storage Profile Chunk",
  pluralDisplayName: "Storage Profile Chunks",
  description: "A verified chunk of the storage-profile.edn, used to validate the actor's storage posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chunkIndex: int(),
    chunkDigest: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellInvocationProducesPlannerEffect = defineLink({
  apiName: "cellInvocationProducesPlannerEffect",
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
      apiName: "originatingInvocation",
      displayName: "originatingInvocation",
      pluralDisplayName: "originatingInvocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlannerEffectRequiresAttestationGate = defineLink({
  apiName: "plannerEffectRequiresAttestationGate",
  one: {
    object: objPlannerEffect,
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
      apiName: "satisfiedByEffect",
      displayName: "satisfiedByEffect",
      pluralDisplayName: "satisfiedByEffect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestEntryDeclaresCellInvocation = defineLink({
  apiName: "actorManifestEntryDeclaresCellInvocation",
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
      apiName: "declaringEntry",
      displayName: "declaringEntry",
      pluralDisplayName: "declaringEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidDocumentFragmentPublishesManifestEntry = defineLink({
  apiName: "didDocumentFragmentPublishesManifestEntry",
  one: {
    object: objDidDocumentFragment,
    metadata: {
      apiName: "publishedEntries",
      displayName: "publishedEntries",
      pluralDisplayName: "publishedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestEntry,
    metadata: {
      apiName: "referencedByFragment",
      displayName: "referencedByFragment",
      pluralDisplayName: "referencedByFragment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorageProfileChunkVerifiesAttestationGate = defineLink({
  apiName: "storageProfileChunkVerifiesAttestationGate",
  one: {
    object: objStorageProfileChunk,
    metadata: {
      apiName: "verifyingChunks",
      displayName: "verifyingChunks",
      pluralDisplayName: "verifyingChunks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVinAttestationGate,
    metadata: {
      apiName: "verifiedByChunk",
      displayName: "verifiedByChunk",
      pluralDisplayName: "verifiedByChunk",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "vinActorBoundaryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "vinActorBoundaryGovernedRecords",
      displayName: "vinActorBoundaryGovernedRecords",
      pluralDisplayName: "vinActorBoundaryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "vinActorBoundaryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "vinActorBoundaryDomainItems",
      displayName: "vinActorBoundaryDomainItems",
      pluralDisplayName: "vinActorBoundaryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifestEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateManifestEntry = defineCreateObjectAction({
  objectType: objActorManifestEntry,
  apiName: "activate-manifest-entry",
  displayName: "Activate Manifest Entry",
  description: "Marks a manifest entry as active, enabling it to participate in cell invocation routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryKind: reqStr(),
    manifestDigest: reqStr(),
    isActive: reqBool(),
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
  description: "Sets the invocation to denied state, blocking any planner effect emission for this invocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invocationPayload: reqStr(),
    vinIdentifier: reqStr(),
    invokedAt: reqTs(),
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
  description: "Emits a :mst/put-record effect, gated on all required attestation gates being satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectType: reqStr(),
    effectPayload: reqStr(),
    emittedAt: reqTs(),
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
  description: "Publishes a DID document fragment to the well-known DID endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    fragmentDigest: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttestationGate = defineCreateObjectAction({
  objectType: objVinAttestationGate,
  apiName: "verify-attestation-gate",
  displayName: "Verify Attestation Gate",
  description: "Marks an attestation gate as satisfied, unblocking planner effect emission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateKind: reqStr(),
    isSatisfied: reqBool(),
    satisfiedAt: reqTs(),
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
  description: "Verifies the integrity of a storage profile chunk against its expected digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chunkIndex: reqInt(),
    chunkDigest: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
