import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'linkding',
  title: 'Linkding',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9-Community/linkding-startos',
  upstreamRepo: 'https://github.com/sissbruecker/linkding',
  marketingUrl: 'https://linkding.link/',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'startos'],
  images: {
    linkding: {
      source: {
        dockerTag:
          'sissbruecker/linkding:1.47.0@sha256:e35cb50e0581178f245125ffaa909c565416c94c9f22ace305a7d234a4345522',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
