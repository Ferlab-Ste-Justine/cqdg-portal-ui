// keycloak-js >= 26 only declares its types through package.json "exports", which TypeScript 4.9
// ignores with moduleResolution "node" (enforced by react-scripts). Point the module to its types.
// Remove this file once the project uses TypeScript >= 5 with moduleResolution "bundler".
declare module 'keycloak-js' {
  export * from 'keycloak-js/lib/keycloak';
  export { default } from 'keycloak-js/lib/keycloak';
}
