import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessCatalogCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationName: {
      displayName: 'AssociationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageSource: {
      displayName: 'CoverageSource';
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
    hasSpecBasis: {
      displayName: 'HasSpecBasis';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Perform or re-perform a coverage assessment for an association, determining whether spec-basis exists in the catalog.
   */
  export interface Params {
    readonly associationName: ActionParam.PrimitiveType<'string'>;

    readonly coverageSource: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSpecBasis: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform or re-perform a coverage assessment for an association, determining whether spec-basis exists in the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessCatalogCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessCatalogCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform or re-perform a coverage assessment for an association, determining whether spec-basis exists in the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associationName
 * @param {ActionParam.PrimitiveType<"string">} coverageSource
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasSpecBasis
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessCatalogCoverage extends ActionDefinition<assessCatalogCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessCatalogCoverage';
    description: 'Perform or re-perform a coverage assessment for an association, determining whether spec-basis exists in the catalog.';
    displayName: 'Assess Catalog Coverage';
    modifiedEntities: {
      CatalogCoverageEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: assessCatalogCoverage.ParamsDefinition;
    rid: 'ri.action.assess-catalog-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-catalog-coverage';

    signatures: assessCatalogCoverage.Signatures;
  };
  apiName: 'assessCatalogCoverage';
  type: 'action';
  unsanitizedApiName: 'assess-catalog-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessCatalogCoverage: assessCatalogCoverage = {
  apiName: 'assessCatalogCoverage',
  type: 'action',
  unsanitizedApiName: 'assess-catalog-coverage',
  osdkMetadata: $osdkMetadata,
};
