import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SearchPage from '../pageobjects/search.page.js'
import RetainedDatePage from '../pageobjects/retainedDate.page.js'

describe('Retained Date Tests', () => {

    beforeEach(async () => {
        await LoginPage.open()

        if (await LoginPage.username.isDisplayed()) {
            await LoginPage.login(
                process.env.Casework_Username,
                process.env.Casework_Password
            )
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

    it('should open the retained date calendar', async () => {
        await RetainedDatePage.retainedDateInput.click()
        await expect(RetainedDatePage.retainedDateInput).toHaveAttribute('aria-expanded', 'true')
    })

    it('should allow the user to select a retained date', async () => {
    await RetainedDatePage.retainedDateInput.click()

    const days = await RetainedDatePage.calendarDays
    await days[15].click()

    await expect(RetainedDatePage.retainedDateInput).not.toHaveValue('')
    await expect(RetainedDatePage.retainedDateInput).toHaveAttribute('aria-expanded', 'false')
    })

    it('should navigate to the previous month', async () => {
    await RetainedDatePage.retainedDateInput.click()

    const currentMonth = await RetainedDatePage.monthAndYear.getText()

    await RetainedDatePage.previousMonthButton.click()

    await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)
    })

    it('should navigate to the next month', async () => {
    await RetainedDatePage.retainedDateInput.click()

    const currentMonth = await RetainedDatePage.monthAndYear.getText()

    await RetainedDatePage.nextMonthButton.click()

    await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)
    })

    it('should navigate to the previous year', async () => {
    await RetainedDatePage.retainedDateInput.click()

    const currentYear = await RetainedDatePage.yearButton.getText()

    await RetainedDatePage.previousYearButton.click()

    await expect(RetainedDatePage.yearButton).toHaveText(String(Number(currentYear) - 1))
    })

    it('should navigate to the next year', async () => {
    await RetainedDatePage.retainedDateInput.click()

    const currentYear = await RetainedDatePage.yearButton.getText()

    await RetainedDatePage.nextYearButton.click()

    await expect(RetainedDatePage.yearButton).toHaveText(String(Number(currentYear) + 1))
    })

    it('should return to the current month using Go to today', async () => {
    await RetainedDatePage.retainedDateInput.click()
    await expect(RetainedDatePage.monthAndYear).not.toHaveText('')
    const currentMonth = await RetainedDatePage.monthAndYear.getText()

    await RetainedDatePage.previousMonthButton.click()

    await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)

    await RetainedDatePage.goTodayButton.click()

    await expect(RetainedDatePage.monthAndYear).toHaveText(currentMonth)
    })

    it('should display an error when the retained date is empty', async () => {
    await RetainedDatePage.fillRequiredFields('Test Case')

    await expect(RetainedDatePage.retainedDateInput).toHaveValue('')

    await RetainedDatePage.submitCreateButton.click()

    await expect(RetainedDatePage.retainedDateError).toBeDisplayed()
    })

    it('should accept a valid retained date after displaying an error', async () => {
    await RetainedDatePage.fillRequiredFields('Test Case')
    await RetainedDatePage.submitCreateButton.click()

    await expect(RetainedDatePage.retainedDateError).toBeDisplayed()

    await RetainedDatePage.retainedDateInput.click()

    const days = await RetainedDatePage.calendarDays
    await days[15].click()

    await expect(RetainedDatePage.retainedDateInput).not.toHaveValue('')
    })

    it('should not allow invalid text in the retained date field', async () => {
    await RetainedDatePage.retainedDateInput.click()
    await browser.keys('abc123')

    await expect(RetainedDatePage.retainedDateInput).toHaveValue('')
    })
})