import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace denyCellInvocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    invocationPayload: {
      displayName: 'InvocationPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invokedAt: {
      displayName: 'InvokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDenied: {
      displayName: 'IsDenied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    vinIdentifier: {
      displayName: 'VinIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets the invocation to denied state, blocking any planner effect emission for this invocation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationPayload: ActionParam.PrimitiveType<'string'>;

    readonly invokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDenied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vinIdentifier: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the invocation to denied state, blocking any planner effect emission for this invocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: denyCellInvocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<denyCellInvocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the invocation to denied state, blocking any planner effect emission for this invocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invocationPayload
 * @param {ActionParam.PrimitiveType<"timestamp">} invokedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isDenied]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vinIdentifier
 */
export interface denyCellInvocation extends ActionDefinition<denyCellInvocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'denyCellInvocation';
    description: 'Sets the invocation to denied state, blocking any planner effect emission for this invocation.';
    displayName: 'Deny Cell Invocation';
    modifiedEntities: {
      CellInvocation: {
        created: true;
        modified: false;
      };
    };
    parameters: denyCellInvocation.ParamsDefinition;
    rid: 'ri.action.deny-cell-invocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deny-cell-invocation';

    signatures: denyCellInvocation.Signatures;
  };
  apiName: 'denyCellInvocation';
  type: 'action';
  unsanitizedApiName: 'deny-cell-invocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const denyCellInvocation: denyCellInvocation = {
  apiName: 'denyCellInvocation',
  type: 'action',
  unsanitizedApiName: 'deny-cell-invocation',
  osdkMetadata: $osdkMetadata,
};
