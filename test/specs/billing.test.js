import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SearchPage from '../pageobjects/search.js'
import RetainedDatePage from '../pageobjects/retainedDate.js'
import BillingPage from '../pageobjects/billing.js'

describe('Billing Tests', () => {

    beforeEach(async () => {
        await LoginPage.openAndLoginToCaseWork()
        await SearchPage.openCasesPage()
        await RetainedDatePage.openCreateCaseForm()
    })

    it('should display Hourly as the default billing option', async () => {
        await expect(BillingPage.fixedFeeSwitch).not.toBeSelected()
        await expect(BillingPage.estimatedHoursInput).toBeDisplayed()
        await expect(BillingPage.fixedFeeInput).not.toBeDisplayed()
    })

    it('should switch from Hourly to Fixed Fee', async () => {
        await BillingPage.switchBillingOption()

        await expect(BillingPage.fixedFeeSwitch).toBeSelected()
        await expect(BillingPage.fixedFeeInput).toBeDisplayed()
        await expect(BillingPage.estimatedHoursInput).not.toBeDisplayed()
    })

    it('should switch from Fixed Fee to Hourly', async () => {
        await BillingPage.switchBillingOption()

        await expect(BillingPage.fixedFeeInput).toBeDisplayed()

        await BillingPage.switchBillingOption()

        await expect(BillingPage.fixedFeeSwitch).not.toBeSelected()
        await expect(BillingPage.estimatedHoursInput).toBeDisplayed()
        await expect(BillingPage.fixedFeeInput).not.toBeDisplayed()
    })

    it('should accept valid estimated hours', async () => {
        await BillingPage.verifyValidEstimatedHours()
    })

    it('should display an error for invalid estimated hours', async () => {
        await BillingPage.verifyInvalidEstimatedHours()
    })

    it('should remove the error after entering valid estimated hours', async () => {
        await BillingPage.enterEstimatedHours(BillingPage.negativeValue)

        await expect(BillingPage.invalidCharactersError).toBeDisplayed()

        await BillingPage.enterEstimatedHours(BillingPage.validValue)

        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
        await expect(BillingPage.estimatedHoursInput)
            .toHaveValue(BillingPage.validValue)
    })

    it('should accept zero as estimated hours', async () => {
        await BillingPage.enterEstimatedHours(BillingPage.zeroValue)

        await expect(BillingPage.estimatedHoursInput)
            .toHaveValue(BillingPage.zeroValue)

        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should not exceed the maximum length of estimated hours', async () => {
        const maxLength = await BillingPage.getMaximumHoursLength()

        await BillingPage.enterEstimatedHours(BillingPage.longValue)

        const hoursLength = await BillingPage.getEstimatedHoursLength()

        expect(hoursLength).toBe(maxLength)
    })

    it('should accept valid fixed fee amounts', async () => {
        await BillingPage.switchBillingOption()
        await BillingPage.verifyValidFixedFeeAmounts()
    })

    it('should not allow letters or special characters in fixed fee', async () => {
        await BillingPage.switchBillingOption()
        await BillingPage.verifyInvalidFixedFeeAmounts()
    })

    it('should display an error for negative fixed fee amounts', async () => {
        await BillingPage.switchBillingOption()
        await BillingPage.verifyNegativeFixedFeeAmounts()
    })

    it('should accept zero as a fixed fee amount', async () => {
        await BillingPage.switchBillingOption()
        await BillingPage.replaceFixedFeeAmount(BillingPage.zeroValue)

        const amount = await BillingPage.getFixedFeeAmount()

        expect(amount).toBe(0)
        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should allow the user to clear estimated hours', async () => {
        await BillingPage.enterEstimatedHours(BillingPage.hoursToClear)

        await expect(BillingPage.estimatedHoursInput)
            .toHaveValue(BillingPage.hoursToClear)

        await BillingPage.clearEstimatedHours()

        await expect(BillingPage.estimatedHoursInput).toHaveValue('')
        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should allow the user to clear the fixed fee amount', async () => {
        await BillingPage.switchBillingOption()
        await BillingPage.enterFixedFeeAmount(BillingPage.amountToClear)

        await BillingPage.clearFixedFeeAmount()

        const amount = await BillingPage.getFixedFeeAmount()

        expect(amount).toBe(0)
        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })
})