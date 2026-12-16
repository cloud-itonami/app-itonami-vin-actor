<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vin-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vin-actor-v1`
- **Display Name**: VIN Actor Boundary Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `vinActorBoundaryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `vinActorBoundaryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifestEntry` (PK: `entityId`) — A tracked declaration entry within the actor-manifest.jsonld, describing capabilities, triggers, runtime, or pipeline segments.
- `CellInvocation` (PK: `entityId`) — An inbound invocation request targeting a Murakumo cell, representing the unit of work the actor must evaluate.
- `PlannerEffect` (PK: `entityId`) — A :mst/put-record effect emitted by the Murakumo planner after all attestation gates pass.
- `DidDocumentFragment` (PK: `entityId`) — A published fragment of the Decentralized Identifier document for the vin-actor boundary.
- `VinAttestationGate` (PK: `entityId`) — A required attestation gate that must be satisfied before the planner may emit any effect for a cell invocation.
- `StorageProfileChunk` (PK: `entityId`) — A verified chunk of the storage-profile.edn, used to validate the actor's storage posture.
