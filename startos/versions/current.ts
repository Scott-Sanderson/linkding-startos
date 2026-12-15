import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.47.0:1',
  releaseNotes: {
    en_US:
      'Maintenance release. Linkding itself is unchanged at 1.47.0, and nothing changes in how you use it.',
    es_ES:
      'Versión de mantenimiento. Linkding no cambia y sigue en la versión 1.47.0; su uso es el mismo.',
    de_DE:
      'Wartungsversion. Linkding selbst bleibt unverändert bei Version 1.47.0, und an der Bedienung ändert sich nichts.',
    pl_PL:
      'Wydanie konserwacyjne. Sam Linkding pozostaje bez zmian w wersji 1.47.0 i korzysta się z niego tak samo jak dotąd.',
    fr_FR:
      'Version de maintenance. Linkding lui-même ne change pas et reste en version 1.47.0 ; son utilisation est identique.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
