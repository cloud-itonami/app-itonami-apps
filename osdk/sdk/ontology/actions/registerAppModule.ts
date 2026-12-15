import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAppModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildSystem: {
      displayName: 'BuildSystem';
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
    hasTests: {
      displayName: 'HasTests';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moduleName: {
      displayName: 'ModuleName';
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
   * Registers a new application module in the Itonami platform ontology with language and build system metadata.
   */
  export interface Params {
    readonly buildSystem: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasTests?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moduleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new application module in the Itonami platform ontology with language and build system metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAppModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAppModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new application module in the Itonami platform ontology with language and build system metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasTests]
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} moduleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAppModule extends ActionDefinition<registerAppModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAppModule';
    description: 'Registers a new application module in the Itonami platform ontology with language and build system metadata.';
    displayName: 'Register App Module';
    modifiedEntities: {
      AppModule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAppModule.ParamsDefinition;
    rid: 'ri.action.register-app-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-app-module';

    signatures: registerAppModule.Signatures;
  };
  apiName: 'registerAppModule';
  type: 'action';
  unsanitizedApiName: 'register-app-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAppModule: registerAppModule = {
  apiName: 'registerAppModule',
  type: 'action',
  unsanitizedApiName: 'register-app-module',
  osdkMetadata: $osdkMetadata,
};
