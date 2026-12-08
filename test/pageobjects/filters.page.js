import { $,$$ } from '@wdio/globals'
import Page from './page.js'

class FiltersPage extends Page {

    get assignedUser() {
        return $("//button[div[text()='Filter By Assigned User']]")
    }

    get client() {
        return $("//button[div[text()='Filter By Client']]")
    }

    get caseType() {
        return $("//button[div[text()='Filter By Case Type']]")
    }

    get caseStatus() {
        return $("//button[div[text()='Filter By Case Status']]")
    }

    get filterButton() {
    return $('[data-testid="cases-page-filters-button"]')
    }

    get assignedUserOptions() {
    return $$('[data-testid^="case-filter-add-user-filter-button-"]')
    }

    get clientOptions() {
    return $$('[data-testid^="case-filter-add-client-filter-button-"]')
    }

    get caseTypeOptions() {
    return $$('[data-testid^="case-filter-add-case-type-filter-button-"]')
    }

    get caseStatusOptions() {
    return $$('[data-testid^="case-filter-add-status-filter-button-"]')
    }

    get assignedUserNames() {
    return $$('.fui-AccordionPanel .fui-Persona__primaryText')
    }

    get selectedUser() {
    return $('[data-testid^="cases-page-user-filter-tag-"]')
    }  
    
   get clientNames() {
    return $$('div:has(> div > button[data-testid^="case-filter-add-client-filter-button-"]) .fui-Persona__primaryText span[title]')
    }

    get selectedClient() {
    return $('[data-testid^="cases-page-client-filter-tag-"]')
    }

    get selectedCaseType() {
    return $('[data-testid^="cases-page-case-type-filter-tag-"]')
    }

    get selectedCaseStatus() {
    return $('[data-testid^="cases-page-status-filter-tag-"]')
    }

    get clearFilters() {
    return $('[data-testid="case-filter-clear-filters-button"]')
    }

    get closeFilters() {
    return $('[data-testid="case-filter-close-button"]')
    }

   get morePeople() {
    return $('button[aria-label="View more people."]')
    }

    get assignedUsers() {
    return $('[role="dialog"]')
    }

    get clientResults() {
    return $$('.fui-TableCellLayout .fui-Persona .fui-Avatar[aria-label]')
    }

    get caseTypeResults() {
    return $$('[role="gridcell"]:nth-child(2) span.fui-Text')
    }

    get caseStatusResults() {
    return $$('[role="gridcell"]:nth-child(7) span.fui-Text')
    }

    async selectFirstOption(options) {
    await options[0].waitForClickable()
    await options[0].click()
    }
}



export default new FiltersPage()