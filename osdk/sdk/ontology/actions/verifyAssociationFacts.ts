import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAssociationFacts {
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
    foundedYear: {
      displayName: 'FoundedYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Country: {
      displayName: 'Iso3166Country';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    membershipCount: {
      displayName: 'MembershipCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    officialName: {
      displayName: 'OfficialName';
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
   * Re-validate the institutional facts of an association record against the authoritative source, updating the lastVerifiedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundedYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Country: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly membershipCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly officialName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validate the institutional facts of an association record against the authoritative source, updating the lastVerifiedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAssociationFacts.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAssociationFacts.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validate the institutional facts of an association record against the authoritative source, updating the lastVerifiedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [foundedYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} iso3166Country
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [membershipCount]
 * @param {ActionParam.PrimitiveType<"string">} officialName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAssociationFacts extends ActionDefinition<verifyAssociationFacts.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAssociationFacts';
    description: 'Re-validate the institutional facts of an association record against the authoritative source, updating the lastVerifiedAt timestamp.';
    displayName: 'Verify Association Facts';
    modifiedEntities: {
      IndustryAssociation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAssociationFacts.ParamsDefinition;
    rid: 'ri.action.verify-association-facts';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-association-facts';

    signatures: verifyAssociationFacts.Signatures;
  };
  apiName: 'verifyAssociationFacts';
  type: 'action';
  unsanitizedApiName: 'verify-association-facts';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAssociationFacts: verifyAssociationFacts = {
  apiName: 'verifyAssociationFacts',
  type: 'action',
  unsanitizedApiName: 'verify-association-facts',
  osdkMetadata: $osdkMetadata,
};
