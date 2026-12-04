import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SearchPage from '../pageobjects/search.page.js'
import RetainedDatePage from '../pageobjects/retainedDate.page.js'
import BillingPage from '../pageobjects/billing.page.js'

describe('Billing Tests', () => {

    beforeEach(async () => {
        await LoginPage.open()

        if (await LoginPage.username.isDisplayed()) {
            await LoginPage.login(process.env.Casework_Username, process.env.Casework_Password)
        }

        try {
            await SearchPage.casesButton.waitForDisplayed({ timeout: 15000 })
        } catch {
            await browser.refresh()
        }

        await expect(SearchPage.casesButton).toBeDisplayed()
        await SearchPage.casesButton.click()
        await RetainedDatePage.createCaseButton.click()
    })

    it('should display Hourly as the default billing option', async () => {
        await expect(BillingPage.fixedFeeSwitch).not.toBeSelected()
        await expect(BillingPage.estimatedHoursInput).toBeDisplayed()
        await expect(BillingPage.fixedFeeInput).not.toBeDisplayed()
    })

    it('should switch from Hourly to Fixed Fee', async () => {
    await BillingPage.fixedFeeSwitch.click()

    await expect(BillingPage.fixedFeeSwitch).toBeSelected()
    await expect(BillingPage.fixedFeeInput).toBeDisplayed()
    await expect(BillingPage.estimatedHoursInput).not.toBeDisplayed()
    })

    it('should switch from Fixed Fee to Hourly', async () => {
    await BillingPage.fixedFeeSwitch.click()
    await expect(BillingPage.fixedFeeInput).toBeDisplayed()

    await BillingPage.fixedFeeSwitch.click()

    await expect(BillingPage.fixedFeeSwitch).not.toBeSelected()
    await expect(BillingPage.estimatedHoursInput).toBeDisplayed()
    await expect(BillingPage.fixedFeeInput).not.toBeDisplayed()
    })

    it('should accept valid estimated hours', async () => {
    const hours = ['1', '25', '10.5', '0.5']

    for (let i = 0; i < hours.length; i++) {
        await BillingPage.estimatedHoursInput.setValue(hours[i])
        await expect(BillingPage.estimatedHoursInput).toHaveValue(hours[i])
    }
    })

    it('should display an error for invalid estimated hours', async () => {
    const invalidHours = ['-5', '@#$%', 'abc']

    for (let i = 0; i < invalidHours.length; i++) {
        await BillingPage.estimatedHoursInput.setValue(invalidHours[i])
        await expect(BillingPage.invalidCharactersError).toBeDisplayed()
    }
    })

    it('should remove the error after entering valid estimated hours', async () => {
    await BillingPage.estimatedHoursInput.setValue('-5')
    await expect(BillingPage.invalidCharactersError).toBeDisplayed()

    await BillingPage.estimatedHoursInput.setValue('10')
    await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    await expect(BillingPage.estimatedHoursInput).toHaveValue('10')
    })

    it('should accept zero as estimated hours', async () => {
    await BillingPage.estimatedHoursInput.setValue('0')

    await expect(BillingPage.estimatedHoursInput).toHaveValue('0')
    await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should not exceed the maximum length of estimated hours', async () => {
    const maxLength = await BillingPage.estimatedHoursInput.getAttribute('maxlength')

    await BillingPage.estimatedHoursInput.setValue('123456789')

    const hours = await BillingPage.estimatedHoursInput.getValue()

    expect(hours.length).toBe(Number(maxLength))
    })

    it('should accept valid fixed fee amounts', async () => {
    await BillingPage.fixedFeeSwitch.click()

    const amounts = ['100', '250', '150.50', '0.50']

    for (let i = 0; i < amounts.length; i++) {
        await BillingPage.fixedFeeInput.setValue(amounts[i])

        const amount = await BillingPage.fixedFeeInput.getValue()

        expect(Number(amount)).toBe(Number(amounts[i]))
        await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    }
    })

   it('should not allow letters or special characters in fixed fee', async () => {
    await BillingPage.fixedFeeSwitch.click()

    const invalidAmounts = ['@#$%', 'abc']

    for (let i = 0; i < invalidAmounts.length; i++) {
        await BillingPage.fixedFeeInput.click()

        const amount = await BillingPage.fixedFeeInput.getValue()

        await browser.keys(invalidAmounts[i])

        const newAmount = await BillingPage.fixedFeeInput.getValue()

        expect(Number(newAmount)).toBe(Number(amount))
    }
    })

    it('should display an error for negative fixed fee amounts', async () => {
    await BillingPage.fixedFeeSwitch.click()

    const negativeAmounts = ['-5', '-100', '-0.5']

    for (let i = 0; i < negativeAmounts.length; i++) {
        await BillingPage.fixedFeeInput.click()
        await browser.keys('Home')
        await browser.keys(['Shift', 'End'])
        await browser.keys(negativeAmounts[i])

        await expect(BillingPage.fixedFeeInput).toHaveValue(negativeAmounts[i])
        await expect(BillingPage.invalidCharactersError).toBeDisplayed()
    }
    })

    it('should accept zero as a fixed fee amount', async () => {
    await BillingPage.fixedFeeSwitch.click()
    await BillingPage.fixedFeeInput.click()

    await browser.keys('Home')
    await browser.keys(['Shift', 'End'])
    await browser.keys('0')

    const amount = await BillingPage.fixedFeeInput.getValue()

    expect(Number(amount)).toBe(0)
    await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should allow the user to clear estimated hours', async () => {
    await BillingPage.estimatedHoursInput.setValue('25')
    await expect(BillingPage.estimatedHoursInput).toHaveValue('25')

    await BillingPage.estimatedHoursInput.clearValue()

    await expect(BillingPage.estimatedHoursInput).toHaveValue('')
    await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })

    it('should allow the user to clear the fixed fee amount', async () => {
    await BillingPage.fixedFeeSwitch.click()
    await BillingPage.fixedFeeInput.setValue('250')

    await BillingPage.fixedFeeInput.click()
    await browser.keys('Home')
    await browser.keys(['Shift', 'End'])
    await browser.keys('Backspace')

    const amount = await BillingPage.fixedFeeInput.getValue()

    expect(Number(amount)).toBe(0)
    await expect(BillingPage.invalidCharactersError).not.toBeDisplayed()
    })
})