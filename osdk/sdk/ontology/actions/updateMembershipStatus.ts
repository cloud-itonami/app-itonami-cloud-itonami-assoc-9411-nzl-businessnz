import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMembershipStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDuesAmount: {
      displayName: 'AnnualDuesAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberEntityName: {
      displayName: 'MemberEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Record a change in membership status (active, lapsed, resigned) for a membership record.
   */
  export interface Params {
    readonly annualDuesAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberEntityName: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a change in membership status (active, lapsed, resigned) for a membership record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMembershipStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMembershipStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a change in membership status (active, lapsed, resigned) for a membership record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualDuesAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedDate
 * @param {ActionParam.PrimitiveType<"string">} memberEntityName
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMembershipStatus extends ActionDefinition<updateMembershipStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMembershipStatus';
    description: 'Record a change in membership status (active, lapsed, resigned) for a membership record.';
    displayName: 'Update Membership Status';
    modifiedEntities: {
      MembershipRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMembershipStatus.ParamsDefinition;
    rid: 'ri.action.update-membership-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-membership-status';

    signatures: updateMembershipStatus.Signatures;
  };
  apiName: 'updateMembershipStatus';
  type: 'action';
  unsanitizedApiName: 'update-membership-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMembershipStatus: updateMembershipStatus = {
  apiName: 'updateMembershipStatus',
  type: 'action',
  unsanitizedApiName: 'update-membership-status',
  osdkMetadata: $osdkMetadata,
};
