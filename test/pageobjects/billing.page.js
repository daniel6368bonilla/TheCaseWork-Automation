import { $ } from '@wdio/globals'
import Page from './page.js'

class BillingPage extends Page {

    get fixedFeeSwitch() {
        return $('[data-testid="case-info-card-fixed-fee-switch"]')
    }

    get estimatedHoursInput() {
        return $('[data-testid="case-info-card-estimated-hours-input"]')
    }

    get fixedFeeInput() {
        return $('[data-testid="case-info-card-fixed-fee-input"]')
    }

    get invalidCharactersError() {
    return $('div=Contains invalid characters')
    }
}

export default new BillingPage()