import { $, $$, browser } from '@wdio/globals'
import CaseWorkPage from './casework.js'

class SearchPage extends CaseWorkPage {

    invalidName = 'NonExistingCase'
    specialCharacters = '@#$%'
    invalidCase = 'InvalidCase'

    get casesButton() {
        return $('[data-testid="vert-nav-cases"]')
    }
    get searchInput() {
        return $('[data-testid="search-input"]')
    }
    get caseNames() {
    return $$('[role="gridcell"] button.fui-Link')
    }
    get clearButton() {
    return $('.fui-Input__contentAfter button')
    }
    async openCasesPage() {
        try {
            await this.casesButton.waitForDisplayed()
        } catch {
            await browser.refresh()
        }

        await this.casesButton.waitForDisplayed()
        await this.casesButton.click()
    }

    async searchCaseByName(name) {
        await this.searchInput.setValue(name)
    }

    async getFirstCaseName() {
        return await this.caseNames[0].getText()
    }

    async getTotalCases() {
        return await this.caseNames.length
    }

    async clearSearchField() {
        await this.clearButton.click()
    }

    async searchByPartialName(name) {
        const partialName = name.slice(0, 2)
        await this.searchCaseByName(partialName)
        return partialName
    }

    async searchByUppercase(name) {
        await this.searchCaseByName(name.toUpperCase())
    }

    async searchByLowercase(name) {
        await this.searchCaseByName(name.toLowerCase())
    }

    async searchResultsMatch(name) {
        const results = await this.caseNames

        if (results.length === 0) {
            return false
        }

        for (let i = 0; i < results.length; i++) {
            const resultName = await results[i].getText()

            if (!resultName.toLowerCase().includes(name.toLowerCase())) {
                return false
            }
        }

        return true
     }
}

export default new SearchPage()