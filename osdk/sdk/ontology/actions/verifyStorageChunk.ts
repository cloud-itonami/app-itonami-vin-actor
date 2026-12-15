import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStorageChunk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chunkId: {
      displayName: 'ChunkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chunkIndex: {
      displayName: 'ChunkIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    chunkSizeBytes: {
      displayName: 'ChunkSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Marks a storage profile chunk as verified, setting isVerified to true and recording verifiedAt.
   */
  export interface Params {
    readonly chunkId: ActionParam.PrimitiveType<'string'>;

    readonly chunkIndex: ActionParam.PrimitiveType<'integer'>;

    readonly chunkSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a storage profile chunk as verified, setting isVerified to true and recording verifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStorageChunk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStorageChunk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a storage profile chunk as verified, setting isVerified to true and recording verifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chunkId
 * @param {ActionParam.PrimitiveType<"integer">} chunkIndex
 * @param {ActionParam.PrimitiveType<"integer">} chunkSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [effectId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyStorageChunk extends ActionDefinition<verifyStorageChunk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStorageChunk';
    description: 'Marks a storage profile chunk as verified, setting isVerified to true and recording verifiedAt.';
    displayName: 'Verify Storage Chunk';
    modifiedEntities: {
      StorageProfileChunk: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStorageChunk.ParamsDefinition;
    rid: 'ri.action.verify-storage-chunk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-storage-chunk';

    signatures: verifyStorageChunk.Signatures;
  };
  apiName: 'verifyStorageChunk';
  type: 'action';
  unsanitizedApiName: 'verify-storage-chunk';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStorageChunk: verifyStorageChunk = {
  apiName: 'verifyStorageChunk',
  type: 'action',
  unsanitizedApiName: 'verify-storage-chunk',
  osdkMetadata: $osdkMetadata,
};
