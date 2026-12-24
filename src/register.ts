import { createDemoEntryClient } from './application/entry-client'
import { mountRegisterPage } from './pages/register-page'

mountRegisterPage(document, createDemoEntryClient())
