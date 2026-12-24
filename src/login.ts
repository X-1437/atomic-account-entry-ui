import { createDemoEntryClient } from './application/entry-client'
import { mountLoginPage } from './pages/login-page'

mountLoginPage(document, createDemoEntryClient())
