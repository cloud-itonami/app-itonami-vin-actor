import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorManifestEntry } from './ActorManifestEntry.js';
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

export namespace DidDocumentFragment {
  export type PropertyKeys =
    | 'createdAt'
    | 'didValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'fragmentId'
    | 'governanceStatus'
    | 'isPublished'
    | 'publishedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationMethodCount';

  export interface Links {
    readonly identifiedEntries: ActorManifestEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidValue'
     */
    readonly didValue: $PropType['string'] | undefined;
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
     *   display name: 'FragmentId'
     */
    readonly fragmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'VerificationMethodCount'
     */
    readonly verificationMethodCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DidDocumentFragment, DidDocumentFragment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidDocumentFragment.Props = keyof DidDocumentFragment.Props,
  > = $Osdk.Instance<DidDocumentFragment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidDocumentFragment.Props = keyof DidDocumentFragment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DidDocumentFragment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DidDocumentFragment';
  primaryKeyApiName: 'fragmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DidDocumentFragment.ObjectSet;
    props: DidDocumentFragment.Props;
    linksType: DidDocumentFragment.Links;
    strictProps: DidDocumentFragment.StrictProps;
    requiredProps: 'fragmentId';
    apiName: 'DidDocumentFragment';
    description: 'A fragment from the published .well-known/did.json, representing a verifiable identity declaration for the vin-actor boundary.';
    displayName: 'DID Document Fragment';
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
      identifiedEntries: $ObjectMetadata.Link<ActorManifestEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fragmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidValue'
       */
      didValue: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FragmentId'
       */
      fragmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'VerificationMethodCount'
       */
      verificationMethodCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DidDocumentFragment';
    status: 'ACTIVE';
    titleProperty: 'fragmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const DidDocumentFragment = {
  type: 'object',
  apiName: 'DidDocumentFragment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fragmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DidDocumentFragment',
  },
} satisfies DidDocumentFragment & { internalDoNotUseMetadata: { rid: string } } as DidDocumentFragment;
