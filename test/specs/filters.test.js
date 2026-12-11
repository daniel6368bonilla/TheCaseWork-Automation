import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SearchPage from '../pageobjects/search.js'
import FiltersPage from '../pageobjects/filters.js'

describe('TheCaseWork Filters', () => {

    beforeEach(async () => {
        await LoginPage.maximizeBrowserWindow()
        await LoginPage.openAndLoginToCaseWork()
        await SearchPage.openCasesPage()
        await FiltersPage.openFiltersPanel()
    })

    it('should display all four filters', async () => {
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[0])).toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[1])).toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[2])).toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[3])).toBeDisplayed()
    })

    it('should open and close all filters', async () => {
    await FiltersPage.verifyDropdownsOpenAndClose()
    })
    it('should display available options for all filters', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[0])
        await expect(FiltersPage.filterOptions('user')[0]).toBeDisplayed()

        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[1])
        await expect(FiltersPage.filterOptions('client')[0]).toBeDisplayed()

        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[2])
        await expect(FiltersPage.filterOptions('case-type')[0]).toBeDisplayed()

        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[3])
        await expect(FiltersPage.filterOptions('status')[0]).toBeDisplayed()
    })

    it('should apply the assigned user filter', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[0])
        const userName = await FiltersPage.getUserName(0)

        await FiltersPage.selectFirstOption('user')

        await expect(FiltersPage.selectedFilter('user')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('user')).toHaveText(`User: ${userName}`)

        await FiltersPage.closeFiltersPanel()
        await expect(FiltersPage.closeFilters).not.toBeDisplayed()

        await FiltersPage.openAssignedUsersDialog()
        await expect(FiltersPage.assignedUsers).toBeDisplayed()
        await expect(FiltersPage.assignedUsers).toHaveText(expect.stringContaining(userName))
    })

    it('should apply the client filter', async () => {
        await FiltersPage.closeFilterDropdown(FiltersPage.filterNames[0])
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[1])

        const clientName = await FiltersPage.getClientName(0)

        await FiltersPage.selectFirstOption('client')
        await expect(FiltersPage.selectedFilter('client')).toHaveText(`Client: ${clientName}`)

        await FiltersPage.closeFiltersPanel()

        expect(await FiltersPage.filterResultsMatch(
            await FiltersPage.clientResults, clientName, 'aria-label'
        )).toBe(true)
    })

    it('should apply the case type filter', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[2])

        const typeName = await FiltersPage.getFilterOptionName('case-type', 0)

        await FiltersPage.selectFirstOption('case-type')
        await expect(FiltersPage.selectedFilter('case-type')).toHaveText(`Case Type: ${typeName}`)

        await FiltersPage.closeFiltersPanel()

        expect(await FiltersPage.filterResultsMatch(
            await FiltersPage.caseTypeResults, typeName
        )).toBe(true)
    })

    it('should apply the case status filter', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[3])

        const statusName = await FiltersPage.getFilterOptionName('status', 0)

        await FiltersPage.selectFirstOption('status')
        await expect(FiltersPage.selectedFilter('status')).toHaveText(`Status: ${statusName}`)

        await FiltersPage.closeFiltersPanel()

        expect(await FiltersPage.filterResultsMatch(
            await FiltersPage.caseStatusResults, statusName
        )).toBe(true)
    })

    it('should apply multiple filters', async () => {
        await FiltersPage.applyFilters(
            FiltersPage.filterNames,
            FiltersPage.filterTypes
        )

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.selectedFilter('user')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('client')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('case-type')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('status')).toBeDisplayed()
    })

    it('should clear all selected filters', async () => {
        const totalCases = await SearchPage.getTotalCases()

        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[0])
        await FiltersPage.selectFirstOption('user')
        await expect(FiltersPage.selectedFilter('user')).toBeDisplayed()

        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[1])
        await FiltersPage.selectFirstOption('client')
        await expect(FiltersPage.selectedFilter('client')).toBeDisplayed()

        await FiltersPage.clearAllFilters()

        await expect(FiltersPage.selectedFilter('user')).not.toBeDisplayed()
        await expect(FiltersPage.selectedFilter('client')).not.toBeDisplayed()
        await expect(SearchPage.caseNames).toBeElementsArrayOfSize(totalCases)
    })

    it('should close the filters panel', async () => {
        await expect(FiltersPage.closeFilters).toBeDisplayed()

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.closeFilters).not.toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[0])).not.toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[1])).not.toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[2])).not.toBeDisplayed()
        await expect(FiltersPage.caseFilterDropdowns(FiltersPage.filterNames[3])).not.toBeDisplayed()
    })

    it('should apply different assigned user filters', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[0])

        const firstUser = await FiltersPage.getUserName(0)
        const lastUser = await FiltersPage.getLastUserName()

        expect(firstUser).not.toBe('')
        expect(lastUser).not.toBe('')
        expect(await FiltersPage.userNamesHaveDifferentLengths()).toBe(true)

        await FiltersPage.selectFirstOption('user')
        await expect(FiltersPage.selectedFilter('user')).toHaveText(`User: ${firstUser}`)

        await FiltersPage.clearAllFilters()
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[0])

        await FiltersPage.selectLastOption('user')
        await expect(FiltersPage.selectedFilter('user')).toHaveText(`User: ${lastUser}`)
    })

    it('should apply different client filters', async () => {
        await FiltersPage.closeFilterDropdown(FiltersPage.filterNames[0])
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[1])

        const firstClient = await FiltersPage.getClientName(0)
        const lastClient = await FiltersPage.getLastClientName()

        await FiltersPage.selectFirstOption('client')
        await expect(FiltersPage.selectedFilter('client')).toHaveText(`Client: ${firstClient}`)

        await FiltersPage.clearAllFilters()
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[1])

        await FiltersPage.selectLastOption('client')
        await expect(FiltersPage.selectedFilter('client')).toHaveText(`Client: ${lastClient}`)
    })

    it('should apply different case type filters', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[2])

        const firstType = await FiltersPage.getFilterOptionName('case-type', 0)
        const lastType = await FiltersPage.getLastFilterOptionName('case-type')

        await FiltersPage.selectFirstOption('case-type')
        await expect(FiltersPage.selectedFilter('case-type')).toHaveText(`Case Type: ${firstType}`)

        await FiltersPage.clearAllFilters()
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[2])

        await FiltersPage.selectLastOption('case-type')
        await expect(FiltersPage.selectedFilter('case-type')).toHaveText(`Case Type: ${lastType}`)
    })

    it('should apply different case status filters', async () => {
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[3])

        const firstStatus = await FiltersPage.getFilterOptionName('status', 0)
        const lastStatus = await FiltersPage.getLastFilterOptionName('status')

        await FiltersPage.selectFirstOption('status')
        await expect(FiltersPage.selectedFilter('status')).toHaveText(`Status: ${firstStatus}`)

        await FiltersPage.clearAllFilters()
        await FiltersPage.openFilterDropdown(FiltersPage.filterNames[3])

        await FiltersPage.selectLastOption('status')
        await expect(FiltersPage.selectedFilter('status')).toHaveText(`Status: ${lastStatus}`)
    })

    it('should apply assigned user and client filters', async () => {
        await FiltersPage.applyFilters(
            [FiltersPage.filterNames[0], FiltersPage.filterNames[1]],
            ['user', 'client']
        )

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.selectedFilter('user')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('client')).toBeDisplayed()
    })

    it('should apply case type and case status filters', async () => {
        await FiltersPage.applyFilters(
            [FiltersPage.filterNames[2], FiltersPage.filterNames[3]],
            ['case-type', 'status']
        )

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.selectedFilter('case-type')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('status')).toBeDisplayed()
    })

    it('should apply assigned user and case status filters', async () => {
        await FiltersPage.applyFilters(
            [FiltersPage.filterNames[0], FiltersPage.filterNames[3]],
            ['user', 'status']
        )

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.selectedFilter('user')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('status')).toBeDisplayed()
    })

    it('should apply client and case type filters', async () => {
        await FiltersPage.applyFilters(
            [FiltersPage.filterNames[1], FiltersPage.filterNames[2]],
            ['client', 'case-type']
        )

        await FiltersPage.closeFiltersPanel()

        await expect(FiltersPage.selectedFilter('client')).toBeDisplayed()
        await expect(FiltersPage.selectedFilter('case-type')).toBeDisplayed()
    })
})