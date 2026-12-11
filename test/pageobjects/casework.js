import { browser } from '@wdio/globals'

export default class CaseWorkPage {

    openCaseWork() {
        return browser.url('/')
    }
}