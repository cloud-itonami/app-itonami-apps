export const REPO_FULL_NAME = "cloud-itonami/app-itonami-apps" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-apps-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiappsplatform" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiApps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Apps Platform Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the Itonami app portfolio including Svelte frontends, WASM disk-cleaner tooling, CDN deployments, and Kotodama governance artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-apps-platform-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppModule": "entityId",
  "SvelteFrontend": "entityId",
  "WasmArtifact": "entityId",
  "DesktopBundle": "entityId",
  "KotodamaArtifact": "entityId",
  "DeploymentTarget": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-app-module": {
    "objectType": "AppModule",
    "primaryKey": "entityId"
  },
  "promote-svelte-frontend": {
    "objectType": "SvelteFrontend",
    "primaryKey": "entityId"
  },
  "compile-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "assemble-desktop-bundle": {
    "objectType": "DesktopBundle",
    "primaryKey": "entityId"
  },
  "validate-kotodama-artifact": {
    "objectType": "KotodamaArtifact",
    "primaryKey": "entityId"
  },
  "provision-deployment-target": {
    "objectType": "DeploymentTarget",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
