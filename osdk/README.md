<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-apps — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-apps-v1`
- **Display Name**: Itonami Apps Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAppsOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAppsOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AppModule` (PK: `entityId`) — A registered application module within the Itonami platform, representing a deployable unit of functionality.
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly artifact produced by the Rust toolchain, used as the core compute layer for desktop and web applications.
- `SvelteFrontend` (PK: `entityId`) — A Svelte-based frontend application built with Vite, serving as the user interface layer for Itonami apps.
- `DesktopBundle` (PK: `entityId`) — An assembled desktop application bundle packaged for distribution, containing WASM artifacts, frontend assets, and host configuration.
- `DeploymentTarget` (PK: `entityId`) — A provisioned deployment environment where Itonami app artifacts can be deployed and executed.
- `KotodamaArtifact` (PK: `entityId`) — A Kotodama S-form validation artifact used to enforce ontology governance rules and admission control for app modules.
