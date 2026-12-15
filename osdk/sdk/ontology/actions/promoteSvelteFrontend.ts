import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteSvelteFrontend {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildOutputDir: {
      displayName: 'BuildOutputDir';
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
    cssFramework: {
      displayName: 'CssFramework';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryPoint: {
      displayName: 'EntryPoint';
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
    rootComponent: {
      displayName: 'RootComponent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    staticAssetsEnabled: {
      displayName: 'StaticAssetsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Promotes a Svelte frontend artifact to active status and links it to its parent app module.
   */
  export interface Params {
    readonly buildOutputDir?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cssFramework: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryPoint: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rootComponent: ActionParam.PrimitiveType<'string'>;

    readonly staticAssetsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a Svelte frontend artifact to active status and links it to its parent app module.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteSvelteFrontend.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteSvelteFrontend.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a Svelte frontend artifact to active status and links it to its parent app module.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [buildOutputDir]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cssFramework
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryPoint
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rootComponent
 * @param {ActionParam.PrimitiveType<"boolean">} [staticAssetsEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteSvelteFrontend extends ActionDefinition<promoteSvelteFrontend.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteSvelteFrontend';
    description: 'Promotes a Svelte frontend artifact to active status and links it to its parent app module.';
    displayName: 'Promote Svelte Frontend';
    modifiedEntities: {
      SvelteFrontend: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteSvelteFrontend.ParamsDefinition;
    rid: 'ri.action.promote-svelte-frontend';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-svelte-frontend';

    signatures: promoteSvelteFrontend.Signatures;
  };
  apiName: 'promoteSvelteFrontend';
  type: 'action';
  unsanitizedApiName: 'promote-svelte-frontend';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteSvelteFrontend: promoteSvelteFrontend = {
  apiName: 'promoteSvelteFrontend',
  type: 'action',
  unsanitizedApiName: 'promote-svelte-frontend',
  osdkMetadata: $osdkMetadata,
};
