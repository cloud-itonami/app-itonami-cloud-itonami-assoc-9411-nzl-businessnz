import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryRule } from './RegulatoryRule.js';
import type { MembershipRecord } from './MembershipRecord.js';
import type { GovernanceBody } from './GovernanceBody.js';
import type { CatalogCoverageEntry } from './CatalogCoverageEntry.js';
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

export namespace IndustryAssociation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'foundedYear'
    | 'governanceStatus'
    | 'isicCode'
    | 'iso3166Country'
    | 'lastVerifiedAt'
    | 'membershipCount'
    | 'officialName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coverageEntries: $SingleLinkAccessor<CatalogCoverageEntry>;
    readonly governanceBodies: GovernanceBody.ObjectSet;
    readonly membershipRecords: MembershipRecord.ObjectSet;
    readonly publishedRules: RegulatoryRule.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FoundedYear'
     */
    readonly foundedYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Country'
     */
    readonly iso3166Country: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipCount'
     */
    readonly membershipCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialName'
     */
    readonly officialName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IndustryAssociation, IndustryAssociation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryAssociation.Props = keyof IndustryAssociation.Props,
  > = $Osdk.Instance<IndustryAssociation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryAssociation.Props = keyof IndustryAssociation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IndustryAssociation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IndustryAssociation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IndustryAssociation.ObjectSet;
    props: IndustryAssociation.Props;
    linksType: IndustryAssociation.Links;
    strictProps: IndustryAssociation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IndustryAssociation';
    description: 'A registered industry or professional membership organisation aligned to ISIC 9411, such as BusinessNZ.';
    displayName: 'Industry Association';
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
      coverageEntries: $ObjectMetadata.Link<CatalogCoverageEntry, false>;
      governanceBodies: $ObjectMetadata.Link<GovernanceBody, true>;
      membershipRecords: $ObjectMetadata.Link<MembershipRecord, true>;
      publishedRules: $ObjectMetadata.Link<RegulatoryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FoundedYear'
       */
      foundedYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Country'
       */
      iso3166Country: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipCount'
       */
      membershipCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialName'
       */
      officialName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.IndustryAssociation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IndustryAssociation = {
  type: 'object',
  apiName: 'IndustryAssociation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IndustryAssociation',
  },
} satisfies IndustryAssociation & { internalDoNotUseMetadata: { rid: string } } as IndustryAssociation;
