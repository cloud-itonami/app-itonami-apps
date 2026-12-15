import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-apps under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAppModule = defineObject({
  apiName: "AppModule",
  displayName: "App Module",
  pluralDisplayName: "App Modules",
  description: "A deployable application module within the Itonami platform, such as the apps-CDN viewer or disk-cleaner utility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    language: str(),
    buildSystem: str(),
    hasTests: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvelteFrontend = defineObject({
  apiName: "SvelteFrontend",
  displayName: "Svelte Frontend",
  pluralDisplayName: "Svelte Frontends",
  description: "A Svelte-based web frontend artifact with Vite bundling, Tailwind styling, and PostCSS processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryPoint: str(),
    rootComponent: str(),
    cssFramework: str(),
    buildOutputDir: str(),
    staticAssetsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from Rust source, used for performance-critical operations like disk scanning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    binaryName: str(),
    sourceLanguage: str(),
    crateName: str(),
    guestApiVersion: str(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesktopBundle = defineObject({
  apiName: "DesktopBundle",
  displayName: "Desktop Bundle",
  pluralDisplayName: "Desktop Bundles",
  description: "A packaged desktop application bundle (e.g., .app on macOS) containing WASM binaries, web assets, and host configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleName: str(),
    platform: str(),
    executablePath: str(),
    resourceCount: int(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "Kotodama Artifact",
  pluralDisplayName: "Kotodama Artifacts",
  description: "A Kotodama governance specification (JSON-LD) that defines ontology constraints and invariants for an app module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    schemaVersion: str(),
    conceptCount: int(),
    governanceEnabled: bool(),
    lastValidated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentTarget = defineObject({
  apiName: "DeploymentTarget",
  displayName: "Deployment Target",
  pluralDisplayName: "Deployment Targets",
  description: "A target environment or CDN endpoint where app modules are deployed for distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    targetType: str(),
    cdnIdentifier: str(),
    healthCheckEnabled: bool(),
    provisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFrontendOfModule = defineLink({
  apiName: "frontendOfModule",
  one: {
    object: objSvelteFrontend,
    metadata: {
      apiName: "parentModule",
      displayName: "parentModule",
      pluralDisplayName: "parentModule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppModule,
    metadata: {
      apiName: "frontendVariants",
      displayName: "frontendVariants",
      pluralDisplayName: "frontendVariants",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmSourceOfModule = defineLink({
  apiName: "wasmSourceOfModule",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "parentModule",
      displayName: "parentModule",
      pluralDisplayName: "parentModule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppModule,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaGovernsModule = defineLink({
  apiName: "kotodamaGovernsModule",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "governedModule",
      displayName: "governedModule",
      pluralDisplayName: "governedModule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppModule,
    metadata: {
      apiName: "governanceArtifacts",
      displayName: "governanceArtifacts",
      pluralDisplayName: "governanceArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployedToTarget = defineLink({
  apiName: "deployedToTarget",
  one: {
    object: objAppModule,
    metadata: {
      apiName: "target",
      displayName: "target",
      pluralDisplayName: "target",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentTarget,
    metadata: {
      apiName: "deployedModules",
      displayName: "deployedModules",
      pluralDisplayName: "deployedModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundledInDesktop = defineLink({
  apiName: "bundledInDesktop",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "desktopBundle",
      displayName: "desktopBundle",
      pluralDisplayName: "desktopBundle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesktopBundle,
    metadata: {
      apiName: "bundledArtifacts",
      displayName: "bundledArtifacts",
      pluralDisplayName: "bundledArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAppModule = defineCreateObjectAction({
  objectType: objAppModule,
  apiName: "register-app-module",
  displayName: "Register App Module",
  description: "Registers a new application module in the Itonami platform ontology with language and build system metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    language: reqStr(),
    buildSystem: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteSvelteFrontend = defineCreateObjectAction({
  objectType: objSvelteFrontend,
  apiName: "promote-svelte-frontend",
  displayName: "Promote Svelte Frontend",
  description: "Promotes a Svelte frontend artifact to active status and links it to its parent app module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryPoint: reqStr(),
    rootComponent: reqStr(),
    cssFramework: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "compile-wasm-artifact",
  displayName: "Compile WASM Artifact",
  description: "Records a new WASM compilation event, updating the compiledAt timestamp and guest API version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    binaryName: reqStr(),
    sourceLanguage: reqStr(),
    crateName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssembleDesktopBundle = defineCreateObjectAction({
  objectType: objDesktopBundle,
  apiName: "assemble-desktop-bundle",
  displayName: "Assemble Desktop Bundle",
  description: "Creates a desktop application bundle by packaging WASM artifacts, web assets, and host configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleName: reqStr(),
    platform: reqStr(),
    executablePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaArtifact = defineCreateObjectAction({
  objectType: objKotodamaArtifact,
  apiName: "validate-kotodama-artifact",
  displayName: "Validate Kotodama Artifact",
  description: "Runs Kotodama S-form validation against the artifact and updates the lastValidated timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    schemaVersion: reqStr(),
    conceptCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionDeploymentTarget = defineCreateObjectAction({
  objectType: objDeploymentTarget,
  apiName: "provision-deployment-target",
  displayName: "Provision Deployment Target",
  description: "Provisions a new deployment target (CDN or desktop) and enables health monitoring if applicable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetName: reqStr(),
    targetType: reqStr(),
    cdnIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
