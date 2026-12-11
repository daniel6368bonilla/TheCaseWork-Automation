import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SearchPage from '../pageobjects/search.js'

describe('TheCaseWork Search', () => {

    beforeEach(async () => {
        await LoginPage.openAndLoginToCaseWork()
        await SearchPage.openCasesPage()
    })

    it('should display the search field', async () => {
        await expect(SearchPage.searchInput).toBeDisplayed()
    })

    it('should find an existing case', async () => {
        const caseName = await SearchPage.getFirstCaseName()

        await SearchPage.searchCaseByName(caseName)

        await expect(SearchPage.caseNames[0]).toHaveText(caseName)
        expect(await SearchPage.searchResultsMatch(caseName)).toBe(true)
    })

    it('should find a case using a partial name', async () => {
        const caseName = await SearchPage.getFirstCaseName()
        const partialName = await SearchPage.searchByPartialName(caseName)

        await expect(SearchPage.caseNames[0]).toHaveText(caseName)
        expect(await SearchPage.searchResultsMatch(partialName)).toBe(true)
    })

    it('should find a case using uppercase and lowercase', async () => {
        const caseName = await SearchPage.getFirstCaseName()

        await SearchPage.searchByUppercase(caseName)
        await expect(SearchPage.caseNames[0]).toHaveText(caseName)
        expect(await SearchPage.searchResultsMatch(caseName)).toBe(true)

        await SearchPage.searchByLowercase(caseName)
        await expect(SearchPage.caseNames[0]).toHaveText(caseName)
        expect(await SearchPage.searchResultsMatch(caseName)).toBe(true)
    })

    it('should not find a non-existing case', async () => {
        await SearchPage.searchCaseByName(SearchPage.invalidName)

        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)
    })

    it('should search using special characters', async () => {
        await SearchPage.searchCaseByName(SearchPage.specialCharacters)

        await expect(SearchPage.searchInput).toHaveValue(SearchPage.specialCharacters)
        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)
    })

    it('should display all cases when the search field is empty', async () => {
        const totalCases = await SearchPage.getTotalCases()

        await SearchPage.searchCaseByName('')

        await expect(SearchPage.searchInput).toHaveValue('')
        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })

    it('should clear the search field using the X button', async () => {
        const totalCases = await SearchPage.getTotalCases()

        await SearchPage.searchCaseByName(SearchPage.invalidCase)
        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)

        await SearchPage.clearSearchField()

        await expect(SearchPage.searchInput).toHaveValue('')
        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })
})