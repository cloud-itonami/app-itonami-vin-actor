import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitPlannerEffect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectType: {
      displayName: 'EffectType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
    isEmitted: {
      displayName: 'IsEmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordKey: {
      displayName: 'RecordKey';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Emits a planned :mst/put-record effect by setting isEmitted to true and recording emittedAt. Blocked if any required gate is unsatisfied.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly effectType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isEmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadHash: ActionParam.PrimitiveType<'string'>;

    readonly recordKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a planned :mst/put-record effect by setting isEmitted to true and recording emittedAt. Blocked if any required gate is unsatisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitPlannerEffect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitPlannerEffect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a planned :mst/put-record effect by setting isEmitted to true and recording emittedAt. Blocked if any required gate is unsatisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"string">} effectType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [invocationId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isEmitted]
 * @param {ActionParam.PrimitiveType<"string">} payloadHash
 * @param {ActionParam.PrimitiveType<"string">} recordKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitPlannerEffect extends ActionDefinition<emitPlannerEffect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitPlannerEffect';
    description: 'Emits a planned :mst/put-record effect by setting isEmitted to true and recording emittedAt. Blocked if any required gate is unsatisfied.';
    displayName: 'Emit Planner Effect';
    modifiedEntities: {
      PlannerEffect: {
        created: true;
        modified: false;
      };
    };
    parameters: emitPlannerEffect.ParamsDefinition;
    rid: 'ri.action.emit-planner-effect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-planner-effect';

    signatures: emitPlannerEffect.Signatures;
  };
  apiName: 'emitPlannerEffect';
  type: 'action';
  unsanitizedApiName: 'emit-planner-effect';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitPlannerEffect: emitPlannerEffect = {
  apiName: 'emitPlannerEffect',
  type: 'action',
  unsanitizedApiName: 'emit-planner-effect',
  osdkMetadata: $osdkMetadata,
};
