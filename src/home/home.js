import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import Home from './home-page.vue'

export const createApp = ViteSSG(Home)
