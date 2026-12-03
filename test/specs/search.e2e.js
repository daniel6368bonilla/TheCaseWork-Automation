import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SearchPage from '../pageobjects/search.page.js'

describe('TheCaseWork Search', () => {

    beforeEach(async () => {
        await LoginPage.open()

        if (await LoginPage.username.isDisplayed()) {
            await LoginPage.login(process.env.Casework_Username, process.env.Casework_Password)
        }

        try {
            await SearchPage.casesButton.waitForDisplayed()
        } catch {
            await browser.refresh()
        }

        await expect(SearchPage.casesButton).toBeDisplayed()
        await SearchPage.casesButton.click()
    })
    
    it('should display the search field', async () => {
    await expect(SearchPage.searchInput).toBeDisplayed()
    })

   it('should find an existing case', async () => {
    const caseName = await SearchPage.caseNames[0].getText()

    await SearchPage.searchInput.setValue(caseName)
    await expect(SearchPage.caseNames[0]).toHaveText(caseName)

    const results = await SearchPage.caseNames

    for (let i = 0; i < results.length; i++) {
        const resultName = await results[i].getText()
        expect(resultName.includes(caseName)).toBe(true)
        }
    })

    it('should find a case using a partial name', async () => {
    const caseName = await SearchPage.caseNames[0].getText()
    const partialName = caseName.slice(0, 2)

    await SearchPage.searchInput.setValue(partialName)
    await expect(SearchPage.caseNames[0]).toHaveText(caseName)

    const results = await SearchPage.caseNames

    for (let i = 0; i < results.length; i++) {
        const resultName = await results[i].getText()
        expect(resultName.toLowerCase().includes(partialName.toLowerCase())).toBe(true)
    }
})

    it('should find a case using uppercase and lowercase', async () => {
    const caseName = await SearchPage.caseNames[0].getText()

    await SearchPage.searchInput.setValue(caseName.toUpperCase())
    await expect(SearchPage.caseNames[0]).toHaveText(caseName)

    let results = await SearchPage.caseNames

    for (let i = 0; i < results.length; i++) {
        const resultName = await results[i].getText()
        expect(resultName.toLowerCase().includes(caseName.toLowerCase())).toBe(true)
    }

    await SearchPage.searchInput.setValue(caseName.toLowerCase())
    await expect(SearchPage.caseNames[0]).toHaveText(caseName)

    results = await SearchPage.caseNames

    for (let i = 0; i < results.length; i++) {
        const resultName = await results[i].getText()
        expect(resultName.toLowerCase().includes(caseName.toLowerCase())).toBe(true)
    }
    })

    it('should not find a non-existing case', async () => {
    const invalidName = 'NonExistingCase' 

    await SearchPage.searchInput.setValue(invalidName)
    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)
    })

    it('should search using special characters', async () => {
    const specialCharacters = '@#$%'

    await SearchPage.searchInput.setValue(specialCharacters)
    await expect(SearchPage.searchInput).toHaveValue(specialCharacters)
    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)
    })

    it('should display all cases when the search field is empty', async () => {
    const totalCases = await SearchPage.caseNames.length

    await SearchPage.searchInput.setValue('')
    await expect(SearchPage.searchInput).toHaveValue('')
    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })

    it('should clear the search field using the X button', async () => {
    const totalCases = await SearchPage.caseNames.length

    await SearchPage.searchInput.setValue('InvalidCase')
    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(0)

    await SearchPage.clearButton.click()

    await expect(SearchPage.searchInput).toHaveValue('')
    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })
})



