import { $,$$ } from '@wdio/globals'
import Page from './page.js'

class RetainedDatePage extends Page {

    get createCaseButton() {
        return $('[data-testid="cases-page-create-case-button"]')
    }

    get retainedDateInput() {
    return $('[data-testid="case-retained-date-picker"]')
    }

    get calendarDays() {
    return $$('.fui-CalendarDayGrid__dayButton')
    }

    get previousMonthButton() {
    return $('button[title^="Go to previous month"]')
}

    get monthAndYear() {
    return $('.fui-CalendarDay__monthAndYear')
    }

    get nextMonthButton() {
    return $('button[title^="Go to next month"]')
    }

    get yearButton() {
    return $('button[aria-label$="change year"]')
    }

    get previousYearButton() {
    return $('button[title^="Go to previous year"]')
    }

    get nextYearButton() {
    return $('button[title^="Go to next year"]')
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

    async fillRequiredFields(caseName) {
    await this.caseNameInput.setValue(caseName)
    await this.retainedByDropdown.click()

    const clients = await this.retainedByOptions
    await clients[0].click()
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
}


export default new RetainedDatePage()