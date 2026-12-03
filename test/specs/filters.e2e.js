import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SearchPage from '../pageobjects/search.page.js'
import FiltersPage from '../pageobjects/filters.page.js'

describe('TheCaseWork Filters', () => {

    beforeEach(async () => {
        await LoginPage.open()

        if (await LoginPage.username.isDisplayed()) {
            await LoginPage.login(process.env.Casework_Username, process.env.Casework_Password)
        }

        try {
            await SearchPage.casesButton.waitForDisplayed()
        } catch {
            await browser.refresh()
            await SearchPage.casesButton.waitForDisplayed()
        }

        await expect(SearchPage.casesButton).toBeDisplayed()
        await SearchPage.casesButton.click()
        await FiltersPage.filterButton.click()
    })

    it('should display all four filters', async () => {
        await expect(FiltersPage.assignedUser).toBeDisplayed()
        await expect(FiltersPage.client).toBeDisplayed()
        await expect(FiltersPage.caseType).toBeDisplayed()
        await expect(FiltersPage.caseStatus).toBeDisplayed()
    })

   it('should open and close all filters', async () => {

    const filters = [
        FiltersPage.assignedUser,
        FiltersPage.client,
        FiltersPage.caseType,
        FiltersPage.caseStatus
    ]

    for (let i = 0; i < filters.length; i++) {

        if (await filters[i].getAttribute('aria-expanded') === 'false') {
            await filters[i].waitForClickable()
            await filters[i].click()
        }

        await expect(filters[i]).toHaveAttribute('aria-expanded', 'true')

        await filters[i].waitForClickable()
        await filters[i].click()

        await expect(filters[i]).toHaveAttribute('aria-expanded', 'false')
    }
    })

    it('should display available options for all filters', async () => {

    const users = await FiltersPage.assignedUserOptions
    await expect(users[0]).toBeDisplayed()

    await FiltersPage.client.click()
    const clients = await FiltersPage.clientOptions
    await expect(clients[0]).toBeDisplayed()

    await FiltersPage.caseType.click()
    const types = await FiltersPage.caseTypeOptions
    await expect(types[0]).toBeDisplayed()

    await FiltersPage.caseStatus.waitForClickable()
    await FiltersPage.caseStatus.click()
    await expect(FiltersPage.caseStatus).toHaveAttribute('aria-expanded', 'true')

    const statuses = await FiltersPage.caseStatusOptions
    await expect(statuses[0]).toBeDisplayed()
    })

   it('should apply the assigned user filter', async () => {

    const users = await FiltersPage.assignedUserNames
    const userName = await users[0].getText()

    const options = await FiltersPage.assignedUserOptions
    await options[0].waitForClickable()
    await options[0].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()

    const selectedName = await FiltersPage.selectedUser.getText()
    expect(selectedName.includes(userName)).toBe(true)

    await FiltersPage.closeFilters.waitForClickable()
    await FiltersPage.closeFilters.click()
    await expect(FiltersPage.closeFilters).not.toBeDisplayed()

    await FiltersPage.morePeople.waitForClickable()
    await FiltersPage.morePeople.click()

    await expect(FiltersPage.assignedUsers).toBeDisplayed()

    const assignedNames = await FiltersPage.assignedUsers.getText()
    expect(assignedNames.includes(userName)).toBe(true)
    })

    it('should apply the client filter', async () => {

    if (await FiltersPage.assignedUser.getAttribute('aria-expanded') === 'true') {
        await FiltersPage.assignedUser.waitForClickable()
        await FiltersPage.assignedUser.click()
        await expect(FiltersPage.assignedUser).toHaveAttribute('aria-expanded', 'false')
    }

    await FiltersPage.client.waitForClickable()
    await FiltersPage.client.click()
    await expect(FiltersPage.client).toHaveAttribute('aria-expanded', 'true')

    const clients = await FiltersPage.clientNames
    await clients[0].waitForDisplayed()
    const clientName = await clients[0].getAttribute('title')
    const options = await FiltersPage.clientOptions
    
    await options[0].click()
    await expect(FiltersPage.selectedClient).toBeDisplayed()
    await expect(FiltersPage.selectedClient).toHaveText(`Client: ${clientName}`)
    await FiltersPage.closeFilters.waitForClickable()
    await FiltersPage.closeFilters.click()

    const results = await FiltersPage.clientResults

    expect(results.length).toBeGreaterThan(0)

    for (let i = 0; i < results.length; i++) {
    const resultName = await results[i].getAttribute('aria-label')
    expect(resultName).toBe(clientName)
    }
    })

    it('should apply the case type filter', async () => {

    await FiltersPage.caseType.waitForClickable()
    await FiltersPage.caseType.click()
    await expect(FiltersPage.caseType).toHaveAttribute('aria-expanded', 'true')

    const options = await FiltersPage.caseTypeOptions
    const optionId = await options[0].getAttribute('data-testid')
    const typeName = optionId.replace('case-filter-add-case-type-filter-button-', '')

    await options[0].waitForClickable()
    await options[0].click()

    await expect(FiltersPage.selectedCaseType).toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).toHaveText(`Case Type: ${typeName}`)
    await FiltersPage.closeFilters.waitForClickable()
    await FiltersPage.closeFilters.click()

    const results = await FiltersPage.caseTypeResults

    expect(results.length).toBeGreaterThan(0)

    for (let i = 0; i < results.length; i++) {
    const resultType = await results[i].getText()
    expect(resultType).toBe(typeName)
}
    })

    it('should apply the case status filter', async () => {

    await FiltersPage.caseStatus.waitForClickable()
    await FiltersPage.caseStatus.click()
    await expect(FiltersPage.caseStatus).toHaveAttribute('aria-expanded', 'true')

    const options = await FiltersPage.caseStatusOptions
    const optionId = await options[0].getAttribute('data-testid')
    const statusName = optionId.replace('case-filter-add-status-filter-button-', '')

    await options[0].waitForClickable()
    await options[0].click()
    await FiltersPage.selectedCaseStatus.waitForDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toHaveText(`Status: ${statusName}`)
    await FiltersPage.closeFilters.waitForClickable()
    await FiltersPage.closeFilters.click()

    const results = await FiltersPage.caseStatusResults
    expect(results.length).toBeGreaterThan(0)

    for (let i = 0; i < results.length; i++) {
    const resultStatus = await results[i].getText()
    expect(resultStatus).toBe(statusName)
    }
    })

    it('should apply multiple filters', async () => {

    const users = await FiltersPage.assignedUserOptions
    await users[0].waitForClickable()
    await users[0].click()
    await expect(FiltersPage.selectedUser).toBeDisplayed()

    await FiltersPage.client.waitForClickable()
    await FiltersPage.client.click()

    const clients = await FiltersPage.clientOptions
    await clients[0].waitForClickable()
    await clients[0].click()
    await expect(FiltersPage.selectedClient).toBeDisplayed()

    await FiltersPage.caseType.waitForClickable()
    await FiltersPage.caseType.click()

    const types = await FiltersPage.caseTypeOptions
    await types[0].waitForClickable()
    await types[0].click()
    await expect(FiltersPage.selectedCaseType).toBeDisplayed()

    await FiltersPage.caseStatus.waitForClickable()
    await FiltersPage.caseStatus.click()

    const statuses = await FiltersPage.caseStatusOptions
    await statuses[0].waitForClickable()
    await statuses[0].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()
    await expect(FiltersPage.selectedClient).toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toBeDisplayed()
    })

    it('should clear all selected filters', async () => {

    const totalCases = await SearchPage.caseNames.length

    const users = await FiltersPage.assignedUserOptions
    await users[0].waitForClickable()
    await users[0].click()
    await expect(FiltersPage.selectedUser).toBeDisplayed()

    await FiltersPage.client.waitForClickable()
    await FiltersPage.client.click()

    const clients = await FiltersPage.clientOptions
    await clients[0].waitForClickable()
    await clients[0].click()
    await expect(FiltersPage.selectedClient).toBeDisplayed()

    await FiltersPage.clearFilters.waitForClickable()
    await FiltersPage.clearFilters.click()

    await expect(FiltersPage.selectedUser).not.toBeDisplayed()
    await expect(FiltersPage.selectedClient).not.toBeDisplayed()

    await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })

    it('should close the filters panel', async () => {

    await expect(FiltersPage.closeFilters).toBeDisplayed()

    await FiltersPage.closeFilters.waitForClickable()
    await FiltersPage.closeFilters.click()

    await expect(FiltersPage.closeFilters).not.toBeDisplayed()
    await expect(FiltersPage.assignedUser).not.toBeDisplayed()
    await expect(FiltersPage.client).not.toBeDisplayed()
    await expect(FiltersPage.caseType).not.toBeDisplayed()
    await expect(FiltersPage.caseStatus).not.toBeDisplayed()
    })

    it('should apply different assigned user filters', async () => {
    const users = await FiltersPage.assignedUserNames
    const options = await FiltersPage.assignedUserOptions

    const firstUser = await users[0].getText()
    const lastUser = await users[users.length - 1].getText()
    expect(firstUser.length).not.toBe(lastUser.length)

    await options[0].waitForClickable()
    await options[0].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()
    await expect(FiltersPage.selectedUser).toHaveText(`User: ${firstUser}`)

    await FiltersPage.clearFilters.click()

    const newOptions = await FiltersPage.assignedUserOptions

    await newOptions[newOptions.length - 1].waitForClickable()
    await newOptions[newOptions.length - 1].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()
    await expect(FiltersPage.selectedUser).toHaveText(`User: ${lastUser}`)
    })

    it('should apply different client filters', async () => {
    await FiltersPage.assignedUser.click()
    await FiltersPage.client.waitForClickable()
    await FiltersPage.client.click()

    const clients = await FiltersPage.clientNames
    const options = await FiltersPage.clientOptions

    const firstClient = await clients[0].getAttribute('title')
    const lastClient = await clients[clients.length - 1].getAttribute('title')

    await options[0].waitForClickable()
    await options[0].click()

    await expect(FiltersPage.selectedClient).toBeDisplayed()
    await expect(FiltersPage.selectedClient).toHaveText(`Client: ${firstClient}`)

    await FiltersPage.clearFilters.click()

    const newOptions = await FiltersPage.clientOptions

    await newOptions[newOptions.length - 1].waitForClickable()
    await newOptions[newOptions.length - 1].click()

    await expect(FiltersPage.selectedClient).toBeDisplayed()
    await expect(FiltersPage.selectedClient).toHaveText(`Client: ${lastClient}`)
    })

    it('should apply different case type filters', async () => {
    await FiltersPage.caseType.waitForClickable()
    await FiltersPage.caseType.click()

    const options = await FiltersPage.caseTypeOptions

    const firstId = await options[0].getAttribute('data-testid')
    const lastId = await options[options.length - 1].getAttribute('data-testid')

    const firstType = firstId.replace('case-filter-add-case-type-filter-button-', '')
    const lastType = lastId.replace('case-filter-add-case-type-filter-button-', '')

    await options[0].waitForClickable()
    await options[0].click()

    await expect(FiltersPage.selectedCaseType).toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).toHaveText(`Case Type: ${firstType}`)

    await FiltersPage.clearFilters.click()

    const newOptions = await FiltersPage.caseTypeOptions

    await newOptions[newOptions.length - 1].waitForClickable()
    await newOptions[newOptions.length - 1].click()

    await expect(FiltersPage.selectedCaseType).toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).toHaveText(`Case Type: ${lastType}`)
    })

    it('should apply different case status filters', async () => {
    await FiltersPage.caseStatus.waitForClickable()
    await FiltersPage.caseStatus.click()

    const options = await FiltersPage.caseStatusOptions

    const firstId = await options[0].getAttribute('data-testid')
    const lastId = await options[options.length - 1].getAttribute('data-testid')

    const firstStatus = firstId.replace('case-filter-add-status-filter-button-', '')
    const lastStatus = lastId.replace('case-filter-add-status-filter-button-', '')

    await options[0].waitForClickable()
    await options[0].click()

    await FiltersPage.selectedCaseStatus.waitForDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toHaveText(`Status: ${firstStatus}`)

    await FiltersPage.clearFilters.click()

    const newOptions = await FiltersPage.caseStatusOptions

    await newOptions[newOptions.length - 1].waitForClickable()
    await newOptions[newOptions.length - 1].click()

    await FiltersPage.selectedCaseStatus.waitForDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toHaveText(`Status: ${lastStatus}`)
    })

    it('should apply different filter combinations', async () => {

    // Assigned User + Client
    const users = await FiltersPage.assignedUserOptions
    await users[0].waitForClickable()
    await users[0].click()

    await FiltersPage.client.waitForClickable()
    await FiltersPage.client.click()

    const clients = await FiltersPage.clientOptions
    await clients[0].waitForClickable()
    await clients[0].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()
    await expect(FiltersPage.selectedClient).toBeDisplayed()

    await FiltersPage.clearFilters.waitForClickable()
    await FiltersPage.clearFilters.click()

    await expect(FiltersPage.selectedUser).not.toBeDisplayed()
    await expect(FiltersPage.selectedClient).not.toBeDisplayed()

    // Case Type + Case Status
    await FiltersPage.caseType.waitForClickable()
    await FiltersPage.caseType.click()

    const types = await FiltersPage.caseTypeOptions
    await types[0].waitForClickable()
    await types[0].click()

    await FiltersPage.caseStatus.waitForClickable()
    await FiltersPage.caseStatus.click()

    const statuses = await FiltersPage.caseStatusOptions
    await statuses[0].waitForClickable()
    await statuses[0].click()

    await expect(FiltersPage.selectedCaseType).toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toBeDisplayed()

    await FiltersPage.clearFilters.waitForClickable()
    await FiltersPage.clearFilters.click()

    await expect(FiltersPage.selectedCaseType).not.toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).not.toBeDisplayed()

    // Assigned User + Case Status
    if (await FiltersPage.assignedUser.getAttribute('aria-expanded') === 'false') {
        await FiltersPage.assignedUser.click()
    }

    const newUsers = await FiltersPage.assignedUserOptions
    await newUsers[0].waitForClickable()
    await newUsers[0].click()

    if (await FiltersPage.caseStatus.getAttribute('aria-expanded') === 'false') {
        await FiltersPage.caseStatus.click()
    }

    const newStatuses = await FiltersPage.caseStatusOptions
    await newStatuses[0].waitForClickable()
    await newStatuses[0].click()

    await expect(FiltersPage.selectedUser).toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).toBeDisplayed()

    await FiltersPage.clearFilters.waitForClickable()
    await FiltersPage.clearFilters.click()

    await expect(FiltersPage.selectedUser).not.toBeDisplayed()
    await expect(FiltersPage.selectedCaseStatus).not.toBeDisplayed()

    // Client + Case Type
    if (await FiltersPage.client.getAttribute('aria-expanded') === 'false') {
        await FiltersPage.client.click()
    }

    const newClients = await FiltersPage.clientOptions
    await newClients[0].waitForClickable()
    await newClients[0].click()

    if (await FiltersPage.caseType.getAttribute('aria-expanded') === 'false') {
        await FiltersPage.caseType.click()
    }

    const newTypes = await FiltersPage.caseTypeOptions
    await newTypes[0].waitForClickable()
    await newTypes[0].click()

    await expect(FiltersPage.selectedClient).toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).toBeDisplayed()

    await FiltersPage.clearFilters.waitForClickable()
    await FiltersPage.clearFilters.click()

    await expect(FiltersPage.selectedClient).not.toBeDisplayed()
    await expect(FiltersPage.selectedCaseType).not.toBeDisplayed()
    })
})