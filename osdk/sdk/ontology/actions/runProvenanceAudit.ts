import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runProvenanceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditPassed: {
      displayName: 'AuditPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: true;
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
    fetchedAt: {
      displayName: 'FetchedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetEntryId: {
      displayName: 'TargetEntryId';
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
   * Initiates a provenance audit for a catalog entry by fetching the source URL, computing a content hash, and recording the audit result.
   */
  export interface Params {
    readonly auditPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly contentHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fetchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly targetEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a provenance audit for a catalog entry by fetching the source URL, computing a content hash, and recording the audit result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runProvenanceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runProvenanceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a provenance audit for a catalog entry by fetching the source URL, computing a content hash, and recording the audit result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [auditPassed]
 * @param {ActionParam.PrimitiveType<"string">} [contentHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} fetchedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"string">} targetEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runProvenanceAudit extends ActionDefinition<runProvenanceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runProvenanceAudit';
    description: 'Initiates a provenance audit for a catalog entry by fetching the source URL, computing a content hash, and recording the audit result.';
    displayName: 'Run Provenance Audit';
    modifiedEntities: {
      ProvenanceAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: runProvenanceAudit.ParamsDefinition;
    rid: 'ri.action.run-provenance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-provenance-audit';

    signatures: runProvenanceAudit.Signatures;
  };
  apiName: 'runProvenanceAudit';
  type: 'action';
  unsanitizedApiName: 'run-provenance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const runProvenanceAudit: runProvenanceAudit = {
  apiName: 'runProvenanceAudit',
  type: 'action',
  unsanitizedApiName: 'run-provenance-audit',
  osdkMetadata: $osdkMetadata,
};
