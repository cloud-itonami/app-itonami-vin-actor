import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlannerEffect } from './PlannerEffect.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StorageProfileChunk {
  export type PropertyKeys =
    | 'chunkId'
    | 'chunkIndex'
    | 'chunkSizeBytes'
    | 'createdAt'
    | 'effectId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly targetingEffects: $SingleLinkAccessor<PlannerEffect>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChunkId'
     */
    readonly chunkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChunkIndex'
     */
    readonly chunkIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChunkSizeBytes'
     */
    readonly chunkSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StorageProfileChunk, StorageProfileChunk.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StorageProfileChunk.Props = keyof StorageProfileChunk.Props,
  > = $Osdk.Instance<StorageProfileChunk, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StorageProfileChunk.Props = keyof StorageProfileChunk.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StorageProfileChunk extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StorageProfileChunk';
  primaryKeyApiName: 'chunkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StorageProfileChunk.ObjectSet;
    props: StorageProfileChunk.Props;
    linksType: StorageProfileChunk.Links;
    strictProps: StorageProfileChunk.StrictProps;
    requiredProps: 'chunkId';
    apiName: 'StorageProfileChunk';
    description: "A chunk of the :kotoba/local-agent-kagi-chunks-v1 storage profile, representing a segment of the local agent's key-value store configuration.";
    displayName: 'Storage Profile Chunk';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      targetingEffects: $ObjectMetadata.Link<PlannerEffect, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chunkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChunkId'
       */
      chunkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChunkIndex'
       */
      chunkIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChunkSizeBytes'
       */
      chunkSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.StorageProfileChunk';
    status: 'ACTIVE';
    titleProperty: 'chunkId';
    type: 'object';
    visibility: undefined;
  };
}

export const StorageProfileChunk = {
  type: 'object',
  apiName: 'StorageProfileChunk',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chunkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StorageProfileChunk',
  },
} satisfies StorageProfileChunk & { internalDoNotUseMetadata: { rid: string } } as StorageProfileChunk;
