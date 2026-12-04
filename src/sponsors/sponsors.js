import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import Sponsors from './sponsors-page.vue'

export const createApp = ViteSSG(Sponsors)
