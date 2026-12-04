import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import WIP from './work-in-progress.vue'

export const createApp = ViteSSG(WIP)
