import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatuteProvenance {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3Code: {
      displayName: 'Iso3Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specBasisVerified: {
      displayName: 'SpecBasisVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    statuteTitle: {
      displayName: 'StatuteTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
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
   * Fetches the cited source URL for a statute record, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3Code: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly specBasisVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly statuteTitle: ActionParam.PrimitiveType<'string'>;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetches the cited source URL for a statute record, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatuteProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatuteProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetches the cited source URL for a statute record, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"boolean">} [specBasisVerified]
 * @param {ActionParam.PrimitiveType<"string">} statuteTitle
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStatuteProvenance extends ActionDefinition<verifyStatuteProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatuteProvenance';
    description: 'Fetches the cited source URL for a statute record, verifies content integrity, and sets specBasisVerified to true only if the source was actually fetched and read.';
    displayName: 'Verify Statute Provenance';
    modifiedEntities: {
      StatuteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatuteProvenance.ParamsDefinition;
    rid: 'ri.action.verify-statute-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statute-provenance';

    signatures: verifyStatuteProvenance.Signatures;
  };
  apiName: 'verifyStatuteProvenance';
  type: 'action';
  unsanitizedApiName: 'verify-statute-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatuteProvenance: verifyStatuteProvenance = {
  apiName: 'verifyStatuteProvenance',
  type: 'action',
  unsanitizedApiName: 'verify-statute-provenance',
  osdkMetadata: $osdkMetadata,
};
