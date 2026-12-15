import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assembleDesktopBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bundleName: {
      displayName: 'BundleName';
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
    executablePath: {
      displayName: 'ExecutablePath';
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
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resourceCount: {
      displayName: 'ResourceCount';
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
   * Creates a desktop application bundle by packaging WASM artifacts, web assets, and host configuration.
   */
  export interface Params {
    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bundleName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executablePath: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly resourceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a desktop application bundle by packaging WASM artifacts, web assets, and host configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assembleDesktopBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assembleDesktopBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a desktop application bundle by packaging WASM artifacts, web assets, and host configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"string">} bundleName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executablePath
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"integer">} [resourceCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assembleDesktopBundle extends ActionDefinition<assembleDesktopBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assembleDesktopBundle';
    description: 'Creates a desktop application bundle by packaging WASM artifacts, web assets, and host configuration.';
    displayName: 'Assemble Desktop Bundle';
    modifiedEntities: {
      DesktopBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: assembleDesktopBundle.ParamsDefinition;
    rid: 'ri.action.assemble-desktop-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assemble-desktop-bundle';

    signatures: assembleDesktopBundle.Signatures;
  };
  apiName: 'assembleDesktopBundle';
  type: 'action';
  unsanitizedApiName: 'assemble-desktop-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const assembleDesktopBundle: assembleDesktopBundle = {
  apiName: 'assembleDesktopBundle',
  type: 'action',
  unsanitizedApiName: 'assemble-desktop-bundle',
  osdkMetadata: $osdkMetadata,
};
