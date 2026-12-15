import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAttestationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationId: {
      displayName: 'InvocationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredForEffect: {
      displayName: 'RequiredForEffect';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    satisfiedAt: {
      displayName: 'SatisfiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks an attestation gate as satisfied, updating isSatisfied and satisfiedAt. This is a prerequisite for any effect emission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredForEffect?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly satisfiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an attestation gate as satisfied, updating isSatisfied and satisfiedAt. This is a prerequisite for any effect emission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAttestationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAttestationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an attestation gate as satisfied, updating isSatisfied and satisfiedAt. This is a prerequisite for any effect emission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [invocationId]
 * @param {ActionParam.PrimitiveType<"boolean">} isSatisfied
 * @param {ActionParam.PrimitiveType<"boolean">} [requiredForEffect]
 * @param {ActionParam.PrimitiveType<"timestamp">} satisfiedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAttestationGate extends ActionDefinition<verifyAttestationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttestationGate';
    description: 'Marks an attestation gate as satisfied, updating isSatisfied and satisfiedAt. This is a prerequisite for any effect emission.';
    displayName: 'Verify Attestation Gate';
    modifiedEntities: {
      VinAttestationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAttestationGate.ParamsDefinition;
    rid: 'ri.action.verify-attestation-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-attestation-gate';

    signatures: verifyAttestationGate.Signatures;
  };
  apiName: 'verifyAttestationGate';
  type: 'action';
  unsanitizedApiName: 'verify-attestation-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAttestationGate: verifyAttestationGate = {
  apiName: 'verifyAttestationGate',
  type: 'action',
  unsanitizedApiName: 'verify-attestation-gate',
  osdkMetadata: $osdkMetadata,
};
