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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    invocationId: {
      displayName: 'InvocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationSource: {
      displayName: 'InvocationSource';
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
    vinValue: {
      displayName: 'VinValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Denies an incoming cell invocation by setting isDenied to true, preventing any effect emission for this invocation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId: ActionParam.PrimitiveType<'string'>;

    readonly invocationSource: ActionParam.PrimitiveType<'string'>;

    readonly invokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDenied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vinValue: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Denies an incoming cell invocation by setting isDenied to true, preventing any effect emission for this invocation.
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
 * Denies an incoming cell invocation by setting isDenied to true, preventing any effect emission for this invocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invocationId
 * @param {ActionParam.PrimitiveType<"string">} invocationSource
 * @param {ActionParam.PrimitiveType<"timestamp">} invokedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isDenied]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vinValue
 */
export interface denyCellInvocation extends ActionDefinition<denyCellInvocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'denyCellInvocation';
    description: 'Denies an incoming cell invocation by setting isDenied to true, preventing any effect emission for this invocation.';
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
