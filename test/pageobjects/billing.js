import { $, browser, expect } from '@wdio/globals'
import CaseWorkPage from './casework.js'

class BillingPage extends CaseWorkPage {

    validHours = ['1', '25', '10.5', '0.5']
    invalidHours = ['-5', '@#$%', 'abc']
    validAmounts = ['100', '250', '150.50', '0.50']
    invalidAmounts = ['@#$%', 'abc']
    negativeAmounts = ['-5', '-100', '-0.5']

    negativeValue = '-5'
    validValue = '10'
    zeroValue = '0'
    longValue = '123456789'
    hoursToClear = '25'
    amountToClear = '250'

    billingInput(type) {
        return $(`[data-testid="case-info-card-${type}-input"]`)
    }

    get fixedFeeSwitch() {
        return $('[data-testid="case-info-card-fixed-fee-switch"]')
    }

    get estimatedHoursInput() {
        return this.billingInput('estimated-hours')
    }

    get fixedFeeInput() {
        return this.billingInput('fixed-fee')
    }

    get invalidCharactersError() {
        return $('div=Contains invalid characters')
    }

    async switchBillingOption() {
        await this.fixedFeeSwitch.click()
    }

    async enterEstimatedHours(hours) {
        await this.estimatedHoursInput.setValue(hours)
    }

    async enterFixedFeeAmount(amount) {
        await this.fixedFeeInput.setValue(amount)
    }

    async verifyValidEstimatedHours() {
        for (let i = 0; i < this.validHours.length; i++) {
            await this.enterEstimatedHours(this.validHours[i])

            await expect(this.estimatedHoursInput)
                .toHaveValue(this.validHours[i])
        }
    }

    async verifyInvalidEstimatedHours() {
        for (let i = 0; i < this.invalidHours.length; i++) {
            await this.enterEstimatedHours(this.invalidHours[i])

            await expect(this.invalidCharactersError).toBeDisplayed()
        }
    }

    async getMaximumHoursLength() {
        const maxLength = await this.estimatedHoursInput.getAttribute('maxlength')
        return Number(maxLength)
    }

    async getEstimatedHoursLength() {
        const hours = await this.estimatedHoursInput.getValue()
        return hours.length
    }

    async getFixedFeeAmount() {
        const amount = await this.fixedFeeInput.getValue()
        return Number(amount)
    }

    async verifyValidFixedFeeAmounts() {
        for (let i = 0; i < this.validAmounts.length; i++) {
            await this.enterFixedFeeAmount(this.validAmounts[i])

            const amount = await this.getFixedFeeAmount()

            expect(amount).toBe(Number(this.validAmounts[i]))
            await expect(this.invalidCharactersError).not.toBeDisplayed()
        }
    }

    async verifyInvalidFixedFeeAmounts() {
        for (let i = 0; i < this.invalidAmounts.length; i++) {
            await this.fixedFeeInput.click()

            const amount = await this.getFixedFeeAmount()

            await browser.keys(this.invalidAmounts[i])

            const newAmount = await this.getFixedFeeAmount()

            expect(newAmount).toBe(amount)
        }
    }

    async replaceFixedFeeAmount(amount) {
        await this.fixedFeeInput.click()
        await browser.keys('Home')
        await browser.keys(['Shift', 'End'])
        await browser.keys(amount)
    }

    async verifyNegativeFixedFeeAmounts() {
        for (let i = 0; i < this.negativeAmounts.length; i++) {
            await this.replaceFixedFeeAmount(this.negativeAmounts[i])

            await expect(this.fixedFeeInput)
                .toHaveValue(this.negativeAmounts[i])

            await expect(this.invalidCharactersError).toBeDisplayed()
        }
    }

    async clearEstimatedHours() {
        await this.estimatedHoursInput.clearValue()
    }

    async clearFixedFeeAmount() {
        await this.replaceFixedFeeAmount('Backspace')
    }
}

export default new BillingPage()