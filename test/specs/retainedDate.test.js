import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SearchPage from '../pageobjects/search.js'
import RetainedDatePage from '../pageobjects/retainedDate.js'

describe('Retained Date Tests', () => {

    beforeEach(async () => {
        await LoginPage.openAndLoginToCaseWork()
        await SearchPage.openCasesPage()
        await RetainedDatePage.openCreateCaseForm()
    })

    it('should open the retained date calendar', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        await expect(RetainedDatePage.retainedDateInput)
            .toHaveAttribute('aria-expanded', 'true')
    })

    it('should allow the user to select a retained date', async () => {
        await RetainedDatePage.openRetainedDateCalendar()
        await RetainedDatePage.selectCalendarDay()

        await expect(RetainedDatePage.retainedDateInput).not.toHaveValue('')
        await expect(RetainedDatePage.retainedDateInput)
            .toHaveAttribute('aria-expanded', 'false')
    })

    it('should navigate to the previous month', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        const currentMonth = await RetainedDatePage.getCurrentMonth()

        await RetainedDatePage.navigateCalendar('previous', 'month')

        await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)
    })

    it('should navigate to the next month', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        const currentMonth = await RetainedDatePage.getCurrentMonth()

        await RetainedDatePage.navigateCalendar('next', 'month')

        await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)
    })

    it('should navigate to the previous year', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        const previousYear = await RetainedDatePage.getPreviousYear()

        await RetainedDatePage.navigateCalendar('previous', 'year')

        await expect(RetainedDatePage.yearButton).toHaveText(previousYear)
    })

    it('should navigate to the next year', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        const nextYear = await RetainedDatePage.getNextYear()

        await RetainedDatePage.navigateCalendar('next', 'year')

        await expect(RetainedDatePage.yearButton).toHaveText(nextYear)
    })

    it('should return to the current month using Go to today', async () => {
        await RetainedDatePage.openRetainedDateCalendar()

        await expect(RetainedDatePage.monthAndYear).not.toHaveText('')

        const currentMonth = await RetainedDatePage.getCurrentMonth()

        await RetainedDatePage.navigateCalendar('previous', 'month')

        await expect(RetainedDatePage.monthAndYear).not.toHaveText(currentMonth)

        await RetainedDatePage.returnToToday()

        await expect(RetainedDatePage.monthAndYear).toHaveText(currentMonth)
    })

    it('should display an error when the retained date is empty', async () => {
        await RetainedDatePage.fillRequiredFields(RetainedDatePage.caseName)

        await expect(RetainedDatePage.retainedDateInput).toHaveValue('')

        await RetainedDatePage.submitCreateCase()

        await expect(RetainedDatePage.retainedDateError).toBeDisplayed()
    })

    it('should accept a valid retained date after displaying an error', async () => {
        await RetainedDatePage.fillRequiredFields(RetainedDatePage.caseName)
        await RetainedDatePage.submitCreateCase()

        await expect(RetainedDatePage.retainedDateError).toBeDisplayed()

        await RetainedDatePage.openRetainedDateCalendar()
        await RetainedDatePage.selectCalendarDay()

        await expect(RetainedDatePage.retainedDateInput).not.toHaveValue('')
    })

    it('should not allow invalid text in the retained date field', async () => {
        await RetainedDatePage.openRetainedDateCalendar()
        await RetainedDatePage.enterInvalidDateText()

        await expect(RetainedDatePage.retainedDateInput).toHaveValue('')
    })
})