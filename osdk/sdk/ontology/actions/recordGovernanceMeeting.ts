import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceMeeting {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyName: {
      displayName: 'BodyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bodyType: {
      displayName: 'BodyType';
      multiplicity: false;
      nullable: false;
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
    lastConvenedAt: {
      displayName: 'LastConvenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    termLengthMonths: {
      displayName: 'TermLengthMonths';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Log a new governance body meeting occurrence, updating the lastConvenedAt timestamp.
   */
  export interface Params {
    readonly bodyName: ActionParam.PrimitiveType<'string'>;

    readonly bodyType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastConvenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly termLengthMonths?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new governance body meeting occurrence, updating the lastConvenedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceMeeting.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceMeeting.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new governance body meeting occurrence, updating the lastConvenedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyName
 * @param {ActionParam.PrimitiveType<"string">} bodyType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConvenedAt]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"integer">} [termLengthMonths]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernanceMeeting extends ActionDefinition<recordGovernanceMeeting.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceMeeting';
    description: 'Log a new governance body meeting occurrence, updating the lastConvenedAt timestamp.';
    displayName: 'Record Governance Meeting';
    modifiedEntities: {
      GovernanceBody: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceMeeting.ParamsDefinition;
    rid: 'ri.action.record-governance-meeting';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-meeting';

    signatures: recordGovernanceMeeting.Signatures;
  };
  apiName: 'recordGovernanceMeeting';
  type: 'action';
  unsanitizedApiName: 'record-governance-meeting';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceMeeting: recordGovernanceMeeting = {
  apiName: 'recordGovernanceMeeting',
  type: 'action',
  unsanitizedApiName: 'record-governance-meeting',
  osdkMetadata: $osdkMetadata,
};
