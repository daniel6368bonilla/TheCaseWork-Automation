import { $, $$, browser } from '@wdio/globals'
import CaseWorkPage from './casework.js'

class RetainedDatePage extends CaseWorkPage {

    caseName = 'Test Case'
    invalidText = 'abc123'

    calendarNavigationButton(direction, period) {
        return $(`button[title^="Go to ${direction} ${period}"]`)
    }

    get createCaseButton() {
        return $('[data-testid="cases-page-create-case-button"]')
    }

    get retainedDateInput() {
        return $('[data-testid="case-retained-date-picker"]')
    }

    get calendarDays() {
        return $$('.fui-CalendarDayGrid__dayButton')
    }

    get monthAndYear() {
        return $('.fui-CalendarDay__monthAndYear')
    }

    get yearButton() {
        return $('button[aria-label$="change year"]')
    }

    get goTodayButton() {
        return $('.fui-Calendar__goTodayButton')
    }

    get retainedDateError() {
        return $("span='Retained Date'")
    }

    get retainedByOptions() {
        return $$('[role="option"]')
    }

    get caseNameInput() {
        return $('[data-testid="case-info-card-name-input"]')
    }

    get retainedByDropdown() {
        return $('[data-testid="client-party-dropdown"]')
    }

    get submitCreateButton() {
        return $('[data-testid="add-case-create-button"]')
    }

    async openCreateCaseForm() {
        await this.createCaseButton.click()
    }

    async openRetainedDateCalendar() {
        await this.retainedDateInput.click()
    }

    async selectCalendarDay() {
        const days = await this.calendarDays
        const index = Math.floor(days.length / 2)

        await days[index].click()
    }

    async navigateCalendar(direction, period) {
        await this.calendarNavigationButton(direction, period).click()
    }

    async getCurrentMonth() {
        return await this.monthAndYear.getText()
    }

    async getPreviousYear() {
        const currentYear = await this.yearButton.getText()
        return String(Number(currentYear) - 1)
    }

    async getNextYear() {
        const currentYear = await this.yearButton.getText()
        return String(Number(currentYear) + 1)
    }

    async returnToToday() {
        await this.goTodayButton.click()
    }

    async fillRequiredFields(caseName) {
        await this.caseNameInput.setValue(caseName)
        await this.retainedByDropdown.click()

        const clients = await this.retainedByOptions
        await clients[0].click()
    }

    async submitCreateCase() {
        await this.submitCreateButton.click()
    }

    async enterInvalidDateText() {
        await browser.keys(this.invalidText)
    }
}

export default new RetainedDatePage()