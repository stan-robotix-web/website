import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import Robots from './robots-page.vue'

export const createApp = ViteSSG(Robots)
