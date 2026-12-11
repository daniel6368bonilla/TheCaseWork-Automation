import { $, $$, expect} from '@wdio/globals'
import CaseWorkPage from './casework.js'

class FiltersPage extends CaseWorkPage {

    filterNames = [
        'Filter By Assigned User',
        'Filter By Client',
        'Filter By Case Type',
        'Filter By Case Status'
    ]

    filterTypes = ['user', 'client', 'case-type', 'status']

    caseFilterDropdowns(name) {
        return $(`//button[div[text()='${name}']]`)
    }

    filterOptions(type) {
        return $$(`[data-testid^="case-filter-add-${type}-filter-button-"]`)
    }

    selectedFilter(type) {
        return $(`[data-testid^="cases-page-${type}-filter-tag-"]`)
    }

    get filterButton() {
        return $('[data-testid="cases-page-filters-button"]')
    }

    get assignedUserNames() {
        return $$('.fui-AccordionPanel .fui-Persona__primaryText')
    }

    get clientNames() {
        return $$('div:has(> div > button[data-testid^="case-filter-add-client-filter-button-"]) .fui-Persona__primaryText span[title]')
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

    async openFiltersPanel() {
        await this.filterButton.waitForClickable()
        await this.filterButton.click()
    }

    async openFilterDropdown(name) {
        const dropdown = this.caseFilterDropdowns(name)

        if (await dropdown.getAttribute('aria-expanded') === 'false') {
            await dropdown.waitForClickable()
            await dropdown.click()
        }
    }

    async closeFilterDropdown(name) {
        const dropdown = this.caseFilterDropdowns(name)

        if (await dropdown.getAttribute('aria-expanded') === 'true') {
            await dropdown.waitForClickable()
            await dropdown.click()
        }
    }

    async selectFirstOption(type) {
        const options = await this.filterOptions(type)
        await options[0].waitForClickable()
        await options[0].click()
    }

    async selectLastOption(type) {
        const options = await this.filterOptions(type)
        await options[options.length - 1].waitForClickable()
        await options[options.length - 1].click()
        await this.selectedFilter(type).waitForDisplayed()
    }

    async closeFiltersPanel() {
        await this.closeFilters.waitForClickable()
        await this.closeFilters.click()
    }

    async clearAllFilters() {
        await this.clearFilters.waitForClickable()
        await this.clearFilters.click()
    }

    async openAssignedUsersDialog() {
        await this.morePeople.waitForClickable()
        await this.morePeople.click()
    }

    async getUserName(index) {
        const users = await this.assignedUserNames
        return await users[index].getText()
    }

    async getClientName(index) {
        const clients = await this.clientNames
        return await clients[index].getAttribute('title')
    }

    async getFilterOptionName(type, index) {
        const options = await this.filterOptions(type)
        const optionId = await options[index].getAttribute('data-testid')

        return optionId.replace(`case-filter-add-${type}-filter-button-`, '')
    }

    async getLastOptionIndex(type) {
        const options = await this.filterOptions(type)
        return options.length - 1
    }

    async getLastUserName() {
        const users = await this.assignedUserNames
        return await this.getUserName(users.length - 1)
    }

    async getLastClientName() {
        const clients = await this.clientNames
        return await this.getClientName(clients.length - 1)
    }

    async userNamesHaveDifferentLengths() {
        const firstUser = await this.getUserName(0)
        const lastUser = await this.getLastUserName()

        return firstUser.length !== lastUser.length
    }

    async getLastFilterOptionName(type) {
        const index = await this.getLastOptionIndex(type)
        return await this.getFilterOptionName(type, index)
    }

    async filterResultsMatch(results, name, attribute) {
        if (results.length === 0) {
            return false
        }

        for (let i = 0; i < results.length; i++) {
            let resultName

            if (attribute) {
                resultName = await results[i].getAttribute(attribute)
            } else {
                resultName = await results[i].getText()
            }

            if (resultName !== name) {
                return false
            }
        }

        return true
        }

    async applyFilters(names, types) {
        for (let i = 0; i < names.length; i++) {
            await this.openFilterDropdown(names[i])
            await this.selectFirstOption(types[i])
        }
        }

        async verifyDropdownsOpenAndClose() {
    for (let i = 0; i < this.filterNames.length; i++) {
        const name = this.filterNames[i]

        await this.openFilterDropdown(name)
        await expect(this.caseFilterDropdowns(name)).toHaveAttribute('aria-expanded', 'true')

        await this.closeFilterDropdown(name)
        await expect(this.caseFilterDropdowns(name)).toHaveAttribute('aria-expanded', 'false')
    }
    }
}

export default new FiltersPage()