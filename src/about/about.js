import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import About from './about-page.vue'

export const createApp = ViteSSG(About)
