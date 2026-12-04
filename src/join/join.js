import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import Join from './join-page.vue'

export const createApp = ViteSSG(Join)
