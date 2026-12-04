import '../../src/assets/main.scss'

import { ViteSSG } from 'vite-ssg/single-page'
import Outreach from './outreach-page.vue'

export const createApp = ViteSSG(Outreach)
